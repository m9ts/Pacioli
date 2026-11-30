import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RoleName } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { PrismaService } from '../common/prisma/prisma.service';
import { ChangePasswordDto, ForgotPasswordDto, LoginDto, RegisterDto, ResetPasswordDto, UpgradeGuestDto, UpdateProfileDto, VerifyEmailDto } from './dto/auth.dto';
import { AuditService } from '../audit/audit.service';
import { MailService } from '../mail/mail.service';
import { confirmationEmail, passwordResetEmail } from '../mail/mail.templates';
import { createHash } from 'crypto';

const GUEST_EMAIL_SUFFIX = '@visitante.pacioli.local';

@Injectable()
export class AuthService {
  /** Hash bcrypt de um valor aleatório — usado apenas para equalizar o tempo
   * de resposta quando o usuário não existe (evita enumeração por timing). */
  private static readonly TIMING_DUMMY_HASH = bcrypt.hashSync('pacioli-timing-dummy', 10);
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly audit: AuditService,
    private readonly mail: MailService,
  ) {}

  private async roleId(name: RoleName) {
    const role = await this.prisma.role.findUnique({ where: { name } });
    if (!role) throw new BadRequestException('Perfis de acesso não configurados. Execute o seed do banco.');
    return role.id;
  }

  private async sign(user: { id: string; email: string; role: RoleName }) {
    return this.jwt.signAsync({ sub: user.id, email: user.email, role: user.role });
  }

  private publicUser(user: any) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      isGuest: typeof user.email === 'string' && user.email.endsWith(GUEST_EMAIL_SUFFIX),
      emailVerified: Boolean(user.emailVerifiedAt),
      role: user.role?.name ?? user.role,
      roleLabel:
        user.role?.label ??
        ({ ADMIN: 'Administrador', PROFESSOR: 'Professor', ALUNO: 'Aluno' } as const)[
          (user.role?.name ?? user.role) as RoleName
        ],
      createdAt: user.createdAt,
    };
  }

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Já existe uma conta com este e-mail.');

    let role: RoleName = RoleName.ALUNO;
    if (dto.role === 'PROFESSOR') {
      // Sem valor padrão: o código deve vir de TEACHER_INVITE_CODE no ambiente.
      // Um default no código (documentado) permitiria a qualquer pessoa se
      // registrar como professor em produção.
      const expected = this.config.get<string>('TEACHER_INVITE_CODE');
      if (!expected) {
        throw new BadRequestException(
          'Registro de professor indisponível: o servidor não possui código de convite configurado.',
        );
      }
      if (!dto.teacherCode || dto.teacherCode.trim().toUpperCase() !== expected.toUpperCase()) {
        throw new BadRequestException(
          'Código de convite de professor inválido. Solicite o código à coordenação do curso.',
        );
      }
      role = RoleName.PROFESSOR;
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        name: dto.name.trim(),
        email: dto.email,
        passwordHash,
        roleId: await this.roleId(role),
      },
      include: { role: true },
    });

    await this.audit.log({
      userId: user.id,
      action: 'CREATE',
      entity: 'User',
      entityId: user.id,
      description: `Conta criada com o perfil ${user.role.label}.`,
    });

    const accessToken = await this.sign({ id: user.id, email: user.email, role });
    await this.sendConfirmationEmail(user);
    return { accessToken, user: this.publicUser(user) };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: { role: true },
    });
    if (!user || !user.active) {
      // Comparações com hash fictício mantêm o tempo de resposta uniforme e
      // dificultam a enumeração de e-mails por diferença de latência.
      await bcrypt.compare(dto.password, AuthService.TIMING_DUMMY_HASH);
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    const valid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('E-mail ou senha inválidos.');

    const accessToken = await this.sign({ id: user.id, email: user.email, role: user.role.name });
    return { accessToken, user: this.publicUser(user) };
  }

  /**
   * Sessão de demonstração: cria uma conta descartável de visitante para que a
   * página inicial possa explorar o sistema sem cadastro prévio.
   */
  async guest() {
    const email = `visitante-${Date.now().toString(36)}-${randomUUID().slice(0, 8)}${GUEST_EMAIL_SUFFIX}`;
    const user = await this.prisma.user.create({
      data: {
        name: 'Visitante',
        email,
        passwordHash: await bcrypt.hash(randomUUID(), 10),
        roleId: await this.roleId(RoleName.ALUNO),
      },
      include: { role: true },
    });

    await this.audit.log({
      userId: user.id,
      action: 'CREATE',
      entity: 'User',
      entityId: user.id,
      description: 'Sessão de visitante criada pela página inicial.',
    });

    const accessToken = await this.sign({ id: user.id, email: user.email, role: RoleName.ALUNO });
    return { accessToken, user: this.publicUser(user) };
  }

  async upgradeGuest(userId: string, dto: UpgradeGuestDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { role: true },
    });
    if (!user) throw new UnauthorizedException('Usuário não encontrado.');
    if (!user.email.endsWith(GUEST_EMAIL_SUFFIX)) {
      throw new BadRequestException(
        'Esta conta já é permanente. Use a tela Entrar para acessar com seu e-mail e senha.',
      );
    }

    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing && existing.id !== user.id) {
      throw new ConflictException('Já existe uma conta com este e-mail.');
    }

    const updated = await this.prisma.user.update({
      where: { id: user.id },
      data: {
        name: dto.name.trim(),
        email: dto.email,
        passwordHash: await bcrypt.hash(dto.password, 10),
      },
      include: { role: true },
    });

    await this.audit.log({
      userId: updated.id,
      action: 'UPDATE',
      entity: 'User',
      entityId: updated.id,
      description: 'Sessão de visitante convertida em conta permanente.',
    });

    const accessToken = await this.sign({
      id: updated.id,
      email: updated.email,
      role: updated.role.name,
    });
    await this.sendConfirmationEmail(updated);
    return { accessToken, user: this.publicUser(updated) };
  }

  async verifyEmail(dto: VerifyEmailDto) {
    const payload = await this.readEmailToken(dto.token, 'email-verify');
    const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) throw new BadRequestException('Conta não encontrada para este link.');
    if (user.email !== payload.email) {
      throw new BadRequestException(
        'Este link pertence a um e-mail antigo. Entre na conta e solicite um novo.',
      );
    }
    if (user.emailVerifiedAt) {
      return { message: 'Seu e-mail já estava confirmado.', emailVerified: true };
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { emailVerifiedAt: new Date() },
    });
    await this.audit.log({
      userId: user.id,
      action: 'UPDATE',
      entity: 'User',
      entityId: user.id,
      description: 'E-mail de cadastro confirmado.',
    });

    return { message: 'E-mail confirmado! Sua conta está protegida.', emailVerified: true };
  }

  async resendVerification(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('Usuário não encontrado.');
    if (user.email.endsWith(GUEST_EMAIL_SUFFIX)) {
      throw new BadRequestException(
        'Contas de visitante não têm e-mail. Use "Salvar meus dados" primeiro.',
      );
    }
    if (user.emailVerifiedAt) {
      throw new BadRequestException('Seu e-mail já está confirmado.');
    }

    await this.sendConfirmationEmail(user);
    return { message: `Enviamos um novo link de confirmação para ${user.email}.` };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    // A resposta é sempre a mesma para não revelar se o e-mail está cadastrado.
    if (user && user.active && !user.email.endsWith(GUEST_EMAIL_SUFFIX)) {
      try {
        const token = await this.signEmailToken(user, 'password-reset');
        const url = `${this.webUrl()}/redefinir-senha?token=${encodeURIComponent(token)}`;
        await this.mail.send({
          to: { email: user.email, name: user.name },
          ...passwordResetEmail(user.name, url),
        });
      } catch (error) {
        console.error('Falha ao enviar redefinição de senha:', (error as Error).message);
      }
    }

    return {
      message:
        'Se este e-mail estiver cadastrado, enviaremos as instruções para redefinir a senha.',
    };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const payload = await this.readEmailToken(dto.token, 'password-reset');
    const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || !user.active) {
      throw new BadRequestException('Conta não encontrada para este link.');
    }
    if (payload.pwd !== this.passwordFingerprint(user.passwordHash)) {
      throw new BadRequestException(
        'Este link já foi usado ou expirou. Solicite uma nova redefinição.',
      );
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: await bcrypt.hash(dto.password, 10) },
    });
    await this.audit.log({
      userId: user.id,
      action: 'UPDATE',
      entity: 'User',
      entityId: user.id,
      description: 'Senha redefinida pelo link de recuperação.',
    });

    return { message: 'Senha alterada! Você já pode entrar com a nova senha.' };
  }

  private webUrl() {
    return this.config.get<string>('WEB_URL', 'http://localhost:3000').replace(/\/+$/, '');
  }

  private emailSecret(kind: 'email-verify' | 'password-reset') {
    return `${this.config.get<string>('JWT_SECRET')}:${kind}`;
  }

  private passwordFingerprint(passwordHash: string) {
    return createHash('sha256').update(passwordHash).digest('hex').slice(0, 16);
  }

  private async signEmailToken(
    user: { id: string; email: string; passwordHash: string },
    kind: 'email-verify' | 'password-reset',
  ) {
    return this.jwt.signAsync(
      {
        sub: user.id,
        email: user.email,
        purpose: kind,
        ...(kind === 'password-reset'
          ? { pwd: this.passwordFingerprint(user.passwordHash) }
          : {}),
      },
      { secret: this.emailSecret(kind), expiresIn: kind === 'email-verify' ? '24h' : '1h' },
    );
  }

  private async readEmailToken(token: string, kind: 'email-verify' | 'password-reset') {
    try {
      return await this.jwt.verifyAsync<{ sub: string; email: string; pwd?: string }>(token, {
        secret: this.emailSecret(kind),
      });
    } catch {
      throw new BadRequestException(
        kind === 'email-verify'
          ? 'Link de confirmação inválido ou expirado. Solicite um novo e-mail.'
          : 'Link de redefinição inválido ou expirado. Solicite uma nova redefinição.',
      );
    }
  }

  private async sendConfirmationEmail(user: { id: string; name: string; email: string; passwordHash: string }) {
    try {
      const token = await this.signEmailToken(user, 'email-verify');
      const url = `${this.webUrl()}/verificar-email?token=${encodeURIComponent(token)}`;
      await this.mail.send({
        to: { email: user.email, name: user.name },
        ...confirmationEmail(user.name, url),
      });
    } catch (error) {
      // O cadastro nunca falha por causa do envio de e-mail.
      console.error('Falha ao preparar e-mail de confirmação:', (error as Error).message);
    }
  }

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        role: true,
        companies: { orderBy: { createdAt: 'asc' } },
        memberships: { include: { company: true, role: true } },
      },
    });
    if (!user) throw new UnauthorizedException('Usuário não encontrado.');
    return {
      user: this.publicUser(user),
      companies: this.mapCompanies(user),
    };
  }

  private mapCompanies(user: any) {
    const owned = (user.companies ?? []).map((company: any) => ({
      ...company,
      accessRole: user.role.name === RoleName.ADMIN ? RoleName.ADMIN : RoleName.ALUNO,
      isOwner: true,
    }));
    const shared = (user.memberships ?? [])
      .filter((membership: any) => membership.company)
      .map((membership: any) => ({
        ...membership.company,
        accessRole: membership.role?.name ?? RoleName.PROFESSOR,
        isOwner: membership.company.ownerId === user.id,
      }));
    const seen = new Set<string>();
    return [...owned, ...shared].filter((company: any) => {
      if (seen.has(company.id)) return false;
      seen.add(company.id);
      return true;
    });
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    if (dto.email) {
      const existing = await this.prisma.user.findFirst({
        where: { email: dto.email, NOT: { id: userId } },
      });
      if (existing) throw new ConflictException('Este e-mail já está em uso por outra conta.');
    }
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(dto.name ? { name: dto.name.trim() } : {}),
        ...(dto.email ? { email: dto.email } : {}),
      },
      include: { role: true },
    });
    await this.audit.log({
      userId,
      action: 'UPDATE',
      entity: 'User',
      entityId: userId,
      description: 'Dados do perfil atualizados.',
    });
    return this.publicUser(user);
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('Usuário não encontrado.');
    const valid = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!valid) throw new BadRequestException('A senha atual informada está incorreta.');
    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException('A nova senha deve ser diferente da senha atual.');
    }
    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash: await bcrypt.hash(dto.newPassword, 10) },
    });
    await this.audit.log({
      userId,
      action: 'UPDATE',
      entity: 'User',
      entityId: userId,
      description: 'Senha alterada pelo usuário.',
    });
    return { message: 'Senha alterada com sucesso.' };
  }
}
