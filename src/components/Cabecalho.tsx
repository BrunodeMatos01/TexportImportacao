'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/data/site';
import { CATEGORIAS, MARCAS, produtosDaMarca } from '@/data/catalogo';
import { useOrcamento } from './Orcamento';
import { LinkWhatsApp } from './LinkWhatsApp';
import { Peca } from './Peca';
import { Mais, Seta, SetaDiagonal, WhatsApp } from './Icones';

type Painel = 'pecas' | 'marcas' | null;

const LINKS: { href: string; texto: string; painel: Painel }[] = [
  { href: '/produtos/', texto: 'Peças', painel: 'pecas' },
  { href: '/marcas/', texto: 'Marcas', painel: 'marcas' },
  { href: '/sobre/', texto: 'Sobre', painel: null },
];

const MSG_PADRAO = 'Olá! Gostaria de um orçamento de peças.';

/**
 * Cabeçalho em "ilha" flutuante. No computador, passar o mouse em Peças ou Marcas
 * abre um painel com atalhos, e um realce desliza atrás do link apontado.
 */
export function Cabecalho() {
  const caminho = usePathname();
  const { itens } = useOrcamento();
  const [aberto, setAberto] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const [painel, setPainel] = useState<Painel>(null);
  const [realce, setRealce] = useState<{ left: number; width: number } | null>(null);
  const ultimo = useRef(0);
  const fechar = useRef<number>(0);

  // Some ao descer, volta ao subir.
  useEffect(() => {
    const aoRolar = () => {
      const y = window.scrollY;
      if (y > 320 && y > ultimo.current + 4) {
        setEscondido(true);
        setPainel(null);
      }
      if (y < ultimo.current - 4 || y <= 320) setEscondido(false);
      ultimo.current = y;
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  useEffect(() => {
    setAberto(false);
    setPainel(null);
    setRealce(null);
  }, [caminho]);

  useEffect(() => {
    document.documentElement.style.overflow = aberto ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      setPainel(null);
    };
    window.addEventListener('keydown', esc);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [aberto]);

  const ativo = (href: string) => caminho.startsWith(href);

  const apontar = (el: HTMLElement, alvo: Painel) => {
    window.clearTimeout(fechar.current);
    setRealce({ left: el.offsetLeft, width: el.offsetWidth });
    setPainel(alvo);
  };
  const sair = () => {
    fechar.current = window.setTimeout(() => {
      setPainel(null);
      setRealce(null);
    }, 140);
  };

  return (
    <>
      <header
        onPointerLeave={sair}
        onPointerEnter={() => window.clearTimeout(fechar.current)}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-500 ease-saida sm:px-5 ${
          escondido && !aberto ? '-translate-y-[130%]' : 'translate-y-0'
        }`}
      >
        <div className="pointer-events-auto mx-auto flex h-14 max-w-[70rem] items-center justify-between gap-3 rounded-full border border-linha bg-papel/85 pl-5 pr-1.5 max-[359px]:gap-1.5 max-[359px]:pl-3.5 shadow-[0_10px_40px_-18px_rgb(19_18_16/0.35)] backdrop-blur-xl">
          <Link href="/" aria-label="Texport Importação, página inicial" className="shrink-0">
            <img
              src="/img/texport-importacao.webp"
              width={520}
              height={147}
              alt="Texport Importação"
              className="h-7 w-auto transition-opacity duration-300 hover:opacity-70 max-[359px]:h-6"
            />
          </Link>

          <nav aria-label="Navegação principal" className="hidden md:block">
            <ul className="relative flex items-center">
              {/* Realce que desliza atrás do link apontado */}
              <li
                aria-hidden
                className={`pointer-events-none absolute top-1/2 -mt-[1.125rem] h-9 rounded-full bg-tinta/[0.07] transition-all duration-500 ease-saida ${
                  realce ? 'opacity-100' : 'opacity-0'
                }`}
                style={realce ? { left: realce.left, width: realce.width } : undefined}
              />
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={ativo(l.href) ? 'page' : undefined}
                    aria-expanded={l.painel ? painel === l.painel : undefined}
                    onPointerEnter={(e) => apontar(e.currentTarget, l.painel)}
                    onFocus={(e) => apontar(e.currentTarget, l.painel)}
                    className={`relative flex h-9 items-center gap-1.5 rounded-full px-4 text-[0.9rem] transition-colors ${
                      ativo(l.href) ? 'text-bronze' : ''
                    }`}
                  >
                    {l.texto}
                    {l.painel && (
                      <svg
                        width="8"
                        height="5"
                        viewBox="0 0 8 5"
                        fill="none"
                        aria-hidden
                        className={`transition-transform duration-500 ease-saida ${
                          painel === l.painel ? 'rotate-180' : ''
                        }`}
                      >
                        <path d="m1 1 3 3 3-3" stroke="currentColor" />
                      </svg>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <LinkWhatsApp
              mensagem={MSG_PADRAO}
              local="cabecalho"
              aria-label="Falar pelo WhatsApp"
              className="hidden h-11 w-11 place-items-center rounded-full border border-linha transition-colors duration-300 hover:border-bronze hover:bg-bronze hover:text-white sm:grid"
            >
              <WhatsApp />
            </LinkWhatsApp>
            <Link href="/orcamento/" className="botao !min-h-11 rounded-full !px-5 max-[359px]:!gap-2 max-[359px]:!px-3.5">
              Orçamento
              {itens.length > 0 ? (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-papel px-1 font-mono text-[0.625rem] text-tinta">
                  {itens.length}
                </span>
              ) : (
                <Seta />
              )}
            </Link>
            <button
              type="button"
              onClick={() => setAberto((v) => !v)}
              aria-expanded={aberto}
              aria-controls="menu-movel"
              aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-linha md:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-tinta transition-transform duration-500 ease-saida ${
                  aberto ? 'rotate-45' : '-translate-y-[3.5px]'
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-tinta transition-transform duration-500 ease-saida ${
                  aberto ? '-rotate-45' : 'translate-y-[3.5px]'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Painel de atalhos (computador) */}
        <div
          className={`mx-auto mt-2 hidden max-w-[70rem] origin-top overflow-hidden rounded-[1.75rem] border border-linha bg-branco/95 shadow-[0_30px_70px_-30px_rgb(19_18_16/0.45)] backdrop-blur-xl transition-all duration-500 ease-saida md:block ${
            painel ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-3 opacity-0'
          }`}
          aria-hidden={!painel}
        >
          {painel !== 'marcas' ? (
            <ul className="grid grid-cols-7 gap-px bg-linha/60 p-px">
              {CATEGORIAS.map((c) => (
                <li key={c.slug} className="bg-branco">
                  <Link
                    href={`/produtos/${c.slug}/`}
                    tabIndex={painel === 'pecas' ? 0 : -1}
                    className="group flex h-full flex-col items-center gap-2 px-2 pb-3 pt-4 text-center transition-colors duration-300 hover:bg-papel"
                  >
                    <span className="block h-14 w-full">
                      <Peca
                        img={c.peca}
                        className="h-full w-full object-contain transition-transform duration-700 ease-saida group-hover:-rotate-6 group-hover:scale-110"
                      />
                    </span>
                    <span className="text-[0.82rem] leading-tight transition-colors group-hover:text-bronze">
                      {c.nome}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid grid-cols-7 gap-px bg-linha/60 p-px">
              {MARCAS.map((m) => (
                <li key={m.slug} className="bg-branco">
                  <Link
                    href={`/marcas/${m.slug}/`}
                    tabIndex={painel === 'marcas' ? 0 : -1}
                    className="group flex h-full flex-col justify-between gap-6 p-4 transition-colors duration-300 hover:bg-papel"
                  >
                    <span className="rotulo text-tinta-3">{produtosDaMarca(m.slug).length} peças</span>
                    <span className="titulo text-[1.5rem] transition-colors group-hover:text-bronze">{m.nome}</span>
                  </Link>
                </li>
              ))}
              <li className="bg-tinta text-papel">
                <LinkWhatsApp
                  mensagem="Olá! Preciso de peças de uma marca que não está no site."
                  local="cabecalho-outra-marca"
                  className="flex h-full flex-col justify-between gap-6 p-4 transition-colors duration-300 hover:bg-bronze"
                >
                  <Mais />
                  <span className="text-[0.95rem] leading-tight">Outra marca? Solicite</span>
                </LinkWhatsApp>
              </li>
            </ul>
          )}
        </div>
      </header>

      {/* Menu de celular: tela cheia */}
      <div
        id="menu-movel"
        aria-hidden={!aberto}
        className={`fixed inset-0 z-40 flex flex-col bg-papel pt-20 transition-[clip-path,visibility] duration-700 ease-saida md:hidden ${
          aberto ? 'visible [clip-path:inset(0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'
        }`}
      >
        <nav aria-label="Menu" className="caixa flex-1 overflow-y-auto pt-4">
          <ul>
            {[
              { href: '/', texto: 'Início' },
              ...LINKS,
              { href: '/orcamento/', texto: 'Orçamento' },
            ].map((l, i) => (
              <li key={l.href} className="border-b border-linha">
                <Link
                  href={l.href}
                  tabIndex={aberto ? 0 : -1}
                  className="titulo flex items-baseline justify-between py-4 text-[2.4rem]"
                >
                  {l.texto}
                  <span className="rotulo text-tinta-3">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="rotulo mt-8 text-tinta-3">Peças</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 pb-8 text-[0.95rem] text-tinta-2">
            {CATEGORIAS.map((c) => (
              <li key={c.slug}>
                <Link href={`/produtos/${c.slug}/`} tabIndex={aberto ? 0 : -1}>
                  {c.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="caixa border-t border-linha py-5">
          <LinkWhatsApp mensagem={MSG_PADRAO} local="menu" className="flex items-center justify-between text-[0.95rem]">
            <span>
              <span className="rotulo block text-tinta-3">WhatsApp</span>
              {SITE.telefone}
            </span>
            <SetaDiagonal />
          </LinkWhatsApp>
        </div>
      </div>
    </>
  );
}
