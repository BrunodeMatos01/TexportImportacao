'use client';

import { comOrigem, linkWhatsApp } from '@/lib/contato';
import { evento } from '@/lib/medicao';

type Props = {
  mensagem: string;
  local: string;
  className?: string;
  children: React.ReactNode;
  'aria-label'?: string;
};

/** Link para o WhatsApp com mensagem pronta, origem do visitante e evento no GA4. */
export function LinkWhatsApp({ mensagem, local, className, children, ...resto }: Props) {
  return (
    <a
      href={linkWhatsApp(mensagem)}
      onClick={(e) => {
        e.currentTarget.href = linkWhatsApp(comOrigem(mensagem));
        evento('whatsapp_click', { local });
      }}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...resto}
    >
      {children}
    </a>
  );
}
