'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, useGSAP, semMovimento } from '@/lib/gsap';
import { Seta } from '../Icones';

/** Faixa escura e compacta: texto de um lado, vídeo da máquina do outro. */
export function SecaoMaquina() {
  const raiz = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      const v = video.current;
      if (!el || !v) return;

      // O vídeo só carrega e toca quando a seção chega perto da tela.
      ScrollTrigger.create({
        trigger: el,
        start: 'top 120%',
        end: 'bottom top',
        onEnter: () => {
          v.preload = 'auto';
          v.play().catch(() => {});
        },
        onEnterBack: () => v.play().catch(() => {}),
        onLeave: () => v.pause(),
        onLeaveBack: () => v.pause(),
      });

      if (semMovimento()) return;

      gsap.fromTo(
        '[data-janela]',
        { clipPath: 'inset(14% 14% 14% 14%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: '[data-janela]', start: 'top 95%', end: 'top 35%', scrub: 0.6 },
        },
      );
      gsap.fromTo(
        v,
        { scale: 1.4 },
        {
          scale: 1.14,
          ease: 'none',
          scrollTrigger: { trigger: '[data-janela]', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      );
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="bg-noite py-14 text-papel md:py-20">
      <div className="caixa grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p data-revelar className="sobretitulo !text-bronze-claro">
            Sua produção
          </p>
          <h2 data-linhas className="titulo titulo-lg mt-6 max-w-[11ch]">
            Máquina parada é produção perdida.
          </h2>
          <p data-revelar className="texto mt-6 max-w-sm !text-papel/65">
            Importamos as peças de reposição que mantêm a sua fábrica trabalhando, com atendimento direto da nossa
            equipe.
          </p>
          <div data-revelar className="mt-8">
            <Link
              href="/orcamento/"
              className="botao [--frente:var(--color-tinta)] [--fundo:var(--color-papel)]"
            >
              Pedir orçamento <Seta />
            </Link>
          </div>
        </div>

        <div className="md:col-span-7">
          <div data-janela className="relative aspect-[16/10] w-full overflow-hidden md:max-h-[62svh]">
            <video
              ref={video}
              muted
              loop
              playsInline
              preload="none"
              poster="/img/maquina-de-corte.webp"
              style={{ transform: 'scale(1.14)' }}
              aria-label="Máquina de corte automático trabalhando"
              className="absolute inset-0 h-full w-full origin-top-left object-cover"
            >
              <source src="/video/maquina-de-corte-automatico.mp4" type="video/mp4" />
            </video>
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-linha-clara" />
          </div>
        </div>
      </div>
    </section>
  );
}
