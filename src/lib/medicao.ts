import { SITE } from '@/data/site';
import { lerOrigem } from './contato';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const CHAVE = 'texport-consentimento';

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

let iniciado = false;

/** Carrega o GA4 com tudo negado por padrão (Consent Mode v2). */
export function iniciarMedicao() {
  if (iniciado || typeof window === 'undefined') return;
  iniciado = true;
  window.gtag = gtag;
  const aceito = lerConsentimento() === 'aceito';
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: aceito ? 'granted' : 'denied',
  });
  gtag('js', new Date());
  gtag('config', SITE.ga4);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`;
  document.head.appendChild(s);
}

export function salvarConsentimento(valor: 'aceito' | 'recusado') {
  try {
    localStorage.setItem(CHAVE, valor);
  } catch {
    /* sem armazenamento: vale só para esta visita */
  }
  gtag('consent', 'update', { analytics_storage: valor === 'aceito' ? 'granted' : 'denied' });
}

/** Envia um evento ao GA4. Nunca mande nome, telefone ou e-mail aqui. */
export function evento(nome: string, parametros: Record<string, string | number> = {}) {
  if (typeof window === 'undefined' || !window.gtag) return;
  const origem = lerOrigem();
  window.gtag('event', nome, {
    lead_source: origem?.canal ?? 'desconhecida',
    landing_page: origem?.entrada ?? '',
    ...parametros,
  });
}
