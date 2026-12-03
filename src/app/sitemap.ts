import type { MetadataRoute } from 'next';
import { execSync } from 'node:child_process';
import { CATEGORIAS, MARCAS } from '@/data/catalogo';
import { SITE } from '@/data/site';

export const dynamic = 'force-static';

/**
 * Data da última alteração = data do último commit que mexeu nos arquivos da página.
 * (O Google ignora datas que mudam a cada build.)
 */
function ultimaAlteracao(...arquivos: string[]) {
  arquivos = arquivos.filter(Boolean);
  if (!arquivos.length) return undefined;
  try {
    const saida = execSync(`git log -1 --format=%cI -- ${arquivos.join(' ')}`, { encoding: 'utf8' }).trim();
    return saida ? new Date(saida) : undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const catalogo = ultimaAlteracao('src/data/catalogo.ts');
  const pagina = (caminho: string, arquivo: string, prioridade: number, data = ultimaAlteracao(arquivo)) => ({
    url: `${SITE.url}${caminho}`,
    lastModified: data,
    priority: prioridade,
  });

  return [
    pagina('/', 'src/app/page.tsx', 1),
    pagina('/produtos/', 'src/app/produtos/page.tsx', 0.9, catalogo),
    ...CATEGORIAS.map((c) => pagina(`/produtos/${c.slug}/`, '', 0.8, catalogo)),
    pagina('/marcas/', 'src/app/marcas/page.tsx', 0.8, catalogo),
    ...MARCAS.map((m) => pagina(`/marcas/${m.slug}/`, '', 0.8, catalogo)),
    pagina('/orcamento/', 'src/app/orcamento/page.tsx', 0.7),
    pagina('/sobre/', 'src/app/sobre/page.tsx', 0.5),
    pagina('/privacidade/', 'src/app/privacidade/page.tsx', 0.2),
  ];
}
