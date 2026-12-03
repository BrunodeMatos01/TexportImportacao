import Link from 'next/link';
import { CATEGORIAS } from '@/data/catalogo';
import { Hero } from '@/components/home/Hero';
import { Manifesto } from '@/components/home/Manifesto';
import { Vitrine } from '@/components/home/Vitrine';
import { SecaoMaquina } from '@/components/home/SecaoMaquina';
import { Revelar } from '@/components/Revelar';
import { GradeCategorias } from '@/components/GradeCategorias';
import { ListaMarcas } from '@/components/ListaMarcas';
import { Esteira } from '@/components/Esteira';
import { Faq, type Pergunta } from '@/components/Faq';
import { ChamadaFinal } from '@/components/ChamadaFinal';
import { JsonLd, perguntas } from '@/components/JsonLd';
import { Seta } from '@/components/Icones';

const FAQ: Pergunta[] = [
  {
    pergunta: 'As peças funcionam bem na minha máquina?',
    resposta:
      'Sim. Todas as peças que fornecemos são de alta qualidade e trabalham perfeitamente na máquina para a qual são indicadas.',
  },
  {
    pergunta: 'Vocês só vendem o que está no catálogo?',
    resposta:
      'Não. O catálogo mostra uma parte do que fornecemos, e como somos importadores, trazemos sob encomenda a peça que a sua indústria precisar.',
  },
  {
    pergunta: 'As peças são originais ou compatíveis?',
    resposta:
      'Trabalhamos com peças compatíveis e originais, então é só dizer no pedido qual opção você procura.',
  },
  {
    pergunta: 'Como peço um orçamento?',
    resposta:
      'Pelo formulário do site ou pelo WhatsApp, informando a peça, o modelo da máquina e a quantidade. Você também pode montar uma lista de peças direto no catálogo.',
  },
  {
    pergunta: 'Vocês atendem a minha região?',
    resposta: 'Sim, atendemos indústrias de todo o Brasil, a partir de Blumenau, em Santa Catarina.',
  },
  {
    pergunta: 'Posso ter a Texport como fornecedora fixa?',
    resposta:
      'Pode, e é isso que buscamos. Queremos ser o fornecedor de peças da sua indústria por muitos anos, inclusive para os itens que hoje não estão no nosso catálogo.',
  },
];

const PASSOS = [
  {
    titulo: 'Diga a peça',
    texto: 'Envie o nome, o código ou uma foto da peça, junto com o modelo da máquina.',
  },
  {
    titulo: 'Receba o orçamento',
    texto: 'A nossa equipe confere a compatibilidade e responde com o orçamento.',
  },
  {
    titulo: 'Combine o envio',
    texto: 'Com o pedido fechado, combinamos o envio para a sua fábrica, em qualquer lugar do Brasil.',
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Vitrine />

      {/* Catálogo */}
      <section className="py-14 md:py-20">
        <Revelar className="caixa">
          <div className="mb-8 grid gap-5 md:mb-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p data-revelar className="sobretitulo">
                Catálogo
              </p>
              <h2 data-linhas className="titulo titulo-lg mt-5">
                Peças por categoria
              </h2>
            </div>
            <div data-revelar className="md:col-span-4 md:col-start-9">
              <p className="texto">
                Escolha a categoria e monte a sua lista de orçamento. O que não estiver aqui, a gente importa sob
                encomenda.
              </p>
              <Link href="/produtos/" className="group mt-4 inline-flex items-center gap-3 text-[0.95rem]">
                <span className="link-fio">Ver o catálogo completo</span>
                <Seta className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <GradeCategorias />
        </Revelar>
      </section>

      <Esteira itens={CATEGORIAS.map((c) => ({ texto: c.nome, img: c.peca }))} />

      {/* Marcas */}
      <section className="py-14 md:py-20">
        <Revelar className="caixa grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p data-revelar className="sobretitulo">
              Por marca
            </p>
            <h2 data-linhas className="titulo titulo-xl mt-5 md:!text-[clamp(3.4rem,6.2vw,6.6rem)]">
              Marcas
            </h2>
            <p data-revelar className="texto mt-5 max-w-xs">
              Peças para a máquina que você tem. Se a sua marca não estiver na lista, é só pedir.
            </p>
          </div>
          <div className="md:col-span-8">
            <ListaMarcas />
          </div>
        </Revelar>
      </section>

      <Revelar>
        <SecaoMaquina />
      </Revelar>

      {/* Como funciona */}
      <section className="py-14 md:py-20">
        <Revelar className="caixa">
          <p data-revelar className="sobretitulo">
            Como funciona
          </p>
          <h2 data-linhas className="titulo titulo-lg mt-5 max-w-[14ch]">
            Do pedido à peça, sem enrolação
          </h2>
          <ol className="mt-10 grid gap-px bg-linha md:mt-12 md:grid-cols-3">
            {PASSOS.map((p, i) => (
              <li
                key={p.titulo}
                data-revelar
                className="group bg-papel p-6 transition-colors duration-500 hover:bg-tinta hover:text-papel md:p-8"
              >
                <span className="titulo block text-[3.2rem] text-bronze">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="titulo titulo-md mt-6 md:mt-10">{p.titulo}</h3>
                <p className="texto mt-3 max-w-xs transition-colors duration-500 group-hover:text-papel/70">
                  {p.texto}
                </p>
              </li>
            ))}
          </ol>
        </Revelar>
      </section>

      {/* Perguntas */}
      <section className="border-t border-linha py-14 md:py-20">
        <Revelar className="caixa grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p data-revelar className="sobretitulo">
              Dúvidas
            </p>
            <h2 data-linhas className="titulo titulo-lg mt-5">
              Perguntas frequentes
            </h2>
          </div>
          <div className="md:col-span-8">
            <Faq itens={FAQ} />
          </div>
        </Revelar>
      </section>

      <ChamadaFinal local="home" />
      <JsonLd dados={perguntas(FAQ)} />
    </>
  );
}
