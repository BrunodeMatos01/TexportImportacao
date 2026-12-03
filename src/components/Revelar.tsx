'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP, semMovimento } from '@/lib/gsap';

type Props = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

/**
 * Anima a entrada do que estiver dentro:
 *  - [data-revelar]  sobe e aparece (em sequência);
 *  - [data-linhas]   título revelado linha por linha, por trás de uma máscara;
 *  - [data-fio]      linha fina que se desenha da esquerda para a direita.
 */
export function Revelar({ children, className, id }: Props) {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el) return;
      const itens = gsap.utils.toArray<HTMLElement>('[data-revelar]', el);
      const titulos = gsap.utils.toArray<HTMLElement>('[data-linhas]', el);
      const fios = gsap.utils.toArray<HTMLElement>('[data-fio]', el);

      if (semMovimento()) {
        gsap.set(itens, { opacity: 1 });
        gsap.set(titulos, { visibility: 'visible' });
        return;
      }

      titulos.forEach((titulo) => {
        gsap.set(titulo, { visibility: 'visible' });
        // Divide em linhas só para a animação e desfaz no fim, para o texto voltar ao normal.
        const divisao = SplitText.create(titulo, { type: 'lines', mask: 'lines' });
        gsap.from(divisao.lines, {
          yPercent: 110,
          duration: 1.25,
          stagger: 0.09,
          onComplete: () => divisao.revert(),
          scrollTrigger: { trigger: titulo, start: 'top 90%', once: true },
        });
      });

      if (itens.length) {
        gsap.set(itens, { y: 28 });
        ScrollTrigger.batch(itens, {
          start: 'top 92%',
          once: true,
          onEnter: (lote) => gsap.to(lote, { opacity: 1, y: 0, duration: 1.1, stagger: 0.07, overwrite: true }),
        });
      }

      fios.forEach((fio) => {
        gsap.from(fio, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: fio, start: 'top 96%', once: true },
        });
      });
    },
    { scope: raiz },
  );

  return (
    <div ref={raiz} className={className} id={id}>
      {children}
    </div>
  );
}
