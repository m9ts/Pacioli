'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BookOpenCheck,
  BookText,
  Building2,
  CalendarClock,
  ChevronsUpDown,
  ClipboardList,
  FileSpreadsheet,
  FileUp,
  LayoutDashboard,
  LogOut,
  MailWarning,
  Menu,
  Package,
  ScrollText,
  Settings,
  ShieldCheck,
  TrendingUp,
  Truck,
  Users,
  Warehouse,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/components/providers/auth-provider';
import { PacioliPortrait } from '@/components/pacioli-portrait';
import { downloadFile, api } from '@/lib/api';
import { ROLE_LABELS, STATUS_LABELS } from '@/lib/format';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const NAV_GROUPS = [
  {
    title: 'Visão geral',
    items: [{ href: '/app/dashboard', label: 'Painel', icon: LayoutDashboard }],
  },
  {
    title: 'Livros contábeis',
    items: [
      { href: '/app/diario', label: 'Livro Diário', icon: BookText },
      { href: '/app/razao', label: 'Livro Razão', icon: ScrollText },
    ],
  },
  {
    title: 'Demonstrações',
    items: [
      { href: '/app/balancete', label: 'Balancete', icon: ClipboardList },
      { href: '/app/balanco', label: 'Balanço Patrimonial', icon: FileSpreadsheet },
      { href: '/app/dre', label: 'DRE', icon: TrendingUp },
    ],
  },
  {
    title: 'Operações',
    items: [
      { href: '/app/estoque', label: 'Estoque', icon: Package },
      { href: '/app/ativos', label: 'Ativos', icon: Warehouse },
      { href: '/app/depreciacao', label: 'Depreciação', icon: CalendarClock },
    ],
  },
  {
    title: 'Cadastros',
    items: [
      { href: '/app/plano-de-contas', label: 'Plano de Contas', icon: BookOpenCheck },
      { href: '/app/cadastros', label: 'Clientes e Fornecedores', icon: Truck },
      { href: '/app/empresas', label: 'Minhas Empresas', icon: Building2 },
      { href: '/app/importar-planilha', label: 'Importar Planilha', icon: FileUp },
      { href: '/app/configuracoes', label: 'Configurações', icon: Settings },
    ],
  },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-3">
      {NAV_GROUPS.map((group) => (
        <div key={group.title}>
          <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-navy-400">
            {group.title}
          </p>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-body-sm font-semibold transition-colors',
                    active
                      ? 'bg-navy-800 text-white'
                      : 'text-navy-200 hover:bg-navy-800/60 hover:text-white',
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function CompanySwitcher() {
  const { company, companies, selectCompany } = useAuth();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-full w-full justify-between gap-2 px-3 py-2 text-left">
          <span className="flex min-w-0 items-center gap-2">
            <Building2 className="h-4 w-4 shrink-0 text-gold-400" />
            <span className="min-w-0">
              <span className="block truncate text-body-sm font-semibold text-white">
                {company?.tradeName ?? 'Sem empresa'}
              </span>
              <span className="block truncate text-xs text-navy-300">
                {company ? ROLE_LABELS[company.accessRole] ?? company.accessRole : 'Selecione'}
              </span>
            </span>
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-navy-300" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        <DropdownMenuLabel>Empresas</DropdownMenuLabel>
        {companies.map((item) => (
          <DropdownMenuItem key={item.id} onClick={() => selectCompany(item.id)}>
            <Building2 className="h-4 w-4 text-navy-600" />
            <span className="min-w-0 flex-1 truncate">{item.tradeName}</span>
            <Badge variant={item.status === 'ACTIVE' ? 'success' : 'warning'} className="ml-auto">
              {STATUS_LABELS[item.status] ?? item.status}
            </Badge>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => (window.location.href = '/app/empresas')}>
          <Building2 className="h-4 w-4" />
          Gerenciar empresas
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, company, loading, logout } = useAuth();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [saveOpen, setSaveOpen] = React.useState(false);
  const [resending, setResending] = React.useState(false);
  const [bannerDismissed, setBannerDismissed] = React.useState(false);
  const dismissKey = user ? `pacioli:email-banner-dismissed:${user.id}` : null;

  React.useEffect(() => {
    if (!dismissKey) {
      setBannerDismissed(false);
      return;
    }
    setBannerDismissed(window.sessionStorage.getItem(dismissKey) === '1');
  }, [dismissKey]);

  function dismissBanner() {
    setBannerDismissed(true);
    if (dismissKey) window.sessionStorage.setItem(dismissKey, '1');
  }

  async function resendVerification() {
    setResending(true);
    try {
      const { data } = await api.post<{ message?: string }>('/auth/resend-verification');
      toast.success(data?.message ?? 'E-mail de confirmação reenviado.');
    } catch (error: any) {
      toast.error(error?.message ?? 'Não foi possível reenviar o e-mail.');
    } finally {
      setResending(false);
    }
  }

  React.useEffect(() => {
    if (!loading && !user) router.replace('/');
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-100">
        <div className="flex flex-col items-center gap-3">
          <span className="grid h-12 w-12 animate-pulse place-items-center rounded-xl bg-navy-900 text-white">
            <BookOpenCheck className="h-6 w-6" />
          </span>
          <p className="text-body-sm text-slate-500">Carregando Pacioli…</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const sidebar = (
    <div className="flex h-full w-64 flex-col bg-navy-900">
      <div className="flex items-center gap-3 px-4 py-4">
        <PacioliPortrait className="h-10 w-9 shrink-0 text-white" />
        <div>
          <p className="font-display text-lg leading-none text-white">Pacioli</p>
          <p className="text-xs text-navy-300">Simulador contábil</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="ml-auto text-navy-300 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="border-y border-navy-800">
        <CompanySwitcher />
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        <NavLinks onNavigate={() => setMobileOpen(false)} />
      </div>

      <div className="border-t border-navy-800 p-3">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-navy-700 text-xs font-bold text-white">
            {user?.name?.slice(0, 2).toUpperCase() ?? '—'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-body-sm font-semibold text-white">{user?.name}</p>
            <p className="truncate text-xs text-navy-300">
              {user ? (user.isGuest ? 'Visitante' : ROLE_LABELS[user.role]) : ''}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="text-navy-300 hover:text-white"
            onClick={async () => {
              await logout();
            }}
            title="Sair"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
        {user?.isGuest && (
          <button
            type="button"
            onClick={() => setSaveOpen(true)}
            className="mt-2 flex w-full items-center gap-2 rounded-lg bg-gold-500/15 px-2 py-1.5 text-left text-xs font-semibold text-gold-300 transition-colors hover:bg-gold-500/25"
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            Salvar meus dados
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">{sidebar}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 z-50">{sidebar}</div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200 bg-white/95 px-4 py-2.5 backdrop-blur lg:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="min-w-0 flex-1">
            {company && (
              <p className="truncate text-body-sm text-slate-500">
                {company.legalName}
                {company.cnpj ? ` — CNPJ ${company.cnpj}` : ''}
              </p>
            )}
          </div>
          {company?.accessRole === 'PROFESSOR' && (
            <Badge variant="outline" className="hidden sm:inline-flex">
              Modo leitura
            </Badge>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              if (!company) return;
              try {
                await downloadFile('/export/trial-balance', { format: 'pdf' }, 'balancete.pdf');
              } catch {
                toast.error('Falha na exportação.');
              }
            }}
          >
            <FileSpreadsheet className="h-4 w-4" />
            Exportar balancete
          </Button>
          {user?.role === 'ADMIN' && (
            <Button variant="ghost" size="sm" onClick={() => router.push('/app/admin/usuarios')}>
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Usuários</span>
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => void logout()}>
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </header>

        {company?.status === 'DRAFT' && (
          <div className="flex flex-wrap items-center gap-2 border-b border-gold-200 bg-gold-50 px-4 py-2 text-body-sm text-gold-900 lg:px-8">
            <Building2 className="h-4 w-4 shrink-0" />
            <span className="min-w-0 flex-1">
              Abertura pendente: defina o período contábil e o capital social para liberar os
              lançamentos desta empresa.
            </span>
            {company.canWrite !== false && (
              <Button variant="outline" size="sm" asChild>
                <Link href="/app/empresas">Concluir abertura</Link>
              </Button>
            )}
          </div>
        )}

        {user && !user.isGuest && !user.emailVerified && !bannerDismissed && (
          <div className="flex flex-wrap items-center gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-body-sm text-amber-900 lg:px-8">
            <MailWarning className="h-4 w-4 shrink-0" />
            <span className="min-w-0 flex-1">
              Confirme seu e-mail para garantir a recuperação de senha.
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => void resendVerification()}
              disabled={resending}
            >
              {resending ? 'Enviando…' : 'Reenviar e-mail'}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 text-amber-900 hover:bg-amber-100"
              onClick={dismissBanner}
              aria-label="Fechar aviso"
              title="Fechar aviso"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}

        <main className="flex-1 bg-slate-100 px-4 py-6 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>
      </div>
      <SaveGuestDialog open={saveOpen} onOpenChange={setSaveOpen} />
    </div>
  );
}

function SaveGuestDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { upgradeGuest } = useAuth();
  const [form, setForm] = React.useState({ name: '', email: '', password: '' });
  const [saving, setSaving] = React.useState(false);

  function update(field: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (form.password.length < 8) {
      toast.error('A senha deve ter pelo menos 8 caracteres.');
      return;
    }
    setSaving(true);
    try {
      await upgradeGuest(form);
      setForm({ name: '', email: '', password: '' });
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error?.message ?? 'Não foi possível salvar os dados.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Salvar meus dados</DialogTitle>
          <DialogDescription>
            Crie uma conta para manter suas empresas. A sessão de visitante e todos os dados
            continuam os mesmos; depois você poderá entrar com o e-mail e a senha informados.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <Field label="Nome completo" required>
            <Input value={form.name} onChange={update('name')} placeholder="Seu nome" required />
          </Field>
          <Field label="E-mail" required>
            <Input
              type="email"
              value={form.email}
              onChange={update('email')}
              placeholder="voce@exemplo.com"
              autoComplete="email"
              required
            />
          </Field>
          <Field label="Senha" required hint="Mínimo de 8 caracteres.">
            <Input
              type="password"
              value={form.password}
              onChange={update('password')}
              placeholder="••••••••"
              autoComplete="new-password"
              required
            />
          </Field>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Salvando…' : 'Salvar dados'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
