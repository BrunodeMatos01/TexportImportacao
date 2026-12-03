import Link from 'next/link';
import { SITE } from '@/data/site';
import { CATEGORIAS, MARCAS } from '@/data/catalogo';
import { LinkWhatsApp } from './LinkWhatsApp';
import { LinkMedido } from './LinkMedido';
import { BotaoPreferencias } from './Consentimento';
import { SetaDiagonal } from './Icones';

export function Rodape() {
  const ano = new Date().getFullYear();
  return (
    <footer className="bg-noite text-papel">
      <div className="caixa grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-3">
          <img
            src="/img/texport-importacao.webp"
            width={520}
            height={147}
            alt="Texport Importação"
            loading="lazy"
            className="h-12 w-auto"
          />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-papel/60">
            Importadora de peças para máquinas industriais. De {SITE.cidade}, {SITE.uf}, para todo o Brasil.
          </p>
        </div>

        <nav aria-label="Peças" className="lg:col-span-4">
          <p className="rotulo text-papel/45">Peças</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.95rem]">
            {CATEGORIAS.map((c) => (
              <li key={c.slug}>
                <Link href={`/produtos/${c.slug}/`} className="text-papel/75 transition-colors hover:text-bronze-claro">
                  {c.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Marcas" className="lg:col-span-2">
          <p className="rotulo text-papel/45">Marcas</p>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            {MARCAS.map((m) => (
              <li key={m.slug}>
                <Link href={`/marcas/${m.slug}/`} className="text-papel/75 transition-colors hover:text-bronze-claro">
                  {m.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="rotulo text-papel/45">Contato</p>
          <ul className="mt-5 space-y-2.5 text-[0.95rem]">
            <li>
              <LinkWhatsApp
                mensagem="Olá! Gostaria de um orçamento de peças."
                local="rodape"
                className="inline-flex items-center gap-2 text-papel/75 transition-colors hover:text-bronze-claro"
              >
                WhatsApp <SetaDiagonal />
              </LinkWhatsApp>
            </li>
            <li>
              <a href={`tel:${SITE.telefoneLink}`} className="text-papel/75 transition-colors hover:text-bronze-claro">
                {SITE.telefone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="[overflow-wrap:anywhere] text-papel/75 transition-colors hover:text-bronze-claro"
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <LinkMedido
                href={SITE.instagram}
                medida="instagram_click"
                local="rodape"
                className="inline-flex items-center gap-2 text-papel/75 transition-colors hover:text-bronze-claro"
              >
                Instagram <SetaDiagonal />
              </LinkMedido>
            </li>
          </ul>
        </div>
      </div>

      <div className="caixa">
        <div className="h-px w-full bg-linha-clara" />
        <div className="rotulo flex flex-col gap-3 py-6 pr-16 text-papel/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {ano} {SITE.nome} <span className="mx-2 opacity-50">/</span> CNPJ {SITE.cnpj}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/sobre/" className="hover:text-papel">
                Sobre
              </Link>
            </li>
            <li>
              <Link href="/orcamento/" className="hover:text-papel">
                Orçamento
              </Link>
            </li>
            <li>
              <Link href="/privacidade/" className="hover:text-papel">
                Privacidade
              </Link>
            </li>
            <li>
              <BotaoPreferencias />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
