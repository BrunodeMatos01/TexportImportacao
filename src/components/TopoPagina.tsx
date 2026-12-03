import Link from 'next/link';
import { Revelar } from './Revelar';
import { PecaGiratoria } from './PecaGiratoria';

type Props = {
  migalhas: { nome: string; caminho?: string }[];
  rotulo?: string;
  titulo: string;
  resumo?: string;
  peca?: string;
  children?: React.ReactNode;
};

/** Cabeçalho das páginas internas: caminho, título grande, resumo e uma peça girando ao lado. */
export function TopoPagina({ migalhas, titulo, resumo, peca, children }: Props) {
  return (
    <section className="relative overflow-clip border-b border-linha pt-[calc(var(--cabecalho)+2.5rem)] md:pt-[calc(var(--cabecalho)+5rem)]">
      {peca && (
        <PecaGiratoria
          img={peca}
          prioridade
          giro={70}
          desloca={18}
          className="absolute -right-[10%] top-[calc(var(--cabecalho)+1rem)] w-[52vw] opacity-95 sm:w-[38vw] md:right-[5%] md:top-[calc(var(--cabecalho)+2.5rem)] md:w-[27vw] md:max-w-[30rem]"
        />
      )}
      <Revelar className="caixa relative pb-12 md:pb-20">
        <nav aria-label="Você está em" data-revelar>
          <ol className="rotulo flex flex-wrap items-center gap-x-2 gap-y-1 text-tinta-3">
            <li>
              <Link href="/" className="hover:text-bronze">
                Início
              </Link>
            </li>
            {migalhas.map((m) => (
              <li key={m.nome} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {m.caminho ? (
                  <Link href={m.caminho} className="hover:text-bronze">
                    {m.nome}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-tinta-2">
                    {m.nome}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 data-linhas className="titulo titulo-lg mt-[34vw] max-w-[15ch] sm:mt-[20vw] md:mt-16">
          {titulo}
        </h1>
        {resumo && (
          <p data-revelar className="texto mt-6 max-w-md">
            {resumo}
          </p>
        )}
        {children && (
          <div data-revelar className="mt-8">
            {children}
          </div>
        )}
      </Revelar>
    </section>
  );
}
