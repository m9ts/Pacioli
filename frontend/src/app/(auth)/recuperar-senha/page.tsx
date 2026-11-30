'use client';

import * as React from 'react';
import Link from 'next/link';
import { MailCheck } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { AuthShell } from '@/components/auth-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setSent(true);
    } catch (error: any) {
      toast.error(error?.message ?? 'Não foi possível enviar as instruções.');
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <AuthShell
        title="Verifique seu e-mail"
        subtitle="As instruções de recuperação foram solicitadas."
      >
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 p-6 text-center">
          <MailCheck className="h-8 w-8 text-emerald-600" />
          <p className="text-body font-semibold text-navy-900">
            Se este e-mail estiver cadastrado, enviamos um link para redefinir a senha.
          </p>
          <p className="text-body-sm text-slate-500">
            O link vale por 1 hora. Confira também a caixa de spam.
          </p>
        </div>
        <p className="text-center text-body-sm text-slate-500">
          <Link href="/entrar" className="font-semibold text-navy-700 hover:underline">
            Voltar para a tela de entrada
          </Link>
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Recuperar senha"
      subtitle="Informe o e-mail da sua conta para receber o link de redefinição."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field label="E-mail" required>
          <Input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@exemplo.com"
            autoComplete="email"
            required
          />
        </Field>
        <Button type="submit" size="lg" disabled={loading} className="mt-1 w-full">
          {loading ? 'Enviando…' : 'Enviar instruções'}
        </Button>
      </form>

      <p className="text-center text-body-sm text-slate-500">
        Lembrou a senha?{' '}
        <Link href="/entrar" className="font-semibold text-navy-700 hover:underline">
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
