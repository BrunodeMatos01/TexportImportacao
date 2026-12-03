'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { iniciarMedicao, lerConsentimento, salvarConsentimento } from '@/lib/medicao';

const EVENTO_ABRIR = 'texport:abrir-consentimento';

/** Aviso de cookies (LGPD). A medição começa com tudo negado e só libera no "Aceitar". */
export function Consentimento() {
  const [visivel, setVisivel] = useState(false);
  const caminho = usePathname();

  useEffect(() => {
    iniciarMedicao();
    if (lerConsentimento() === null) {
      // Só aparece depois que o visitante rola um pouco, para não cobrir a primeira tela.
      const mostrar = () => {
        if (window.scrollY > 400) aparecer();
      };
      const aparecer = () => {
        setVisivel(true);
        window.removeEventListener('scroll', mostrar);
      };
      window.addEventListener('scroll', mostrar, { passive: true });
      return () => {
        window.removeEventListener('scroll', mostrar);
      };
    }
  }, []);

  useEffect(() => {
    const abrir = () => setVisivel(true);
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
  }, []);

  // Registra a visualização de cada página navegada dentro do site.
  // (A primeira já é enviada pelo próprio GA4 ao carregar.)
  const primeira = useRef(true);
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    window.gtag?.('event', 'page_view', { page_path: caminho, page_location: location.href });
  }, [caminho]);

  const responder = (valor: 'aceito' | 'recusado') => {
    salvarConsentimento(valor);
    setVisivel(false);
  };

  if (!visivel) return null;

  return (
    <div
      role="dialog"
      aria-label="Uso de cookies"
      className="fixed inset-x-3 bottom-3 z-[70] border border-linha bg-branco p-4 shadow-[0_20px_60px_-20px_rgb(19_18_16/0.35)] sm:inset-x-auto sm:left-5 sm:bottom-5 sm:max-w-sm"
    >
      <p className="text-[0.85rem] leading-relaxed text-tinta-2">
        Usamos cookies de medição para entender como o site é usado, e você pode aceitar ou recusar.{' '}
        <Link href="/privacidade/" className="link-fio text-tinta">
          Saiba mais
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => responder('aceito')} className="botao !min-h-9 flex-1 !text-[0.8rem]">
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => responder('recusado')}
          className="botao botao-linha !min-h-9 flex-1 !text-[0.8rem] text-tinta"
        >
          Recusar
        </button>
      </div>
    </div>
  );
}

export function BotaoPreferencias() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(EVENTO_ABRIR))}
      className="rotulo cursor-pointer hover:text-papel"
    >
      Cookies
    </button>
  );
}
