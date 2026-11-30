'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, KeyRound } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { AuthShell } from '@/components/auth-shell';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/label';

function ResetPasswordContent() {
  const params = useSearchParams();
  const token = params.get('token') ?? '';
  const [form, setForm] = React.useState({ password: '', confirm: '' });
  const [loading, setLoading] = React.useState(false);
  const [done, setDone] = React.useState(false);

  function update(field: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (form.password.length < 8) {
      toast.error('A senha deve ter pelo menos 8 caracteres.');
      return;
    }
    if (form.password !== form.confirm) {
      toast.error('As senhas não conferem.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/auth/reset-password', { token, password: form.password });
      setDone(true);
    } catch (error: any) {
      toast.error(error?.message ?? 'Não foi possível redefinir a senha.');
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <AuthShell title="Link inválido" subtitle="O endereço não contém o código de redefinição.">
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 p-6 text-center">
          <KeyRound className="h-8 w-8 text-amber-600" />
          <p className="text-body-sm text-slate-600">
            Abra novamente o link enviado por e-mail ou solicite uma nova recuperação de senha.
          </p>
        </div>
        <p className="text-center text-body-sm text-slate-500">
          <Link href="/recuperar-senha" className="font-semibold text-navy-700 hover:underline">
            Solicitar novo link
          </Link>
        </p>
      </AuthShell>
    );
  }

  if (done) {
    return (
      <AuthShell title="Senha alterada" subtitle="Sua nova senha já está valendo.">
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 p-6 text-center">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          <p className="text-body font-semibold text-navy-900">
            Você já pode entrar com a nova senha.
          </p>
        </div>
        <p className="text-center text-body-sm text-slate-500">
          <Link href="/entrar" className="font-semibold text-navy-700 hover:underline">
            Ir para a tela de entrada
          </Link>
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Criar nova senha"
      subtitle="Escolha uma senha com pelo menos 8 caracteres."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field label="Nova senha" required hint="Mínimo de 8 caracteres.">
          <Input
            type="password"
            value={form.password}
            onChange={update('password')}
            placeholder="••••••••"
            autoComplete="new-password"
            required
          />
        </Field>
        <Field label="Confirmar nova senha" required>
          <Input
            type="password"
            value={form.confirm}
            onChange={update('confirm')}
            placeholder="••••••••"
            autoComplete="new-password"
            required
          />
        </Field>
        <Button type="submit" size="lg" disabled={loading} className="mt-1 w-full">
          {loading ? 'Salvando…' : 'Salvar nova senha'}
        </Button>
      </form>
      <p className="text-center text-body-sm text-slate-500">
        <Link href="/entrar" className="font-semibold text-navy-700 hover:underline">
          Voltar para a tela de entrada
        </Link>
      </p>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <React.Suspense fallback={null}>
      <ResetPasswordContent />
    </React.Suspense>
  );
}
