import { SITE } from '@/data/site';
import { lerOrigem } from './contato';

/*
 * Medição do site (LGPD):
 *  - GA4 carrega sempre, mas com tudo negado (Consent Mode v2) até o visitante aceitar.
 *  - Microsoft Clarity e Pixel da Meta só carregam DEPOIS do "Aceitar".
 *  - Nenhum dado pessoal (nome, telefone, e-mail) é enviado para esses serviços.
 */

type Fila = ((...args: unknown[]) => void) & { q?: unknown[][]; queue?: unknown[][] };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: Fila;
    fbq?: Fila & { callMethod?: (...args: unknown[]) => void; loaded?: boolean; version?: string; push?: Fila };
    _fbq?: unknown;
  }
}

const CHAVE = 'texport-consentimento';

/** Eventos do GA4 que também viram eventos padrão do Pixel da Meta. */
const EVENTOS_META: Record<string, string> = {
  whatsapp_click: 'Contact',
  generate_lead: 'Lead',
};

export type Consentimento = 'aceito' | 'recusado' | null;

export function lerConsentimento(): Consentimento {
  try {
    const v = localStorage.getItem(CHAVE);
    return v === 'aceito' || v === 'recusado' ? v : null;
  } catch {
    return null;
  }
}

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // O gtag.js espera o objeto `arguments`, por isso a função abaixo.
  // eslint-disable-next-line prefer-rest-params
  (function (..._a: unknown[]) { window.dataLayer!.push(arguments); })(...args);
}

function carregarScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

let iniciado = false;
let extrasCarregados = false;

/** Microsoft Clarity (mapa de calor e gravações). */
function carregarClarity() {
  if (!SITE.clarity || window.clarity) return;
  const c: Fila = (...args: unknown[]) => {
    (c.q = c.q || []).push(args);
  };
  window.clarity = c;
  carregarScript(`https://www.clarity.ms/tag/${SITE.clarity}`);
  c('consent');
}

/** Pixel da Meta (anúncios no Instagram e no Facebook). */
function carregarPixel() {
  if (!SITE.metaPixel || window.fbq) return;
  const f = function (...args: unknown[]) {
    if (f.callMethod) f.callMethod(...args);
    else f.queue!.push(args);
  } as NonNullable<Window['fbq']>;
  f.push = f;
  f.loaded = true;
  f.version = '2.0';
  f.queue = [];
  window.fbq = f;
  window._fbq = f;
  carregarScript('https://connect.facebook.net/en_US/fbevents.js');
  f('init', SITE.metaPixel);
  f('track', 'PageView');
}

function carregarExtras() {
  if (extrasCarregados) return;
  extrasCarregados = true;
  carregarClarity();
  carregarPixel();
}

/** Carrega o GA4 com tudo negado por padrão e, se já houver aceite, os outros serviços. */
export function iniciarMedicao() {
  if (iniciado || typeof window === 'undefined') return;
  iniciado = true;
  window.gtag = gtag;
  const aceito = lerConsentimento() === 'aceito';
  gtag('consent', 'default', {
    ad_storage: aceito ? 'granted' : 'denied',
    ad_user_data: aceito ? 'granted' : 'denied',
    ad_personalization: 'denied',
    analytics_storage: aceito ? 'granted' : 'denied',
  });
  gtag('js', new Date());
  gtag('config', SITE.ga4);
  carregarScript(`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`);
  if (aceito) carregarExtras();
}

export function salvarConsentimento(valor: 'aceito' | 'recusado') {
  try {
    localStorage.setItem(CHAVE, valor);
  } catch {
    /* sem armazenamento: vale só para esta visita */
  }
  const aceito = valor === 'aceito';
  gtag('consent', 'update', {
    analytics_storage: aceito ? 'granted' : 'denied',
    ad_storage: aceito ? 'granted' : 'denied',
    ad_user_data: aceito ? 'granted' : 'denied',
  });
  if (aceito) {
    carregarExtras();
  } else {
    // Quem aceitou antes e agora recusou: avisa os serviços que já estavam carregados.
    window.clarity?.('consent', false);
    window.fbq?.('consent', 'revoke');
  }
}

/** Visualização de página nas navegações dentro do site (a primeira cada serviço registra sozinho). */
export function paginaVista(caminho: string) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', 'page_view', { page_path: caminho, page_location: location.href });
  window.fbq?.('track', 'PageView');
}

/** Envia um evento ao GA4 (e aos outros serviços, se aceitos). Nunca mande nome, telefone ou e-mail aqui. */
export function evento(nome: string, parametros: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  const origem = lerOrigem();
  window.gtag?.('event', nome, {
    lead_source: origem?.canal ?? 'desconhecida',
    landing_page: origem?.entrada ?? '',
    ...parametros,
  });
  window.clarity?.('event', nome);
  const padraoMeta = EVENTOS_META[nome];
  if (padraoMeta) window.fbq?.('track', padraoMeta);
}
