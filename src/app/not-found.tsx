import type { Metadata } from 'next';
import Link from 'next/link';
import { PecaGiratoria } from '@/components/PecaGiratoria';
import { Seta } from '@/components/Icones';

export const metadata: Metadata = {
  title: 'Página não encontrada',
  robots: { index: false, follow: true },
};

export default function NaoEncontrada() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-clip pt-[var(--cabecalho)]">
      <PecaGiratoria
        img="correias-yin-390"
        giro={160}
        desloca={0}
        className="absolute left-1/2 top-1/2 -ml-[35vw] -mt-[35vw] w-[70vw] opacity-25 md:-ml-[17vw] md:-mt-[17vw] md:w-[34vw]"
      />
      <div className="caixa relative text-center">
        <p className="sobretitulo">Erro 404</p>
        <h1 className="titulo titulo-xl mt-6">Peça não encontrada</h1>
        <p className="texto mx-auto mt-6 max-w-sm">
          Esta página não existe ou mudou de endereço, mas o catálogo completo está a um clique.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/produtos/" className="botao">
            Ver o catálogo <Seta />
          </Link>
          <Link href="/" className="botao botao-linha text-tinta">
            Página inicial
          </Link>
        </div>
      </div>
    </section>
  );
}
