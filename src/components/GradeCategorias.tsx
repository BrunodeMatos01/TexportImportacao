import Link from 'next/link';
import { CATEGORIAS, produtosDaCategoria } from '@/data/catalogo';
import { Peca } from './Peca';
import { LinkWhatsApp } from './LinkWhatsApp';
import { SetaDiagonal } from './Icones';

/** Grade com as 14 categorias, em células separadas por linhas finas. */
export function GradeCategorias() {
  return (
    <ul className="grid grid-cols-2 border-l border-t border-linha md:grid-cols-3 lg:grid-cols-4">
      {CATEGORIAS.map((c, i) => {
        const total = produtosDaCategoria(c.slug).length;
        return (
          <li key={c.slug} data-revelar className="border-b border-r border-linha">
            <Link
              href={`/produtos/${c.slug}/`}
              className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-3.5 transition-colors duration-500 hover:bg-branco sm:p-5"
            >
              <div className="flex items-start justify-between">
                <span className="rotulo text-tinta-3">{String(i + 1).padStart(2, '0')}</span>
                <SetaDiagonal className="translate-y-1 text-bronze opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" />
              </div>
              <div className="pointer-events-none absolute inset-x-[16%] bottom-[24%] top-[13%]">
                <Peca
                  img={c.peca}
                  className="h-full w-full object-contain transition-transform duration-[900ms] ease-saida group-hover:-rotate-6 group-hover:scale-[1.12]"
                />
              </div>
              <div className="relative">
                <h3 className="titulo-sm font-light">{c.nome}</h3>
                <p className="rotulo mt-1 text-tinta-3">
                  {total} {total === 1 ? 'peça' : 'peças'}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
      {/* Fecha a grade: ocupa as células que sobram na última linha. */}
      <li data-revelar className="col-span-2 border-b border-r border-linha md:col-span-1 lg:col-span-2">
        <LinkWhatsApp
          mensagem="Olá! Procuro uma peça que não achei no catálogo do site."
          local="grade-categorias"
          className="group flex h-full min-h-40 flex-col justify-between bg-tinta p-3.5 text-papel transition-colors duration-500 hover:bg-bronze sm:p-5"
        >
          <span className="flex items-start justify-between">
            <span className="rotulo text-papel/55">Não achou?</span>
            <SetaDiagonal className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          <span>
            <span className="titulo titulo-md block max-w-[12ch]">Mande o código ou uma foto da peça</span>
            <span className="rotulo mt-3 block text-papel/55">WhatsApp</span>
          </span>
        </LinkWhatsApp>
      </li>
    </ul>
  );
}
