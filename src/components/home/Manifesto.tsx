'use client';

import { useRef } from 'react';
import { gsap, SplitText, useGSAP, semMovimento } from '@/lib/gsap';
import { Peca } from '../Peca';
import { Mostrador } from '../Mostrador';
import { LinkWhatsApp } from '../LinkWhatsApp';
import { Seta } from '../Icones';

// Peças presas ao anel, uma em cada quadrante. Todas coloridas, para aparecerem no fundo escuro.
const ORBITA = [
  { img: 'cerdas-lectra-vector', pos: 'left-1/2 top-0', tam: 'w-[30%]' },
  { img: 'bloco-deslizante-yin', pos: 'left-full top-1/2', tam: 'w-[26%]' },
  { img: 'correias-yin-355', pos: 'left-1/2 top-full', tam: 'w-[24%]' },
  { img: 'afiador-lectra-vt-5000-7000', pos: 'left-0 top-1/2', tam: 'w-[20%]' },
];

/** Faixa escura com a promessa da empresa: a frase se acende e um anel de peças gira com a rolagem. */
export function Manifesto() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el || semMovimento()) return;
      const frase = el.querySelector<HTMLElement>('[data-frase]')!;

      const divisao = SplitText.create(frase, { type: 'words' });
      gsap.fromTo(
        divisao.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: frase, start: 'top 85%', end: 'bottom 55%', scrub: 0.5 },
        },
      );

      const rolagem = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 };
      gsap.fromTo('[data-anel]', { rotation: -70 }, { rotation: 110, ease: 'none', scrollTrigger: rolagem });
      // Cada peça gira no sentido contrário, para ficar sempre de pé enquanto o anel roda.
      gsap.fromTo('[data-anel-peca]', { rotation: 70 }, { rotation: -110, ease: 'none', scrollTrigger: rolagem });
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="relative overflow-clip bg-noite py-16 text-papel md:py-24">
      <div className="caixa grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="sobretitulo mb-7 !text-bronze-claro">Por que a Texport</p>
          <p data-frase className="titulo titulo-lg max-w-[17ch]">
            Não está no catálogo? <span className="text-bronze-claro">A gente importa</span> para a sua indústria.
          </p>
          <p className="texto mt-7 max-w-md !text-papel/65">
            Trazemos a peça que a sua máquina precisa, para qualquer lugar do Brasil, e queremos ser o seu
            fornecedor por muitos anos.
          </p>
          <LinkWhatsApp
            mensagem="Olá! Preciso de uma peça que não encontrei no catálogo do site."
            local="manifesto"
            className="botao mt-8 [--frente:var(--color-tinta)] [--fundo:var(--color-papel)]"
          >
            Pedir uma peça sob encomenda <Seta />
          </LinkWhatsApp>
        </div>

        <div aria-hidden className="md:col-span-5">
          <div className="relative mx-auto aspect-square w-[72%] max-w-[26rem] md:w-[84%]">
            <div data-anel className="absolute inset-0">
              <Mostrador className="h-full w-full text-papel" />
              {ORBITA.map((p) => (
                <div key={p.img} className={`absolute ${p.pos} ${p.tam} -translate-x-1/2 -translate-y-1/2`}>
                  <div data-anel-peca>
                    <Peca img={p.img} className="h-auto w-full" />
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute inset-[30%] grid place-items-center rounded-full border border-linha-clara bg-noite">
              <span className="rotulo text-center text-papel/60">
                Sob
                <br />
                encomenda
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
