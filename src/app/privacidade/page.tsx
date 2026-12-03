import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import { TopoPagina } from '@/components/TopoPagina';
import { JsonLd, migalhas } from '@/components/JsonLd';
import { compartilhamento } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Política de privacidade',
  description: 'Como a Texport Importação trata os dados enviados pelo site, de acordo com a LGPD.',
  alternates: { canonical: '/privacidade/' },
  openGraph: compartilhamento('/privacidade/', 'Política de privacidade'),
};

const BLOCOS = [
  {
    titulo: 'Quais dados coletamos',
    texto:
      'Quando você pede um orçamento, recebemos o nome, o e-mail, o telefone, a empresa e a mensagem que você escreveu. Não pedimos nenhum outro dado pessoal.',
  },
  {
    titulo: 'Para que usamos',
    texto:
      'Usamos esses dados apenas para responder ao seu pedido de orçamento e dar continuidade ao atendimento. Não vendemos nem repassamos seus dados para fins de publicidade.',
  },
  {
    titulo: 'Serviços que participam',
    texto:
      'O formulário é entregue por e-mail através do serviço EmailJS. Os botões de WhatsApp abrem uma conversa no aplicativo do WhatsApp, que tem a sua própria política. A medição de visitas é feita pelo Google Analytics e pelo Microsoft Clarity, e os anúncios no Instagram e no Facebook usam o Pixel da Meta.',
  },
  {
    titulo: 'Cookies e medição',
    texto:
      'O Google Analytics, o Microsoft Clarity e o Pixel da Meta só usam cookies se você aceitar no aviso do site. Se recusar, o Clarity e o Pixel nem são carregados, e nenhuma informação de navegação fica guardada no seu aparelho para esse fim. Você pode mudar essa escolha a qualquer momento no link Cookies, no rodapé.',
  },
  {
    titulo: 'O que fica no seu navegador',
    texto:
      'A sua lista de peças para orçamento e a informação de como você chegou ao site ficam guardadas só no seu navegador, para facilitar o pedido, e podem ser apagadas limpando os dados de navegação.',
  },
  {
    titulo: 'Seus direitos',
    texto: `Você pode pedir a qualquer momento para consultar, corrigir ou apagar os dados que nos enviou, escrevendo para ${SITE.email}. Os dados são tratados pela ${SITE.nome}, CNPJ ${SITE.cnpj}.`,
  },
];

export default function Privacidade() {
  return (
    <>
      <TopoPagina
        migalhas={[{ nome: 'Privacidade' }]}
        titulo="Política de privacidade"
        resumo="Como tratamos os dados enviados pelo site, de forma simples e direta."
      />
      <section className="py-14 md:py-24">
        <div className="caixa">
          <dl className="max-w-3xl border-t border-linha">
            {BLOCOS.map((b) => (
              <div key={b.titulo} className="grid gap-2 border-b border-linha py-7 md:grid-cols-12 md:gap-8">
                <dt className="titulo-sm font-light md:col-span-4">{b.titulo}</dt>
                <dd className="texto md:col-span-8">{b.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <JsonLd dados={migalhas([{ nome: 'Privacidade', caminho: '/privacidade/' }])} />
    </>
  );
}
