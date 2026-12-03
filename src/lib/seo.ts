import type { Metadata } from 'next';
import { SITE } from '@/data/site';

/**
 * Dados de compartilhamento (WhatsApp, redes sociais) de uma página.
 * Sempre use esta função: quando uma página define `openGraph` por conta própria,
 * ela substitui o do layout inteiro e perderia a imagem e o nome do site.
 */
export function compartilhamento(caminho: string, titulo: string, descricao?: string): Metadata['openGraph'] {
  return {
    type: 'website',
    locale: 'pt_BR',
    siteName: SITE.nome,
    url: caminho,
    title: titulo,
    ...(descricao ? { description: descricao } : {}),
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: SITE.nome }],
  };
}

/** Limite prático da descrição que o Google mostra no resultado de busca. */
export const LIMITE_DESCRICAO = 155;

/** Junta as frases enquanto couberem no limite; as primeiras têm prioridade. */
export function descricaoCurta(frases: string[], limite = LIMITE_DESCRICAO) {
  let texto = '';
  for (const frase of frases.filter(Boolean)) {
    const tentativa = texto ? `${texto} ${frase}` : frase;
    if (tentativa.length <= limite) texto = tentativa;
  }
  return texto || frases[0];
}
