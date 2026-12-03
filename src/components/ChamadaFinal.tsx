import { SITE } from '@/data/site';
import { Revelar } from './Revelar';
import { FormularioOrcamento } from './FormularioOrcamento';
import { LinkWhatsApp } from './LinkWhatsApp';
import { PecaGiratoria } from './PecaGiratoria';
import { SetaDiagonal } from './Icones';

type Props = {
  titulo?: string;
  mensagemWhats?: string;
  local: string;
};

/** Fecho das páginas: título, contatos diretos e o formulário de orçamento. */
export function ChamadaFinal({
  titulo = 'Qual peça a sua máquina precisa?',
  mensagemWhats = 'Olá! Gostaria de um orçamento de peças.',
  local,
}: Props) {
  return (
    <section id="orcamento" className="relative overflow-clip border-t border-linha py-14 md:py-20">
      <PecaGiratoria
        img="afiador-rebolo-gerber"
        className="absolute -right-[6%] top-6 w-[30vw] opacity-90 md:right-[3%] md:top-8 md:w-[9vw]"
        giro={220}
      />
      <Revelar className="caixa relative grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p data-revelar className="sobretitulo">
            Orçamento
          </p>
          <h2 data-linhas className="titulo titulo-lg mt-6 max-w-[12ch]">
            {titulo}
          </h2>
          <p data-revelar className="texto mt-6 max-w-sm">
            Diga a peça e o modelo da máquina, mesmo que ela não esteja no catálogo, e a nossa equipe responde com o orçamento.
          </p>
          <ul data-revelar className="mt-10 border-t border-linha text-[0.95rem]">
            <li className="border-b border-linha">
              <LinkWhatsApp
                mensagem={mensagemWhats}
                local={`${local}-contato`}
                className="group flex items-center justify-between py-3.5"
              >
                <span>
                  <span className="rotulo block text-tinta-3">WhatsApp</span>
                  {SITE.telefone}
                </span>
                <SetaDiagonal className="text-bronze transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </LinkWhatsApp>
            </li>
            <li className="border-b border-linha">
              <a href={`mailto:${SITE.email}`} className="group flex items-center justify-between py-3.5">
                <span>
                  <span className="rotulo block text-tinta-3">E-mail</span>
                  {SITE.email}
                </span>
                <SetaDiagonal className="text-bronze transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          </ul>
        </div>
        <div data-revelar className="md:col-span-6 md:col-start-7">
          <FormularioOrcamento local={local} />
        </div>
      </Revelar>
    </section>
  );
}
