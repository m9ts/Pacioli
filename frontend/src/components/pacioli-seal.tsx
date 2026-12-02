import { cn } from '@/lib/utils';

/**
 * Marca compacta do Pacioli: medalhão de papel com o busto de Luca Pacioli.
 * Usada onde o retrato detalhado fica pequeno demais para ser legível.
 */
export function PacioliSeal({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Pacioli"
      className={cn('shrink-0 select-none', className)}
    >
      {/* Medalhão */}
      <rect x="1" y="1" width="62" height="62" rx="15" fill="#F4ECDF" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        fill="none"
        stroke="#C98F3D"
        strokeWidth="2"
      />
      <rect
        x="5.25"
        y="5.25"
        width="53.5"
        height="53.5"
        rx="11"
        fill="none"
        stroke="#C98F3D"
        strokeWidth="0.7"
        opacity="0.5"
      />

      {/* Busto */}
      <rect x="28.5" y="28" width="7" height="8" fill="#452F1F" />
      <circle cx="32" cy="23.5" r="8" fill="#452F1F" />
      <path
        d="M16.8 47.6c1.1-8.4 6.9-12.9 15.2-12.9s14.1 4.5 15.2 12.9a1.6 1.6 0 0 1-1.6 1.9H18.4a1.6 1.6 0 0 1-1.6-1.9Z"
        fill="#452F1F"
      />
      <path
        d="M25.2 42.4c2.1 1.5 4.4 2.2 6.8 2.2s4.7-.7 6.8-2.2"
        fill="none"
        stroke="#F4ECDF"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
