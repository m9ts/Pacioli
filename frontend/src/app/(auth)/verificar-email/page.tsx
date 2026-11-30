'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, MailWarning } from 'lucide-react';
import { api } from '@/lib/api';
import { AuthShell } from '@/components/auth-shell';

function VerifyEmailContent() {
  const params = useSearchParams();
  const token = params.get('token') ?? '';
  const [state, setState] = React.useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = React.useState('');

  React.useEffect(() => {
    if (!token) {
      setState('error');
      setMessage('O link não contém o código de confirmação. Abra o link enviado por e-mail.');
      return;
    }

    let active = true;
    api
      .post<{ message?: string }>('/auth/verify-email', { token })
      .then(({ data }) => {
        if (!active) return;
        setState('success');
        setMessage(data?.message ?? 'E-mail confirmado!');
      })
      .catch((error: any) => {
        if (!active) return;
        setState('error');
        setMessage(error?.message ?? 'Não foi possível confirmar o e-mail.');
      });

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <AuthShell title="Confirmar e-mail" subtitle="Estamos validando o link recebido.">
      <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 p-6 text-center">
        {state === 'loading' && (
          <>
            <Loader2 className="h-8 w-8 animate-spin text-navy-600" />
            <p className="text-body-sm text-slate-600">Confirmando seu e-mail…</p>
          </>
        )}
        {state === 'success' && (
          <>
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            <p className="text-body font-semibold text-navy-900">{message}</p>
            <p className="text-body-sm text-slate-500">
              A confirmação permite recuperar sua senha caso você a esqueça.
            </p>
          </>
        )}
        {state === 'error' && (
          <>
            <MailWarning className="h-8 w-8 text-amber-600" />
            <p className="text-body font-semibold text-navy-900">{message}</p>
            <p className="text-body-sm text-slate-500">
              Entre na sua conta e use a opção de reenviar o e-mail de confirmação.
            </p>
          </>
        )}
      </div>

      <p className="text-center text-body-sm text-slate-500">
        <Link href="/entrar" className="font-semibold text-navy-700 hover:underline">
          Entrar na conta
        </Link>{' '}
        ou{' '}
        <Link href="/app/dashboard" className="font-semibold text-navy-700 hover:underline">
          ir para o painel
        </Link>
      </p>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <React.Suspense fallback={null}>
      <VerifyEmailContent />
    </React.Suspense>
  );
}
