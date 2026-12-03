'use client';

import { useRef } from 'react';
import { gsap, useGSAP, semMovimento } from '@/lib/gsap';
import { Peca } from './Peca';

type Props = {
  img: string;
  className?: string;
  /** Quantos graus a peça gira enquanto atravessa a tela. */
  giro?: number;
  /** Quanto ela sobe ou desce (em % do próprio tamanho). */
  desloca?: number;
  /** Faz a peça crescer enquanto passa. */
  cresce?: boolean;
  prioridade?: boolean;
};

/** Peça decorativa que gira e se desloca conforme a página rola. */
export function PecaGiratoria({ img, className = '', giro = 90, desloca = 30, cresce = false, prioridade }: Props) {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el || semMovimento()) return;
      gsap.fromTo(
        el.firstElementChild,
        { rotation: -giro / 2, yPercent: desloca, scale: cresce ? 0.7 : 1 },
        {
          rotation: giro / 2,
          yPercent: -desloca,
          scale: cresce ? 1.15 : 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      );
    },
    { scope: raiz },
  );

  return (
    <div ref={raiz} aria-hidden className={`pointer-events-none ${className}`}>
      <div>
        <Peca img={img} prioridade={prioridade} className="h-auto w-full" />
      </div>
    </div>
  );
}
