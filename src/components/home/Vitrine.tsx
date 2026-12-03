'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap, useGSAP, semMovimento } from '@/lib/gsap';
import { CATEGORIAS, produtosDaCategoria } from '@/data/catalogo';
import { Peca } from '../Peca';
import { Mostrador } from '../Mostrador';
import { Seta } from '../Icones';

const ITENS = CATEGORIAS.slice(0, 6);
const PASSO = 44; // graus entre uma peça e a próxima na roda
const GIRO_MOSTRADOR = 90; // graus que o mostrador gira a cada peça, sempre no ritmo da rolagem

/**
 * Vitrine presa na tela. As peças ficam presas a uma roda grande: conforme a página
 * rola, a roda gira aos poucos, a peça atual sai pelo arco e a próxima chega ao centro.
 * Cada peça "descansa" no centro por um bom trecho da rolagem, para a troca não ficar pela metade.
 */
export function Vitrine() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el) return;
      const palco = el.querySelector<HTMLElement>('[data-palco]')!;
      const pecas = gsap.utils.toArray<HTMLElement>('[data-vitrine-peca]', el);
      const textos = gsap.utils.toArray<HTMLElement>('[data-vitrine-texto]', el);
      const mostrador = el.querySelector<HTMLElement>('[data-vitrine-mostrador]');
      const progresso = el.querySelector<HTMLElement>('[data-vitrine-progresso]');
      const simples = semMovimento();
      const n = pecas.length;
      const rad = Math.PI / 180;
      // Trecho da rolagem de cada peça gasto na troca (o resto ela fica parada no centro).
      const TROCA = 0.5;

      const desenhar = (bruto: number) => {
        // bruto vai de 0 a n-1, em linha reta com a rolagem.
        const base = Math.min(Math.floor(bruto), n - 2);
        const resto = bruto - base;
        const t = gsap.utils.clamp(0, 1, (resto - (1 - TROCA) / 2) / TROCA);
        const suave = t * t * (3 - 2 * t);
        const p = base + suave; // posição "com descanso"

        const raio = Math.max(palco.offsetHeight, palco.offsetWidth) * 0.85;
        pecas.forEach((peca, i) => {
          const d = i - p;
          const dist = Math.abs(d);
          if (simples) {
            gsap.set(peca, { autoAlpha: Math.round(p) === i ? 1 : 0 });
            return;
          }
          const angulo = d * PASSO;
          gsap.set(peca, {
            x: Math.sin(angulo * rad) * raio,
            y: (1 - Math.cos(angulo * rad)) * raio,
            rotation: angulo,
            scale: 1 - Math.min(dist, 1) * 0.35,
            autoAlpha: gsap.utils.clamp(0, 1, 1 - dist / 0.95),
          });
        });
        textos.forEach((texto, i) => {
          const d = i - p;
          gsap.set(texto, {
            autoAlpha: simples ? (Math.round(p) === i ? 1 : 0) : gsap.utils.clamp(0, 1, 1 - Math.abs(d) / 0.55),
            y: simples ? 0 : d * 70,
          });
        });
        // O mostrador gira sem parar, na mesma velocidade da rolagem, como uma roda.
        if (mostrador && !simples) gsap.set(mostrador, { rotation: -bruto * GIRO_MOSTRADOR });
        if (progresso) gsap.set(progresso, { scaleX: bruto / (n - 1) });
      };

      const estado = { v: 0 };
      desenhar(0);
      gsap.to(estado, {
        v: n - 1,
        ease: 'none',
        onUpdate: () => desenhar(estado.v),
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: simples ? true : 0.9,
          onRefresh: () => desenhar(estado.v),
        },
      });
    },
    { scope: raiz },
  );

  return (
    <section
      ref={raiz}
      aria-label="Principais linhas de peças"
      className="relative"
      style={{ height: `${ITENS.length * 70 + 100}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-clip border-y border-linha bg-branco">
        <div className="caixa flex items-center justify-between pt-20">
          <p className="sobretitulo">Linhas principais</p>
          <p className="rotulo flex items-center gap-2 text-tinta-3">
            Role para girar
            <span className="relative block h-6 w-px overflow-hidden bg-linha">
              <span className="absolute inset-0 animate-[pulso_1.8s_ease-in-out_infinite] bg-bronze" />
            </span>
          </p>
        </div>

        <div className="caixa relative grid flex-1 grid-rows-[1.1fr_1fr] md:grid-cols-12 md:grid-rows-1">
          {/* Roda com as peças */}
          <div data-palco className="relative md:order-2 md:col-span-7">
            <div aria-hidden className="absolute inset-0 grid place-items-center">
              <div data-vitrine-mostrador className="aspect-square w-[min(78vw,46svh)] text-tinta md:w-[min(44vw,74svh)]">
                <Mostrador graduado className="h-full w-full" />
              </div>
            </div>
            {ITENS.map((c, i) => (
              <div
                key={c.slug}
                data-vitrine-peca
                className="absolute inset-x-[18%] inset-y-[11%] md:inset-x-[22%] md:inset-y-[17%]"
                style={i > 0 ? { visibility: 'hidden' } : undefined}
              >
                <Peca img={c.peca} cedo alt={i === 0 ? c.nome : ''} className="h-full w-full object-contain" />
              </div>
            ))}
          </div>

          {/* Texto */}
          <div className="relative md:order-1 md:col-span-5">
            {ITENS.map((c, i) => {
              const total = produtosDaCategoria(c.slug).length;
              return (
                <div
                  key={c.slug}
                  data-vitrine-texto
                  className="absolute inset-0 flex flex-col justify-start pt-2 md:justify-center md:pt-0"
                  style={i > 0 ? { visibility: 'hidden' } : undefined}
                >
                  <p className="rotulo text-bronze">
                    {String(i + 1).padStart(2, '0')}{' '}
                    <span className="text-tinta-3">/ {String(ITENS.length).padStart(2, '0')}</span>
                  </p>
                  <h2 className="titulo titulo-lg mt-3 md:mt-5">{c.nome}</h2>
                  <p className="texto mt-3 max-w-sm md:mt-5">{c.resumo}</p>
                  <Link
                    href={`/produtos/${c.slug}/`}
                    className="group mt-5 inline-flex items-center gap-3 self-start text-[0.95rem] md:mt-8"
                  >
                    <span className="link-fio">
                      Ver {total} {total === 1 ? 'peça' : 'peças'}
                    </span>
                    <Seta className="transition-transform duration-500 group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="h-0.5 w-full bg-linha">
          <div data-vitrine-progresso className="h-0.5 w-full origin-left bg-bronze" />
        </div>
      </div>
    </section>
  );
}
