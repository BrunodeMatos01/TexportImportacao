'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, useGSAP } from '@/lib/gsap';
import { MARCAS, produtosDaMarca } from '@/data/catalogo';
import { Peca } from './Peca';
import { LinkWhatsApp } from './LinkWhatsApp';
import { Mais, Seta } from './Icones';

/** Lista das marcas de máquina. No computador, uma peça acompanha o mouse. */
export function ListaMarcas() {
  const raiz = useRef<HTMLDivElement>(null);
  const [ativa, setAtiva] = useState<string | null>(null);

  useGSAP(
    () => {
      const el = raiz.current;
      if (!el || !window.matchMedia('(pointer: fine)').matches) return;
      const previa = el.querySelector<HTMLElement>('[data-previa]')!;
      const x = gsap.quickTo(previa, 'x', { duration: 0.7, ease: 'power3.out' });
      const y = gsap.quickTo(previa, 'y', { duration: 0.7, ease: 'power3.out' });
      const giro = gsap.quickTo(previa, 'rotation', { duration: 0.9, ease: 'power3.out' });
      let ultimoX = 0;
      const mover = (e: PointerEvent) => {
        const caixa = el.getBoundingClientRect();
        x(e.clientX - caixa.left);
        y(e.clientY - caixa.top);
        giro(gsap.utils.clamp(-18, 18, (e.clientX - ultimoX) * 0.9));
        ultimoX = e.clientX;
      };
      el.addEventListener('pointermove', mover);
      return () => el.removeEventListener('pointermove', mover);
    },
    { scope: raiz },
  );

  return (
    <div ref={raiz} className="relative" onPointerLeave={() => setAtiva(null)}>
      <ul className="border-t border-linha">
        {MARCAS.map((m, i) => {
          const total = produtosDaMarca(m.slug).length;
          return (
            <li key={m.slug} data-revelar className="border-b border-linha">
              <Link
                href={`/marcas/${m.slug}/`}
                onPointerEnter={() => setAtiva(m.slug)}
                onFocus={() => setAtiva(m.slug)}
                className="group flex items-center gap-4 py-5 md:py-7"
              >
                <span className="rotulo w-8 text-tinta-3">{String(i + 1).padStart(2, '0')}</span>
                <span className="titulo titulo-lg flex-1 transition-[transform,color] duration-700 ease-saida group-hover:translate-x-3 group-hover:text-bronze md:group-hover:translate-x-6">
                  {m.nome}
                </span>
                <span className="h-12 w-14 shrink-0 md:hidden">
                  <Peca img={m.peca} className="h-full w-full object-contain" />
                </span>
                <span className="rotulo hidden text-tinta-3 sm:block">
                  {total} {total === 1 ? 'peça' : 'peças'}
                </span>
                <Seta className="text-tinta-3 transition-all duration-500 group-hover:translate-x-1 group-hover:text-bronze" />
              </Link>
            </li>
          );
        })}
        {/* Convite para pedir peças de uma marca que ainda não está no catálogo */}
        <li data-revelar className="border-b border-linha">
          <LinkWhatsApp
            mensagem="Olá! Preciso de peças de uma marca que não está no site."
            local="outra-marca"
            className="group flex items-center gap-4 py-5 md:py-7"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-bronze text-bronze transition-colors duration-500 group-hover:bg-bronze group-hover:text-white">
              <Mais />
            </span>
            <span className="flex-1" onPointerEnter={() => setAtiva(null)}>
              <span className="titulo titulo-md block text-bronze transition-transform duration-700 ease-saida group-hover:translate-x-3">
                Outra marca?
              </span>
              <span className="texto mt-1 block !text-[0.95rem]">
                Solicite, que a gente importa para a sua indústria.
              </span>
            </span>
            <Seta className="text-bronze transition-transform duration-500 group-hover:translate-x-1" />
          </LinkWhatsApp>
        </li>
      </ul>

      {/* Prévia que segue o mouse */}
      <div
        data-previa
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 -ml-[8.5rem] -mt-[8.5rem] hidden h-[17rem] w-[17rem] md:block"
      >
        {MARCAS.map((m) => (
          <div
            key={m.slug}
            className={`absolute inset-0 grid place-items-center transition-[opacity,scale] duration-500 ease-saida ${
              ativa === m.slug ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
            }`}
          >
            <Peca img={m.peca} className="h-full w-full object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}
