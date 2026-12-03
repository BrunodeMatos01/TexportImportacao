import { SITE } from '@/data/site';

const CHAVE_ORIGEM = 'texport-origem';

export type Origem = { canal: string; entrada: string };

/** Descobre por onde o visitante chegou, sem cookies. Roda uma vez por sessão. */
export function registrarOrigem() {
  try {
    if (sessionStorage.getItem(CHAVE_ORIGEM)) return;
    const p = new URLSearchParams(location.search);
    const ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    let canal = 'Acesso direto';
    if (p.get('gclid') || p.get('utm_medium') === 'cpc') canal = 'Anúncio no Google';
    else if (p.get('fbclid')) canal = 'Instagram ou Facebook';
    else if (p.get('utm_source')) canal = `Campanha (${p.get('utm_source')})`;
    else if (/google\./.test(ref)) canal = 'Google';
    else if (/bing\.com|duckduckgo\.com|yahoo\./.test(ref)) canal = 'Busca (Bing e outros)';
    else if (/instagram\.com|facebook\.com|fb\.com/.test(ref)) canal = 'Instagram ou Facebook';
    else if (/chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google|copilot\.microsoft|claude\.ai/.test(ref))
      canal = 'Assistente de IA';
    else if (ref && !ref.includes('texportimportacao')) canal = `Outro site (${ref})`;
    const origem: Origem = { canal, entrada: location.pathname };
    sessionStorage.setItem(CHAVE_ORIGEM, JSON.stringify(origem));
  } catch {
    /* navegador sem sessionStorage: segue sem origem */
  }
}

export function lerOrigem(): Origem | null {
  try {
    const bruto = sessionStorage.getItem(CHAVE_ORIGEM);
    return bruto ? (JSON.parse(bruto) as Origem) : null;
  } catch {
    return null;
  }
}

/** Link de WhatsApp com a mensagem pronta. */
export function linkWhatsApp(mensagem: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Acrescenta "Encontrei vocês pelo Google." quando a origem é conhecida. */
export function comOrigem(mensagem: string) {
  const origem = lerOrigem();
  if (!origem || origem.canal === 'Acesso direto' || origem.canal.startsWith('Outro site')) return mensagem;
  return `${mensagem} Encontrei vocês pelo ${origem.canal.replace(/^Anúncio no /, '')}.`;
}

export function mascaraTelefone(valor: string) {
  const d = valor.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
