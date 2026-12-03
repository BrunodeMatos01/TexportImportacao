import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import { TopoPagina } from '@/components/TopoPagina';
import { Revelar } from '@/components/Revelar';
import { FormularioOrcamento } from '@/components/FormularioOrcamento';
import { LinkWhatsApp } from '@/components/LinkWhatsApp';
import { JsonLd, migalhas } from '@/components/JsonLd';
import { SetaDiagonal } from '@/components/Icones';

export const metadata: Metadata = {
  title: 'Orçamento de peças para máquinas industriais',
  description:
    'Peça orçamento de peças de reposição para máquinas industriais e de corte automático. Importamos sob encomenda e atendemos todo o Brasil.',
  alternates: { canonical: '/orcamento/' },
  openGraph: { url: '/orcamento/', title: 'Orçamento de peças para máquinas industriais' },
};

export default function Orcamento() {
  return (
    <>
      <TopoPagina
        migalhas={[{ nome: 'Orçamento' }]}
        titulo="Peça o seu orçamento"
        resumo="Diga a peça e o modelo da máquina, mesmo que ela não esteja no catálogo, e a nossa equipe responde com o orçamento."
        peca="afiador-rebolo-gerber"
      />

      <section className="py-14 md:py-24">
        <Revelar className="caixa grid gap-14 md:grid-cols-12">
          <div data-revelar className="md:col-span-7">
            <FormularioOrcamento comLista local="pagina-orcamento" />
          </div>

          <aside data-revelar className="md:col-span-4 md:col-start-9">
            <p className="rotulo text-tinta-3">Prefere falar direto?</p>
            <ul className="mt-4 border-t border-linha text-[0.95rem]">
              <li className="border-b border-linha">
                <LinkWhatsApp
                  mensagem="Olá! Gostaria de um orçamento de peças."
                  local="pagina-orcamento"
                  className="group flex items-center justify-between py-3.5"
                >
                  <span>
                    <span className="rotulo block text-tinta-3">WhatsApp</span>
                    {SITE.telefone}
                  </span>
                  <SetaDiagonal className="text-bronze" />
                </LinkWhatsApp>
              </li>
              <li className="border-b border-linha">
                <a href={`mailto:${SITE.email}`} className="flex items-center justify-between py-3.5">
                  <span>
                    <span className="rotulo block text-tinta-3">E-mail</span>
                    <span className="break-all">{SITE.email}</span>
                  </span>
                  <SetaDiagonal className="text-bronze" />
                </a>
              </li>
              <li className="border-b border-linha py-3.5">
                <span className="rotulo block text-tinta-3">Onde estamos</span>
                {SITE.cidade}, {SITE.uf}
              </li>
            </ul>
            <p className="texto mt-8 !text-[0.9rem]">
              Para agilizar, informe o nome ou o código da peça, o modelo da máquina e a quantidade.
            </p>
          </aside>
        </Revelar>
      </section>
      <JsonLd dados={migalhas([{ nome: 'Orçamento', caminho: '/orcamento/' }])} />
    </>
  );
}
