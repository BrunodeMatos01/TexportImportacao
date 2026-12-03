'use client';

import { type Produto, categoriaPorSlug, descricaoCompleta, marcaPorSlug, nomeDoProduto } from '@/data/catalogo';
import { evento } from '@/lib/medicao';
import { useOrcamento } from './Orcamento';
import { FotoProduto } from './Peca';
import { LinkWhatsApp } from './LinkWhatsApp';
import { Certo, Mais, WhatsApp } from './Icones';

/** Cartão de uma peça do catálogo, com botão para somar à lista de orçamento. */
export function CardProduto({ produto }: { produto: Produto }) {
  const { tem, alternar } = useOrcamento();
  const naLista = tem(produto.id);
  const nome = nomeDoProduto(produto);
  const marca = produto.maquina ? marcaPorSlug(produto.maquina)?.nome : produto.fabricante;
  const categoria = categoriaPorSlug(produto.categoria)!;

  return (
    <li id={produto.id} data-revelar className="group flex flex-col border-b border-r border-linha bg-papel">
      <div className="relative aspect-square overflow-hidden bg-branco">
        <span className="rotulo absolute left-3.5 top-3.5 text-tinta-3 sm:left-5 sm:top-5">{marca}</span>
        <div className="absolute inset-x-5 bottom-4 top-9 sm:inset-x-8 sm:bottom-6 sm:top-11">
          <FotoProduto
            img={produto.img}
            alt={descricaoCompleta(produto)}
            className="h-full w-full object-contain transition-transform duration-[900ms] ease-saida group-hover:scale-[1.07]"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <h3 className="text-[1rem] font-normal leading-snug sm:text-[1.05rem]">{nome}</h3>
        {(produto.detalhe || produto.modelos.length > 0) && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {[produto.detalhe, ...produto.modelos].filter(Boolean).map((m) => (
              <li key={m} className="rotulo border border-linha px-1.5 py-0.5 !tracking-[0.06em] text-tinta-2">
                {m}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex gap-2 pt-5">
          <button
            type="button"
            onClick={() => {
              if (!naLista) evento('add_to_quote', { categoria: categoria.slug });
              alternar(produto.id);
            }}
            aria-pressed={naLista}
            className={`botao !min-h-10 flex-1 !gap-2 !px-3 !text-[0.8rem] ${
              naLista ? '' : 'botao-linha text-tinta'
            }`}
          >
            {naLista ? <Certo /> : <Mais />}
            {naLista ? 'Na lista' : 'Orçamento'}
          </button>
          <LinkWhatsApp
            mensagem={`Olá! Gostaria de um orçamento de: ${descricaoCompleta(produto)}.`}
            local="produto"
            aria-label={`Pedir ${nome} pelo WhatsApp`}
            className="botao botao-linha !min-h-10 !px-3 text-tinta"
          >
            <WhatsApp />
          </LinkWhatsApp>
        </div>
      </div>
    </li>
  );
}
