import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.nome,
    short_name: 'Texport',
    description: 'Peças para máquinas de corte automático da indústria têxtil.',
    start_url: '/',
    display: 'browser',
    background_color: '#f2f0ea',
    theme_color: '#0f0e0d',
    lang: 'pt-BR',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
