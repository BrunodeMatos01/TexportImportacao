'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, semMovimento } from '@/lib/gsap';
import { Peca } from './Peca';

type Item = { texto: string; img: string };

const VELOCIDADE = 60; // pixels por segundo, parado
const COPIAS = 4;

/**
 * Faixa fina que corre na horizontal sem parar, só como detalhe entre as seções.
 * Ela acelera quando a página rola e segue o sentido da rolagem.
 */
export function Esteira({ itens }: { itens: Item[] }) {
  const raiz = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el || semMovimento()) return;
      const trilho = el.querySelector<HTMLElement>('[data-trilho]')!;
      const mover = gsap.quickSetter(trilho, 'x', 'px');

      let x = 0;
      let sentido = 1;
      let impulso = 0;
      let visivel = false;

      const gatilho = ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (visivel = self.isActive),
        onUpdate: (self) => {
          const v = self.getVelocity();
          if (Math.abs(v) > 20) sentido = v < 0 ? -1 : 1;
          impulso = Math.min(Math.abs(v) / 200, 7);
        },
      });
      visivel = gatilho.isActive;

      const tique = (_tempo: number, delta: number) => {
        if (!visivel) return;
        const largura = trilho.scrollWidth / COPIAS; // largura de uma cópia da lista
        if (!largura) return;
        impulso *= 0.94; // o empurrão da rolagem vai sumindo
        x -= sentido * VELOCIDADE * (1 + impulso) * (delta / 1000);
        // Dá a volta sem emenda: quando anda uma cópia inteira, recomeça.
        x = ((x % largura) - largura) % largura;
        mover(x);
      };
      gsap.ticker.add(tique);
      return () => gsap.ticker.remove(tique);
    },
    { scope: raiz },
  );

  const faixa = (oculta: boolean, chave: number) => (
    <ul key={chave} aria-hidden={oculta || undefined} className="flex shrink-0 items-center">
      {itens.map((item) => (
        <li key={item.texto} className="flex items-center gap-5 pr-5">
          <span className="rotulo whitespace-nowrap text-tinta-2">{item.texto}</span>
          <span className="block h-6 w-6" aria-hidden>
            <Peca img={item.img} cedo className="h-full w-full object-contain [filter:none]" />
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={raiz} className="overflow-hidden border-y border-linha py-2.5">
      <div data-trilho className="flex w-max will-change-transform">
        {Array.from({ length: COPIAS }, (_, i) => faixa(i > 0, i))}
      </div>
    </div>
  );
}
