// Auditoria do site no ar: lê o sitemap e confere cada página.
const SITE = 'https://www.texportimportacao.com';
const sm = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urls = [...sm.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const titulos = new Map();
const descricoes = new Map();
let problemas = 0;
const avisa = (url, msg) => {
  problemas++;
  console.log(`PROBLEMA ${url.replace(SITE, '')} -> ${msg}`);
};

for (const url of urls) {
  const res = await fetch(url, { redirect: 'manual' });
  const html = await res.text();
  const caminho = url.replace(SITE, '');
  if (res.status !== 200) avisa(url, `status ${res.status}`);

  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) avisa(url, `${h1} tags h1`);

  const titulo = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const tituloTxt = titulo.replace(/&amp;/g, '&');
  if (!titulo) avisa(url, 'sem title');
  if (tituloTxt.length > 60) avisa(url, `title com ${tituloTxt.length} caracteres`);
  if (titulos.has(titulo)) avisa(url, `title repetido com ${titulos.get(titulo)}`);
  titulos.set(titulo, caminho);

  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (!desc) avisa(url, 'sem description');
  if (desc.length > 165) avisa(url, `description com ${desc.length} caracteres`);
  if (descricoes.has(desc)) avisa(url, `description repetida com ${descricoes.get(desc)}`);
  descricoes.set(desc, caminho);

  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (canonical !== url) avisa(url, `canonical diferente: ${canonical}`);

  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  if (/noindex/.test(robots)) avisa(url, `robots: ${robots}`);
  if (!/<html[^>]*lang="pt-BR"/.test(html)) avisa(url, 'sem lang pt-BR');
  if (!/<meta name="viewport"/.test(html)) avisa(url, 'sem viewport');
  if (!/property="og:image"/.test(html)) avisa(url, 'sem og:image');

  const semAlt = [...html.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\balt=/.test(m[0])).length;
  if (semAlt) avisa(url, `${semAlt} imagens sem atributo alt`);

  // Dados estruturados
  const blocos = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const tipos = [];
  for (const b of blocos) {
    let dados;
    try {
      dados = JSON.parse(b);
    } catch (e) {
      avisa(url, `JSON-LD inválido: ${e.message}`);
      continue;
    }
    for (const item of [dados].flat()) {
      tipos.push(item['@type']);
      if (item['@type'] === 'BreadcrumbList') {
        item.itemListElement.forEach((el, i) => {
          if (el.position !== i + 1) avisa(url, 'breadcrumb com posição errada');
          if (!el.name || !el.item) avisa(url, 'breadcrumb sem name ou item');
        });
        const ultimo = item.itemListElement.at(-1).item;
        if (ultimo !== url) avisa(url, `breadcrumb termina em ${ultimo}`);
      }
      if (item['@type'] === 'FAQPage') {
        for (const q of item.mainEntity) {
          if (!q.name || !q.acceptedAnswer?.text) avisa(url, 'pergunta sem texto');
          if (!html.includes(q.name.replace(/&/g, '&amp;'))) avisa(url, `pergunta do FAQ não aparece na página: ${q.name}`);
        }
      }
      if (item['@type'] === 'ItemList') {
        item.itemListElement.forEach((el, i) => {
          if (el.position !== i + 1) avisa(url, 'lista com posição errada');
          if (!el.name || !el.url) avisa(url, 'item de lista sem name ou url');
        });
      }
      if (item['@type'] === 'LocalBusiness') {
        for (const campo of ['name', 'url', 'telephone', 'address', 'image']) {
          if (!item[campo]) avisa(url, `LocalBusiness sem ${campo}`);
        }
      }
    }
  }
  console.log(`ok  ${caminho.padEnd(34)} h1:${h1} title:${tituloTxt.length} desc:${desc.length} ld:[${tipos.join(',')}]`);
}

// Links internos quebrados
const vistos = new Set();
let quebrados = 0;
for (const url of urls) {
  const html = await (await fetch(url)).text();
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) vistos.add(m[1]);
}
for (const caminho of vistos) {
  if (caminho.startsWith('/_next/')) continue;
  const r = await fetch(SITE + caminho, { method: 'HEAD', redirect: 'manual' });
  if (r.status !== 200) {
    quebrados++;
    console.log(`LINK ${caminho} -> ${r.status} ${r.headers.get('location') || ''}`);
  }
}
console.log(`\n${urls.length} páginas, ${vistos.size} links internos conferidos, ${quebrados} com problema, ${problemas} problemas de página.`);
