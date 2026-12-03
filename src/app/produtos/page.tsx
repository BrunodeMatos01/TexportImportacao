import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIAS, MARCAS } from '@/data/catalogo';
import { SITE } from '@/data/site';
import { TopoPagina } from '@/components/TopoPagina';
import { Revelar } from '@/components/Revelar';
import { GradeCategorias } from '@/components/GradeCategorias';
import { ChamadaFinal } from '@/components/ChamadaFinal';
import { JsonLd, migalhas } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Catálogo de peças para máquinas industriais',
  description:
    'Catálogo de peças de reposição para máquinas industriais e de corte automático: lâminas, cerdas, lixas, afiadores, correias, kits de manutenção e mais. Importamos sob encomenda para todo o Brasil.',
  alternates: { canonical: '/produtos/' },
  openGraph: { url: '/produtos/', title: 'Catálogo de peças para máquinas industriais' },
};

export default function Produtos() {
  const lista = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Categorias de peças para máquinas de corte automático',
    itemListElement: CATEGORIAS.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.titulo,
      url: `${SITE.url}/produtos/${c.slug}/`,
    })),
  };

  return (
    <>
      <TopoPagina
        migalhas={[{ nome: 'Peças' }]}
        titulo="Catálogo de peças"
        resumo="Lâminas, cerdas, lixas, correias, kits e muito mais. Se a peça que você procura não estiver aqui, a gente importa sob encomenda."
        peca="kit-lectra-4000h-intermediario"
      />

      <section className="py-14 md:py-20">
        <Revelar className="caixa">
          <GradeCategorias />
        </Revelar>
      </section>

      <section className="border-t border-linha py-14 md:py-20">
        <Revelar className="caixa grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-revelar className="sobretitulo">
              Por marca
            </p>
            <h2 data-linhas className="titulo titulo-md mt-6">
              Procure pela sua máquina
            </h2>
          </div>
          <ul data-revelar className="flex flex-wrap content-start gap-2 md:col-span-8">
            {MARCAS.map((m) => (
              <li key={m.slug}>
                <Link href={`/marcas/${m.slug}/`} className="botao botao-linha text-tinta">
                  {m.nome}
                </Link>
              </li>
            ))}
          </ul>
        </Revelar>
      </section>

      <ChamadaFinal local="catalogo" />
      <JsonLd dados={[migalhas([{ nome: 'Peças', caminho: '/produtos/' }]), lista]} />
    </>
  );
}
