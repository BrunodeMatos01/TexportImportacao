import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CATEGORIAS,
  categoriaPorSlug,
  descricaoCompleta,
  marcasDaCategoria,
  produtosDaCategoria,
  type Categoria,
} from '@/data/catalogo';
import { SITE } from '@/data/site';
import { TopoPagina } from '@/components/TopoPagina';
import { Revelar } from '@/components/Revelar';
import { CardProduto } from '@/components/CardProduto';
import { Faq, type Pergunta } from '@/components/Faq';
import { ChamadaFinal } from '@/components/ChamadaFinal';
import { JsonLd, migalhas, perguntas } from '@/components/JsonLd';
import { compartilhamento, descricaoCurta } from '@/lib/seo';
import { SetaDiagonal } from '@/components/Icones';

type Props = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIAS.map((c) => ({ categoria: c.slug }));
}

const lista = (itens: string[]) =>
  itens.length <= 1 ? itens.join('') : `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const c = categoriaPorSlug(categoria);
  if (!c) return {};
  const marcas = marcasDaCategoria(c.slug).map((m) => m.nome);
  // O resumo e "todo o Brasil" entram sempre; a lista de marcas só se couber no limite do Google.
  const descricao = descricaoCurta([
    c.resumo,
    'Importamos para todo o Brasil.',
    marcas.length > 1 ? `Compatíveis com ${lista(marcas)}.` : '',
  ]);
  return {
    title: c.titulo,
    description: descricao,
    alternates: { canonical: `/produtos/${c.slug}/` },
    openGraph: compartilhamento(`/produtos/${c.slug}/`, c.titulo, descricao),
  };
}

/** Perguntas montadas com os dados reais da categoria (modelos e marcas do catálogo). */
function perguntasDaCategoria(c: Categoria): Pergunta[] {
  const produtos = produtosDaCategoria(c.slug);
  const marcas = marcasDaCategoria(c.slug).map((m) => m.nome);
  const modelos = [...new Set(produtos.flatMap((p) => p.modelos))];
  const nome = c.nome.toLowerCase();
  const itens: Pergunta[] = [];

  if (marcas.length) {
    itens.push({
      pergunta: `Para quais máquinas vocês têm ${nome}?`,
      resposta: `Em catálogo temos ${nome} para máquinas ${lista(marcas)}${
        modelos.length ? `, nos modelos ${lista(modelos)}` : ''
      }. Para outras marcas e modelos, importamos sob encomenda.`,
    });
  } else if (modelos.length) {
    itens.push({
      pergunta: `Quais medidas de ${nome} vocês têm?`,
      resposta: `No catálogo estão as medidas ${lista(modelos)}, e trazemos outras medidas sob encomenda.`,
    });
  }
  itens.push(
    {
      pergunta: `Como peço orçamento de ${nome}?`,
      resposta:
        'Toque em Orçamento na peça que você precisa para colocá-la na lista e envie o pedido, ou chame direto no WhatsApp informando o modelo da máquina e a quantidade.',
    },
    {
      pergunta: 'E se o modelo da minha máquina não estiver na lista?',
      resposta:
        'Mande o nome, o código ou uma foto da peça pelo WhatsApp, que nós importamos sob encomenda para a sua indústria.',
    },
  );
  return itens;
}

export default async function PaginaCategoria({ params }: Props) {
  const { categoria } = await params;
  const c = categoriaPorSlug(categoria);
  if (!c) notFound();

  const produtos = produtosDaCategoria(c.slug);
  const marcas = marcasDaCategoria(c.slug);
  const faq = perguntasDaCategoria(c);
  const outras = CATEGORIAS.filter((o) => o.slug !== c.slug);
  const url = `${SITE.url}/produtos/${c.slug}/`;

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: c.titulo,
    numberOfItems: produtos.length,
    itemListElement: produtos.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: descricaoCompleta(p),
      image: `${SITE.url}/img/produtos/${p.img}.webp`,
      url: `${url}#${p.id}`,
    })),
  };

  return (
    <>
      <TopoPagina
        migalhas={[{ nome: 'Peças', caminho: '/produtos/' }, { nome: c.nome }]}
        titulo={c.titulo}
        resumo={c.resumo}
        peca={c.peca}
      >
        {marcas.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {marcas.map((m) => (
              <li key={m.slug}>
                <Link
                  href={`/marcas/${m.slug}/`}
                  className="rotulo inline-flex items-center gap-2 border border-linha px-2.5 py-1.5 text-tinta-2 transition-colors hover:border-bronze hover:text-bronze"
                >
                  {m.nome} <SetaDiagonal className="h-2 w-2" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </TopoPagina>

      <section className="py-14 md:py-20">
        <Revelar className="caixa">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="rotulo text-tinta-2">
              {produtos.length} {produtos.length === 1 ? 'peça' : 'peças'}
            </h2>
            <p className="rotulo hidden text-tinta-3 sm:block">Toque em orçamento para montar a sua lista</p>
          </div>
          <ul className="grid grid-cols-2 border-l border-t border-linha md:grid-cols-3 xl:grid-cols-4">
            {produtos.map((p) => (
              <CardProduto key={p.id} produto={p} />
            ))}
          </ul>
        </Revelar>
      </section>

      <section className="border-t border-linha py-14 md:py-20">
        <Revelar className="caixa grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-revelar className="sobretitulo">
              Dúvidas
            </p>
            <h2 data-linhas className="titulo titulo-md mt-6">
              Sobre {c.nome.toLowerCase()}
            </h2>
          </div>
          <div className="md:col-span-8">
            <Faq itens={faq} />
          </div>
        </Revelar>
      </section>

      <section className="border-t border-linha py-14 md:py-20">
        <Revelar className="caixa">
          <h2 data-revelar className="rotulo text-tinta-2">
            Outras categorias
          </h2>
          <ul data-revelar className="mt-6 flex flex-wrap gap-2">
            {outras.map((o) => (
              <li key={o.slug}>
                <Link href={`/produtos/${o.slug}/`} className="botao botao-linha !min-h-10 text-tinta">
                  {o.nome}
                </Link>
              </li>
            ))}
          </ul>
        </Revelar>
      </section>

      <ChamadaFinal
        local={`categoria-${c.slug}`}
        titulo={`Precisa de ${c.nome.toLowerCase()}?`}
        mensagemWhats={`Olá! Gostaria de um orçamento de ${c.nome.toLowerCase()}.`}
      />
      <JsonLd
        dados={[
          migalhas([
            { nome: 'Peças', caminho: '/produtos/' },
            { nome: c.nome, caminho: `/produtos/${c.slug}/` },
          ]),
          itemList,
          perguntas(faq),
        ]}
      />
    </>
  );
}
