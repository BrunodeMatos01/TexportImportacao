import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MARCAS,
  categoriasDaMarca,
  descricaoCompleta,
  marcaPorSlug,
  produtosDaMarca,
} from '@/data/catalogo';
import { SITE } from '@/data/site';
import { TopoPagina } from '@/components/TopoPagina';
import { Revelar } from '@/components/Revelar';
import { CardProduto } from '@/components/CardProduto';
import { Faq, type Pergunta } from '@/components/Faq';
import { ChamadaFinal } from '@/components/ChamadaFinal';
import { JsonLd, migalhas, perguntas } from '@/components/JsonLd';
import { compartilhamento, LIMITE_DESCRICAO } from '@/lib/seo';

type Props = { params: Promise<{ marca: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return MARCAS.map((m) => ({ marca: m.slug }));
}

const maiuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const lista = (itens: string[]) =>
  itens.length <= 1 ? itens.join('') : `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { marca } = await params;
  const m = marcaPorSlug(marca);
  if (!m) return {};
  const categorias = categoriasDaMarca(m.slug).map((c) => c.nome.toLowerCase());
  const titulo = `Peças para máquinas de corte ${m.nome}`;
  // Lista todas as categorias se couber no limite do Google; senão, as cinco primeiras.
  const inteira = `Peças para máquinas de corte ${m.nome}: ${lista(categorias)}. Importamos para todo o Brasil.`;
  const descricao =
    inteira.length <= LIMITE_DESCRICAO
      ? inteira
      : `Peças para máquinas de corte ${m.nome}: ${categorias.slice(0, 5).join(', ')} e mais. Importamos para todo o Brasil.`;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: `/marcas/${m.slug}/` },
    openGraph: compartilhamento(`/marcas/${m.slug}/`, titulo, descricao),
  };
}

export default async function PaginaMarca({ params }: Props) {
  const { marca } = await params;
  const m = marcaPorSlug(marca);
  if (!m) notFound();

  const produtos = produtosDaMarca(m.slug);
  const categorias = categoriasDaMarca(m.slug);
  const modelos = [...new Set(produtos.flatMap((p) => p.modelos))];
  const nomesCategorias = categorias.map((c) => c.nome.toLowerCase());
  const url = `${SITE.url}/marcas/${m.slug}/`;

  const faq: Pergunta[] = [
    {
      pergunta: `Quais peças vocês têm para máquinas ${m.nome}?`,
      resposta: `Para ${m.nome} temos em catálogo ${lista(nomesCategorias)}, e trazemos outras peças de acordo com a sua necessidade.`,
    },
    {
      pergunta: `Como peço orçamento de peças para ${m.nome}?`,
      resposta:
        'Toque em Orçamento nas peças que você precisa para montar a lista e envie o pedido, ou chame direto no WhatsApp informando o modelo da máquina e a quantidade.',
    },
    {
      pergunta: 'A peça que eu preciso não está na lista, e agora?',
      resposta:
        'Mande o nome, o código ou uma foto da peça pelo WhatsApp, que nós importamos sob encomenda para a sua indústria.',
    },
  ];

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Peças para máquinas de corte ${m.nome}`,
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
        migalhas={[{ nome: 'Marcas', caminho: '/marcas/' }, { nome: m.nome }]}
        titulo={`Peças para máquinas ${m.nome}`}
        resumo={`${maiuscula(lista(nomesCategorias))} para máquinas de corte automático ${m.nome}.`}
        peca={m.peca}
      >
        <ul className="flex flex-wrap gap-2">
          {categorias.map((c) => (
            <li key={c.slug}>
              <a
                href={`#${c.slug}`}
                className="rotulo inline-block border border-linha px-2.5 py-1.5 text-tinta-2 transition-colors hover:border-bronze hover:text-bronze"
              >
                {c.nome}
              </a>
            </li>
          ))}
        </ul>
      </TopoPagina>

      {categorias.map((c) => {
        const daCategoria = produtos.filter((p) => p.categoria === c.slug);
        return (
          <section key={c.slug} id={c.slug} className="border-b border-linha py-12 md:py-16">
            <Revelar className="caixa">
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h2 className="titulo titulo-md">
                  {c.nome} <span className="text-tinta-3">{m.nome}</span>
                </h2>
                <Link href={`/produtos/${c.slug}/`} className="rotulo shrink-0 text-tinta-3 hover:text-bronze">
                  Ver todas
                </Link>
              </div>
              <ul className="grid grid-cols-2 border-l border-t border-linha md:grid-cols-3 xl:grid-cols-4">
                {daCategoria.map((p) => (
                  <CardProduto key={p.id} produto={p} />
                ))}
              </ul>
            </Revelar>
          </section>
        );
      })}

      {modelos.length > 0 && (
        <section className="border-b border-linha py-12 md:py-16">
          <Revelar className="caixa grid gap-6 md:grid-cols-12">
            <h2 data-revelar className="rotulo text-tinta-2 md:col-span-4">
              Modelos e códigos {m.nome} no catálogo
            </h2>
            <ul data-revelar className="flex flex-wrap gap-1.5 md:col-span-8">
              {modelos.map((modelo) => (
                <li key={modelo} className="rotulo border border-linha px-2 py-1 !tracking-[0.06em] text-tinta-2">
                  {modelo}
                </li>
              ))}
              <li className="texto basis-full pt-3 !text-[0.9rem]">
                Não achou o seu modelo? Trazemos sob encomenda.
              </li>
            </ul>
          </Revelar>
        </section>
      )}

      <section className="py-14 md:py-20">
        <Revelar className="caixa grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-revelar className="sobretitulo">
              Dúvidas
            </p>
            <h2 data-linhas className="titulo titulo-md mt-6">
              Peças {m.nome}
            </h2>
          </div>
          <div className="md:col-span-8">
            <Faq itens={faq} />
          </div>
        </Revelar>
      </section>

      <section className="border-t border-linha py-12 md:py-16">
        <Revelar className="caixa">
          <h2 data-revelar className="rotulo text-tinta-2">
            Outras marcas
          </h2>
          <ul data-revelar className="mt-6 flex flex-wrap gap-2">
            {MARCAS.filter((o) => o.slug !== m.slug).map((o) => (
              <li key={o.slug}>
                <Link href={`/marcas/${o.slug}/`} className="botao botao-linha !min-h-10 text-tinta">
                  {o.nome}
                </Link>
              </li>
            ))}
          </ul>
        </Revelar>
      </section>

      <ChamadaFinal
        local={`marca-${m.slug}`}
        titulo={`Precisa de peças para ${m.nome}?`}
        mensagemWhats={`Olá! Gostaria de um orçamento de peças para máquina ${m.nome}.`}
      />
      <JsonLd
        dados={[
          migalhas([
            { nome: 'Marcas', caminho: '/marcas/' },
            { nome: m.nome, caminho: `/marcas/${m.slug}/` },
          ]),
          itemList,
          perguntas(faq),
        ]}
      />
    </>
  );
}
