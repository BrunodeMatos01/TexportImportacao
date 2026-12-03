'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, semMovimento } from '@/lib/gsap';
import { registrarOrigem } from '@/lib/contato';
import { OrcamentoProvider } from './Orcamento';

/** Rolagem suave (Lenis) ligada ao GSAP, origem do visitante e lista de orçamento. */
export function Provedores({ children }: { children: React.ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const caminho = usePathname();

  useEffect(() => {
    registrarOrigem();
    if (semMovimento()) return;
    const instancia = new Lenis({ lerp: 0.11, anchors: { offset: -72 }, respectReducedMotion: false });
    lenis.current = instancia;
    instancia.on('scroll', ScrollTrigger.update);
    const tique = (tempo: number) => instancia.raf(tempo * 1000);
    gsap.ticker.add(tique);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tique);
      instancia.destroy();
      lenis.current = null;
    };
  }, []);

  // A cada troca de página: volta ao topo e recalcula os gatilhos de rolagem.
  useEffect(() => {
    if (!location.hash) {
      if (lenis.current) lenis.current.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [caminho]);

  // Imagens que carregam depois mudam a altura da página.
  useEffect(() => {
    const aoCarregar = () => ScrollTrigger.refresh();
    window.addEventListener('load', aoCarregar);
    return () => window.removeEventListener('load', aoCarregar);
  }, []);

  return <OrcamentoProvider>{children}</OrcamentoProvider>;
}
