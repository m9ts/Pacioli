'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpenCheck, LogIn } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';
import { useAuth } from '@/components/providers/auth-provider';

export default function LoginPage() {
  const router = useRouter();
  const { refresh } = useAuth();
  const [form, setForm] = React.useState({ email: '', password: '' });
  const [loading, setLoading] = React.useState(false);

  function update(field: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/login', form);
      await refresh();
      toast.success('Bem-vindo(a) de volta!');
      router.push('/app/empresas');
      router.refresh();
    } catch (error: any) {
      toast.error(error?.message ?? 'Não foi possível entrar.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-950 p-6">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-navy-800 bg-white shadow-2xl md:grid-cols-2">
        <div className="hidden flex-col justify-between bg-navy-900 p-10 text-white md:flex">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500 text-navy-950">
              <BookOpenCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="text-h1 font-display leading-none">Pacioli</p>
              <p className="text-body-sm text-navy-200">Contabilidade empresarial educacional</p>
            </div>
          </div>
          <p className="text-body-lg leading-relaxed text-navy-100">
            Entre para continuar de onde parou, com suas empresas e lançamentos salvos.
          </p>
          <p className="text-xs text-navy-400">
            Ainda não tem conta? Crie uma ou comece como visitante pela página inicial.
          </p>
        </div>

        <div className="flex flex-col justify-center gap-6 p-8 sm:p-10">
          <div>
            <h1 className="text-h1 font-display text-navy-900">Entrar</h1>
            <p className="text-body-sm text-slate-500">
              Use o e-mail e a senha que você definiu ao salvar seus dados.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            <Field label="Senha" required>
              <Input
                type="password"
                value={form.password}
                onChange={update('password')}
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
            </Field>
            <div className="-mt-2 text-right">
              <Link
                href="/recuperar-senha"
                className="text-xs font-semibold text-navy-600 hover:underline"
              >
                Esqueci minha senha
              </Link>
            </div>
            <Button type="submit" size="lg" disabled={loading} className="mt-1 w-full">
              <LogIn className="h-4 w-4" />
              {loading ? 'Entrando…' : 'Entrar'}
            </Button>
          </form>

          <p className="text-center text-body-sm text-slate-500">
            Ainda não tem conta?{' '}
            <Link href="/registrar" className="font-semibold text-navy-700 hover:underline">
              Criar conta
            </Link>
          </p>
          <p className="-mt-3 text-center text-body-sm text-slate-500">
            <Link href="/" className="font-semibold text-navy-700 hover:underline">
              Voltar para o início
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
