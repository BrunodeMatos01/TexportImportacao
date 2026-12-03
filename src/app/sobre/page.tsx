import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import { TopoPagina } from '@/components/TopoPagina';
import { Revelar } from '@/components/Revelar';
import { PecaGiratoria } from '@/components/PecaGiratoria';
import { ChamadaFinal } from '@/components/ChamadaFinal';
import { JsonLd, migalhas } from '@/components/JsonLd';
import { compartilhamento } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Sobre nós',
  description:
    'A Texport Importação, de Blumenau, SC, é importadora de peças de reposição para máquinas industriais e atende todo o Brasil.',
  alternates: { canonical: '/sobre/' },
  openGraph: compartilhamento('/sobre/', 'Sobre a Texport Importação'),
};

const PILARES = [
  {
    titulo: 'Missão',
    texto:
      'Importar peças de alta performance e precisão, unindo excelência técnica e agilidade para manter a indústria têxtil brasileira produzindo.',
  },
  {
    titulo: 'Visão',
    texto:
      'Ser a referência e o parceiro mais confiável da indústria têxtil brasileira, antecipando as necessidades de um mercado em evolução.',
  },
  {
    titulo: 'Valores',
    texto:
      'Integridade como base, qualidade como promessa e agilidade como resposta, sempre com foco no sucesso do cliente.',
  },
];

export default function Sobre() {
  return (
    <>
      <TopoPagina
        migalhas={[{ nome: 'Sobre' }]}
        titulo="Importadora de peças para a indústria"
        resumo={`De ${SITE.cidade}, ${SITE.uf}, importamos peças de reposição para máquinas industriais de todo o Brasil.`}
        peca="cerdas-audaces-bristle"
      />

      <section className="relative overflow-clip py-14 md:py-20">
        <PecaGiratoria
          img="correias-dentada-bullmer3"
          giro={140}
          className="absolute -left-[14%] bottom-6 w-[50vw] opacity-80 md:-left-[5%] md:w-[24vw]"
        />
        <Revelar className="caixa relative grid gap-10 md:grid-cols-12">
          <p data-revelar className="rotulo text-bronze md:col-span-3">
            Nosso diferencial
          </p>
          <div className="md:col-span-8">
            <p data-linhas className="titulo titulo-md">
              Em um setor que nunca para, precisão e velocidade decidem o resultado, e uma máquina parada é
              produção que não volta.
            </p>
            <p data-revelar className="texto mt-8 max-w-xl">
              Começamos pelo corte automático da indústria têxtil e hoje importamos peças para máquinas de qualquer
              setor. Se a sua fábrica precisa de uma peça, a gente traz, e queremos ser o seu fornecedor por muitos
              anos.
            </p>
          </div>
        </Revelar>
      </section>

      <section className="border-y border-linha bg-branco">
        <Revelar className="caixa">
          <ol className="grid md:grid-cols-3">
            {PILARES.map((p, i) => (
              <li
                key={p.titulo}
                data-revelar
                className="border-b border-linha py-10 last:border-b-0 md:border-b-0 md:border-l md:px-8 md:py-16 md:first:border-l-0 md:first:pl-0"
              >
                <span className="rotulo text-tinta-3">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="titulo titulo-md mt-6 md:mt-14">{p.titulo}</h2>
                <p className="texto mt-4">{p.texto}</p>
              </li>
            ))}
          </ol>
        </Revelar>
      </section>

      <ChamadaFinal local="sobre" />
      <JsonLd dados={migalhas([{ nome: 'Sobre', caminho: '/sobre/' }])} />
    </>
  );
}
