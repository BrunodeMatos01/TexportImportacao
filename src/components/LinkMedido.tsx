'use client';

import { evento } from '@/lib/medicao';

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Nome do evento no GA4 (ex.: instagram_click). */
  medida: string;
  local: string;
};

/** Link externo que registra um evento ao ser clicado. */
export function LinkMedido({ medida, local, onClick, children, ...resto }: Props) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      {...resto}
      onClick={(e) => {
        evento(medida, { local });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
