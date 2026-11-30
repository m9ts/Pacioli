import { Body, Controller, Get, HttpCode, Patch, Post, Res } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { ChangePasswordDto, ForgotPasswordDto, LoginDto, RegisterDto, ResetPasswordDto, UpgradeGuestDto, UpdateProfileDto, VerifyEmailDto } from './dto/auth.dto';
import { AuthUser, CurrentUser, Public } from '../common/decorators';

// Limites por minuto e por IP. Uma turma inteira pode compartilhar o mesmo IP
// (NAT da escola), então as rotas de autenticação ficam acima do padrão global
// sem perder a proteção básica contra abuso.
const AUTH_THROTTLE = {
  register: 30,
  login: 60,
  guest: 60,
  upgrade: 30,
  verifyEmail: 30,
  resendVerification: 10,
  forgotPassword: 20,
  resetPassword: 30,
} as const;

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly config: ConfigService,
  ) {}

  private cookieOptions() {
    return {
      httpOnly: true,
      sameSite: 'lax' as const,
      secure: this.config.get('NODE_ENV') === 'production',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    };
  }

  private setSessionCookie(res: Response, token: string) {
    res.cookie(this.config.get('AUTH_COOKIE_NAME', 'sc_token'), token, this.cookieOptions());
  }

  @Public()
  @Throttle({ default: { limit: AUTH_THROTTLE.register, ttl: 60_000 } })
  @Post('register')
  async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.auth.register(dto);
    this.setSessionCookie(res, result.accessToken);
    return result;
  }

  @Public()
  @Throttle({ default: { limit: AUTH_THROTTLE.login, ttl: 60_000 } })
  @Post('login')
  @HttpCode(200)
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const result = await this.auth.login(dto);
    this.setSessionCookie(res, result.accessToken);
    return result;
  }

  @Public()
  @Throttle({ default: { limit: AUTH_THROTTLE.guest, ttl: 60_000 } })
  @Post('guest')
  @HttpCode(200)
  async guest(@Res({ passthrough: true }) res: Response) {
    const result = await this.auth.guest();
    this.setSessionCookie(res, result.accessToken);
    return result;
  }

  @ApiBearerAuth()
  @Throttle({ default: { limit: AUTH_THROTTLE.upgrade, ttl: 60_000 } })
  @Post('upgrade')
  @HttpCode(200)
  async upgrade(
    @CurrentUser() user: AuthUser,
    @Body() dto: UpgradeGuestDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.auth.upgradeGuest(user.id, dto);
    this.setSessionCookie(res, result.accessToken);
    return result;
  }

  @Public()
  @Throttle({ default: { limit: AUTH_THROTTLE.verifyEmail, ttl: 60_000 } })
  @Post('verify-email')
  @HttpCode(200)
  verifyEmail(@Body() dto: VerifyEmailDto) {
    return this.auth.verifyEmail(dto);
  }

  @ApiBearerAuth()
  @Throttle({ default: { limit: AUTH_THROTTLE.resendVerification, ttl: 60_000 } })
  @Post('resend-verification')
  @HttpCode(200)
  resendVerification(@CurrentUser() user: AuthUser) {
    return this.auth.resendVerification(user.id);
  }

  @Public()
  @Throttle({ default: { limit: AUTH_THROTTLE.forgotPassword, ttl: 60_000 } })
  @Post('forgot-password')
  @HttpCode(200)
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.auth.forgotPassword(dto);
  }

  @Public()
  @Throttle({ default: { limit: AUTH_THROTTLE.resetPassword, ttl: 60_000 } })
  @Post('reset-password')
  @HttpCode(200)
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.auth.resetPassword(dto);
  }

  @Public()
  @Post('logout')
  @HttpCode(200)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(this.config.get('AUTH_COOKIE_NAME', 'sc_token'), { path: '/' });
    return { message: 'Sessão encerrada.' };
  }

  @ApiBearerAuth()
  @Get('me')
  me(@CurrentUser() user: AuthUser) {
    return this.auth.me(user.id);
  }

  @ApiBearerAuth()
  @Patch('profile')
  updateProfile(@CurrentUser() user: AuthUser, @Body() dto: UpdateProfileDto) {
    return this.auth.updateProfile(user.id, dto);
  }

  @ApiBearerAuth()
  @Patch('password')
  changePassword(@CurrentUser() user: AuthUser, @Body() dto: ChangePasswordDto) {
    return this.auth.changePassword(user.id, dto);
  }
}
