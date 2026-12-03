import type { Metadata, Viewport } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import { SITE } from '@/data/site';
import { MARCAS } from '@/data/catalogo';
import { Provedores } from '@/components/Provedores';
import { Cabecalho } from '@/components/Cabecalho';
import { Rodape } from '@/components/Rodape';
import { Consentimento } from '@/components/Consentimento';
import { WhatsFlutuante } from '@/components/WhatsFlutuante';
import { JsonLd } from '@/components/JsonLd';
import './globals.css';

const texto = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--fonte-texto',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--fonte-mono',
  display: 'swap',
});

/** Códigos de verificação (Google, Bing, Meta). Só entram na página os que estiverem preenchidos em site.ts. */
function verificacoes(): Metadata['verification'] {
  const codigos: Record<string, string> = SITE.verificacao;
  const outros: Record<string, string> = {};
  if (codigos.bing) outros['msvalidate.01'] = codigos.bing;
  if (codigos.meta) outros['facebook-domain-verification'] = codigos.meta;
  return { ...(codigos.google ? { google: codigos.google } : {}), other: outros };
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    // Padrão do mercado: assunto da página primeiro e a marca curta no fim. Na home, a marca vem antes.
    default: 'Texport | Peças para máquinas industriais',
    template: '%s | Texport',
  },
  description:
    'Importadora de peças para máquinas industriais e de corte automático. Lâminas, cerdas, lixas, correias e kits, com peças sob encomenda para todo o Brasil.',
  applicationName: SITE.nome,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: SITE.nome,
    url: '/',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Texport Importação' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
  formatDetection: { telephone: false },
  verification: verificacoes(),
};

export const viewport: Viewport = {
  themeColor: '#f2f0ea',
  width: 'device-width',
  initialScale: 1,
};

const empresa = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE.url}/#empresa`,
  name: SITE.nome,
  url: SITE.url,
  logo: `${SITE.url}/icon-512.png`,
  image: `${SITE.url}/og.jpg`,
  description:
    'Importadora de peças de reposição para máquinas industriais, com atendimento em todo o Brasil e peças sob encomenda.',
  taxID: SITE.cnpj,
  telephone: SITE.telefoneLink,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE.cidade,
    addressRegion: SITE.uf,
    addressCountry: 'BR',
  },
  areaServed: { '@type': 'Country', name: 'Brasil' },
  sameAs: [SITE.instagram],
  knowsAbout: [
    'Importação de peças industriais',
    'Peças de reposição para máquinas industriais',
    ...MARCAS.map((m) => `Peças para máquinas de corte ${m.nome}`),
  ],
};

const site = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#site`,
  name: SITE.nome,
  url: SITE.url,
  inLanguage: 'pt-BR',
  publisher: { '@id': `${SITE.url}/#empresa` },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que o JavaScript está ativo antes da primeira pintura (usado nas animações de entrada). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#conteudo"
          className="botao fixed left-3 top-3 z-[80] -translate-y-20 focus-visible:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Provedores>
          <Cabecalho />
          <main id="conteudo">{children}</main>
          <Rodape />
          <WhatsFlutuante />
          <Consentimento />
        </Provedores>
        <div className="grao" aria-hidden />
        <JsonLd dados={[empresa, site]} />
      </body>
    </html>
  );
}
