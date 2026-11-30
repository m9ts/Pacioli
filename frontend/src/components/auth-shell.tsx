import * as React from 'react';
import Link from 'next/link';
import { BookOpenCheck } from 'lucide-react';

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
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
            A contabilidade empresarial na prática — do capital inicial ao balanço patrimonial.
          </p>
          <p className="text-xs text-navy-400">
            <Link href="/" className="font-semibold text-navy-200 hover:underline">
              Voltar para o início
            </Link>
          </p>
        </div>

        <div className="flex flex-col justify-center gap-6 p-8 sm:p-10">
          <div>
            <h1 className="text-h1 font-display text-navy-900">{title}</h1>
            <p className="text-body-sm text-slate-500">{subtitle}</p>
          </div>
          {children}
          {footer}
        </div>
      </div>
    </main>
  );
}
