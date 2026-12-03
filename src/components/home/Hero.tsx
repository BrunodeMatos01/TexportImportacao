'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap, SplitText, useGSAP, semMovimento } from '@/lib/gsap';
import { Peca } from '../Peca';
import { Mostrador } from '../Mostrador';
import { Seta } from '../Icones';

/**
 * Peças do topo. As posições são em % do "palco" (o quadrado do mostrador), então a
 * composição inteira cresce e encolhe junta, em qualquer tela, sem as peças se espalharem.
 *   x, y, l: canto esquerdo, canto de cima e largura, em % do palco
 *   prof: profundidade (quanto a peça se move); giro: graus que ela gira ao rolar a página
 */
const PECAS = [
  { img: 'laminas-lectra-q80', x: 58, y: 11, l: 24, prof: 1, giro: 38 },
  { img: 'cerdas-lectra-vector', x: 21, y: 41, l: 50, prof: 0.55, giro: -22 },
  { img: 'correias-yin-355', x: 23, y: 9, l: 28, prof: 0.3, giro: 95 },
  { img: 'bloco-deslizante-yin', x: 68, y: 57, l: 27, prof: 1.35, giro: -40 },
  { img: 'afiador-lectra-vt-5000-7000', x: 9, y: 16, l: 16, prof: 0.85, giro: 160 },
  { img: 'lixas-lectra-p80', x: 8, y: 50, l: 11, prof: 1.1, giro: -70 },
];

const PROMESSAS = ['Todo o Brasil', 'Peças sob encomenda', 'Compatíveis e originais'];

export function Hero() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el) return;
      const pecas = gsap.utils.toArray<HTMLElement>('[data-peca]', el);
      const titulo = el.querySelector<HTMLElement>('[data-titulo]')!;
      const apoio = gsap.utils.toArray<HTMLElement>('[data-apoio]', el);

      gsap.set(titulo, { visibility: 'visible' });
      if (semMovimento()) {
        gsap.set([...pecas, ...apoio, '[data-mostrador]'], { opacity: 1 });
        return;
      }

      // Entrada
      const entrada = gsap.timeline({ delay: 0.15 });
      const divisao = SplitText.create(titulo, { type: 'lines', mask: 'lines' });
      entrada.from(
        divisao.lines,
        { yPercent: 115, duration: 1.4, stagger: 0.1, onComplete: () => divisao.revert() },
        0,
      );
      entrada
        .fromTo(
          pecas,
          { opacity: 0, scale: 0.35, rotation: (i) => -PECAS[i].giro * 0.8, yPercent: 60 },
          { opacity: 1, scale: 1, rotation: 0, yPercent: 0, duration: 1.8, stagger: 0.09 },
          0.25,
        )
        .fromTo(
          '[data-mostrador]',
          { opacity: 0, scale: 0.8, rotation: -60 },
          { opacity: 1, scale: 1, rotation: 0, duration: 2 },
          0.2,
        )
        .fromTo(apoio, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.7);

      // Flutuação contínua
      gsap.utils.toArray<HTMLElement>('[data-flutua]', el).forEach((alvo, i) => {
        gsap.to(alvo, {
          y: i % 2 ? 10 : -10,
          rotation: i % 2 ? 2.5 : -2.5,
          duration: 3.2 + i * 0.45,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      });

      // Rolagem: as peças giram, crescem e se afastam
      gsap.utils.toArray<HTMLElement>('[data-rola]', el).forEach((alvo, i) => {
        const p = PECAS[i];
        gsap.to(alvo, {
          yPercent: -70 * p.prof,
          rotation: p.giro,
          scale: 1 + p.prof * 0.35,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
      });
      gsap.to('[data-mostrador-gira]', {
        rotation: 120,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
      gsap.to('[data-conteudo]', {
        yPercent: -12,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: '35% top', end: 'bottom top', scrub: true },
      });

      // Mouse: paralaxe leve
      if (window.matchMedia('(pointer: fine)').matches) {
        const movers = pecas.map((alvo, i) => ({
          x: gsap.quickTo(alvo, 'x', { duration: 1.2, ease: 'power3.out' }),
          y: gsap.quickTo(alvo, 'y', { duration: 1.2, ease: 'power3.out' }),
          f: PECAS[i].prof,
        }));
        const mover = (e: PointerEvent) => {
          const dx = e.clientX / window.innerWidth - 0.5;
          const dy = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(dx * -40 * m.f);
            m.y(dy * -30 * m.f);
          });
        };
        el.addEventListener('pointermove', mover);
        return () => el.removeEventListener('pointermove', mover);
      }
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="relative flex h-[100svh] min-h-[34rem] flex-col overflow-clip pt-[4.75rem]">
      {/*
        Duas áreas que nunca se sobrepõem:
        - telas estreitas: palco em cima, texto embaixo;
        - a partir de 1024px: texto à esquerda, palco à direita, os dois centralizados na altura.
      */}
      <div className="caixa flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:items-center lg:gap-x-10">
        {/* Palco: ocupa o espaço que sobrar e vira o maior quadrado que cabe nele */}
        <div
          aria-hidden
          className="pointer-events-none order-1 grid min-h-[7rem] flex-1 place-items-center py-2 [container-type:size] lg:order-2 lg:col-span-6 lg:h-full lg:justify-items-end lg:py-[3svh]"
        >
          <div className="relative aspect-square w-[min(100cqw,100cqh)] max-w-[52rem]">
            {/* Brilho quente atrás das peças */}
            <div className="absolute -inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(199_160_90/0.24),transparent)]" />
            <div data-mostrador className="absolute inset-0 text-tinta opacity-0">
              <div data-mostrador-gira className="h-full w-full">
                <Mostrador className="h-full w-full" />
              </div>
            </div>
            {PECAS.map((p, i) => (
              <div
                key={p.img}
                data-rola
                className="absolute"
                style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.l}%` }}
              >
                <div data-peca className="opacity-0">
                  <div data-flutua>
                    <Peca img={p.img} prioridade={i < 3} className="h-auto w-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Texto */}
        <div data-conteudo className="relative order-2 shrink-0 pb-6 lg:order-1 lg:col-span-6 lg:pb-0">
          <p data-apoio className="sobretitulo mb-3 opacity-0 lg:mb-[2.4svh]">
            Importadora de peças para a indústria
          </p>
          <h1 data-titulo className="titulo titulo-hero invisible max-w-[14ch] lg:max-w-[10ch]">
            Peças para as máquinas da sua <span className="text-bronze">indústria</span>
          </h1>
          <p data-apoio className="texto mt-4 max-w-lg opacity-0 lg:mt-[3svh]">
            Importamos para todo o Brasil a peça que a sua máquina precisa.
            <span className="hidden sm:inline">
              {' '}
              Do corte automático têxtil a qualquer linha da fábrica, e se não está no catálogo, a gente traz.
            </span>
          </p>
          <div data-apoio className="mt-4 flex flex-wrap gap-3 opacity-0 max-[359px]:flex-nowrap max-[359px]:gap-2 lg:mt-[3svh]">
            <Link href="/orcamento/" className="botao max-[359px]:!gap-2 max-[359px]:!px-3.5">
              Pedir orçamento <Seta />
            </Link>
            <Link href="/produtos/" className="botao botao-linha text-tinta max-[359px]:!px-3.5">
              Ver peças
            </Link>
          </div>
        </div>
      </div>

      {/* Linha de promessas: fica numa faixa própria, abaixo do palco */}
      <div className="caixa hidden shrink-0 pb-6 pt-2 lg:block">
        <ul data-apoio className="flex flex-wrap justify-end gap-x-7 gap-y-1 opacity-0">
          {PROMESSAS.map((p) => (
            <li key={p} className="rotulo flex items-center gap-2.5 text-tinta-2">
              <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
