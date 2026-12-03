'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { categoriaPorSlug, marcaPorSlug } from '@/data/catalogo';
import { LinkWhatsApp } from './LinkWhatsApp';
import { WhatsApp } from './Icones';

/** Mensagem do WhatsApp muda conforme a página em que o visitante está. */
function mensagemDaPagina(caminho: string) {
  const [, secao, slug] = caminho.split('/');
  const categoria = secao === 'produtos' && slug ? categoriaPorSlug(slug) : undefined;
  if (categoria) return `Olá! Gostaria de um orçamento de ${categoria.nome.toLowerCase()}.`;
  const marca = secao === 'marcas' && slug ? marcaPorSlug(slug) : undefined;
  if (marca) return `Olá! Gostaria de um orçamento de peças para máquina ${marca.nome}.`;
  return 'Olá! Gostaria de um orçamento de peças.';
}

/** Botão flutuante do WhatsApp. Só aparece depois de rolar um pouco, para não cobrir a primeira tela. */
export function WhatsFlutuante() {
  const caminho = usePathname();
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 240);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <LinkWhatsApp
      mensagem={mensagemDaPagina(caminho)}
      local="flutuante"
      aria-label="Falar pelo WhatsApp"
      className={`fixed bottom-4 right-4 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_14px_34px_-12px_rgb(19_18_16/0.55)] transition-all duration-500 ease-saida hover:scale-105 hover:bg-[#1eb957] sm:bottom-6 sm:right-6 ${
        visivel ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsApp className="h-6 w-6" />
    </LinkWhatsApp>
  );
}
