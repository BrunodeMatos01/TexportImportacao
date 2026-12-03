import type { Metadata } from 'next';
import { TopoPagina } from '@/components/TopoPagina';
import { Revelar } from '@/components/Revelar';
import { ListaMarcas } from '@/components/ListaMarcas';
import { ChamadaFinal } from '@/components/ChamadaFinal';
import { JsonLd, migalhas } from '@/components/JsonLd';
import { compartilhamento } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Peças por marca de máquina',
  description:
    'Peças de reposição por marca de máquina: Lectra, Gerber, Bullmer, Yin, Audaces, Kuris e outras sob encomenda. Importamos para todo o Brasil.',
  alternates: { canonical: '/marcas/' },
  openGraph: compartilhamento('/marcas/', 'Peças por marca de máquina'),
};

export default function Marcas() {
  return (
    <>
      <TopoPagina
        migalhas={[{ nome: 'Marcas' }]}
        titulo="Peças por marca de máquina"
        resumo="Escolha a marca da sua máquina para ver as peças. Se a sua marca não estiver na lista, é só pedir, que a gente importa."
        peca="guia-de-ferramentas-2-5-yin"
      />
      <section className="py-14 md:py-20">
        <Revelar className="caixa">
          <ListaMarcas />
        </Revelar>
      </section>
      <ChamadaFinal local="marcas" />
      <JsonLd dados={migalhas([{ nome: 'Marcas', caminho: '/marcas/' }])} />
    </>
  );
}
