import imagens from './imagens.json';

// ---------------------------------------------------------------------------
// Catálogo da Texport. Para adicionar uma peça:
//  1. coloque a foto em legado/img/imgProdutos e rode `npm run imagens`;
//  2. acrescente uma linha em PRODUTOS usando o nome do arquivo gerado em `img`.
// ---------------------------------------------------------------------------

export type MarcaSlug = 'lectra' | 'gerber' | 'bullmer' | 'yin' | 'audaces' | 'kuris';

export type Marca = {
  slug: MarcaSlug;
  nome: string;
  /** Peça solta usada como ilustração da marca. */
  peca: string;
};

export type Categoria = {
  slug: string;
  nome: string;
  /** Singular, usado no nome de cada peça. */
  singular: string;
  /** Título (H1) da página da categoria. */
  titulo: string;
  resumo: string;
  capa: string;
  peca: string;
};

export type Produto = {
  id: string;
  categoria: string;
  /** Marca da máquina com que a peça é compatível. */
  maquina?: MarcaSlug;
  /** Marca do próprio produto, quando não é a da máquina (ex.: Plotag). */
  fabricante?: string;
  modelos: string[];
  detalhe?: string;
  img: string;
};

export const MARCAS: Marca[] = [
  { slug: 'lectra', nome: 'Lectra', peca: 'laminas-lectra-q80' },
  { slug: 'gerber', nome: 'Gerber', peca: 'yoke-gerber-z7' },
  { slug: 'bullmer', nome: 'Bullmer', peca: 'cerdas-bullmer' },
  { slug: 'yin', nome: 'Yin', peca: 'bloco-deslizante-yin' },
  { slug: 'audaces', nome: 'Audaces', peca: 'cerdas-audaces-bristle' },
  { slug: 'kuris', nome: 'Kuris', peca: 'correias-dentada-kuris' },
];

export const CATEGORIAS: Categoria[] = [
  {
    slug: 'laminas',
    nome: 'Lâminas',
    singular: 'Lâmina de corte',
    titulo: 'Lâminas para máquinas de corte automático',
    resumo:
      'Lâminas de corte para as principais máquinas do mercado, de Lectra e Gerber a Bullmer, Yin, Audaces e Kuris.',
    capa: 'capas-laminas',
    peca: 'laminas-lectra-mh8-mh9-mh88',
  },
  {
    slug: 'cerdas',
    nome: 'Cerdas',
    singular: 'Bloco de cerdas',
    titulo: 'Cerdas para máquinas de corte automático',
    resumo:
      'Blocos de cerdas para a mesa de corte, que sustentam o enfesto e deixam a lâmina atravessar o tecido.',
    capa: 'capa-cerdas-lectra',
    peca: 'cerdas-lectra-vector',
  },
  {
    slug: 'lixas',
    nome: 'Lixas',
    singular: 'Lixa de afiação',
    titulo: 'Lixas para máquinas de corte Lectra',
    resumo: 'Cintas de lixa para o sistema de afiação das máquinas Lectra, nas granas P80 e P150.',
    capa: 'capa-lixas-lectra',
    peca: 'lixas-lectra-p80',
  },
  {
    slug: 'afiadores',
    nome: 'Afiadores',
    singular: 'Afiador',
    titulo: 'Afiadores e rebolos para máquinas de corte',
    resumo: 'Rebolos e afiadores que mantêm o fio da lâmina, para máquinas Yin, Lectra, Gerber e Bullmer.',
    capa: 'afiador-yin',
    peca: 'afiador-lectra-vt-5000-7000',
  },
  {
    slug: 'correias',
    nome: 'Correias',
    singular: 'Correia',
    titulo: 'Correias para máquinas de corte automático',
    resumo: 'Correias lisas e dentadas de reposição para máquinas Yin, Bullmer e Kuris.',
    capa: 'correias-yin-240',
    peca: 'correias-dentada-bullmer1',
  },
  {
    slug: 'kits-de-manutencao',
    nome: 'Kits de manutenção',
    singular: 'Kit de manutenção',
    titulo: 'Kits de manutenção para máquinas Lectra',
    resumo:
      'Kits de manutenção preventiva para máquinas Lectra, para as revisões de 500, 1000, 2000 e 4000 horas.',
    capa: 'kit-lectra-4000h-pesado',
    peca: 'kit-lectra-4000h-intermediario',
  },
  {
    slug: 'guias-de-lamina',
    nome: 'Guias de lâmina',
    singular: 'Guia de lâmina',
    titulo: 'Guias de lâmina para máquinas Lectra',
    resumo: 'Guias que mantêm a lâmina alinhada durante o corte, para máquinas Lectra.',
    capa: 'guia-de-lamina-lectra',
    peca: 'guia-de-lamina-lectra',
  },
  {
    slug: 'guias-de-ferramenta',
    nome: 'Guias de ferramenta',
    singular: 'Guia de ferramenta',
    titulo: 'Guias de ferramenta para máquinas Yin',
    resumo: 'Guias de ferramenta para o cabeçote das máquinas Yin.',
    capa: 'capa-de-guia-de-ferramentas',
    peca: 'guia-de-ferramentas-2-5-yin',
  },
  {
    slug: 'bloco-deslizante',
    nome: 'Bloco deslizante',
    singular: 'Bloco deslizante',
    titulo: 'Bloco deslizante para máquinas Yin',
    resumo: 'Bloco deslizante para máquinas Yin, nas versões 2.0 e 2.5.',
    capa: 'bloco-deslizante-yin',
    peca: 'bloco-deslizante-yin',
  },
  {
    slug: 'bloco-trava',
    nome: 'Bloco trava',
    singular: 'Bloco trava',
    titulo: 'Bloco trava para máquinas Lectra',
    resumo: 'Bloco trava para máquinas Lectra IX6, IX9 e MX9.',
    capa: 'bloco-trava-lectra',
    peca: 'bloco-trava-lectra',
  },
  {
    slug: 'yoke',
    nome: 'Yoke',
    singular: 'Yoke',
    titulo: 'Yoke para máquinas Gerber',
    resumo: 'Yoke para máquinas de corte Gerber Z7.',
    capa: 'yoke-gerber-z7',
    peca: 'yoke-gerber-z7',
  },
  {
    slug: 'teclados',
    nome: 'Teclados',
    singular: 'Teclado bolha',
    titulo: 'Teclado bolha para máquinas Lectra',
    resumo: 'Teclado de membrana, o teclado bolha, para o painel das máquinas Lectra.',
    capa: 'teclado-bolha-lectra',
    peca: 'teclado-bolha-lectra',
  },
  {
    slug: 'cartuchos',
    nome: 'Cartuchos',
    singular: 'Cartucho de tinta',
    titulo: 'Cartuchos de tinta para plotter Lectra',
    resumo: 'Cartucho de tinta Alys INK para plotter Lectra.',
    capa: 'cartuchos-alys-ink',
    peca: 'cartuchos-alys-ink',
  },
  {
    slug: 'papeis',
    nome: 'Papéis',
    singular: 'Papel para plotter',
    titulo: 'Papel para plotter',
    resumo: 'Papéis Plotag para plotter, branco e pardo, em bobinas de 200 e 250 metros.',
    capa: 'capa-papeis',
    peca: 'papel-pardo-plotag-2m-200m',
  },
];

export const PRODUTOS: Produto[] = [
  // Lâminas
  { id: 'lamina-lectra-q50-ix6', categoria: 'laminas', maquina: 'lectra', modelos: ['Q50', 'IX6'], img: 'laminas-lectra-q50-ix6' },
  { id: 'lamina-lectra-mh8-mh9-mh88', categoria: 'laminas', maquina: 'lectra', modelos: ['MH8', 'MH9', 'MH88'], img: 'laminas-lectra-mh8-mh9-mh88' },
  { id: 'lamina-lectra-q80', categoria: 'laminas', maquina: 'lectra', modelos: ['Q80'], img: 'laminas-lectra-q80' },
  { id: 'lamina-lectra-ix100', categoria: 'laminas', maquina: 'lectra', modelos: ['IX-100'], img: 'laminas-lectra-ix-100' },
  { id: 'lamina-gerber', categoria: 'laminas', maquina: 'gerber', modelos: ['GT7250', 'XLC7000', 'Z7', 'S91'], img: 'laminas-gerber-gt7250-z7-s91' },
  { id: 'lamina-bullmer', categoria: 'laminas', maquina: 'bullmer', modelos: ['8001', '8002', '8003', 'E80'], img: 'laminas-bullmer-8001-8002' },
  { id: 'lamina-yin', categoria: 'laminas', maquina: 'yin', modelos: [], img: 'laminas-yin' },
  { id: 'lamina-audaces', categoria: 'laminas', maquina: 'audaces', modelos: ['Cabeça 7"', 'Cabeça 5"'], img: 'laminas-audaces' },
  { id: 'lamina-kuris', categoria: 'laminas', maquina: 'kuris', modelos: [], img: 'laminas-kuris' },

  // Cerdas
  { id: 'cerdas-lectra', categoria: 'cerdas', maquina: 'lectra', modelos: [], img: 'cerdas-lectra' },
  { id: 'cerdas-lectra-vector', categoria: 'cerdas', maquina: 'lectra', modelos: ['Vector'], img: 'cerdas-lectra-vector' },
  { id: 'cerdas-bullmer', categoria: 'cerdas', maquina: 'bullmer', modelos: [], img: 'cerdas-bullmer' },
  { id: 'cerdas-audaces', categoria: 'cerdas', maquina: 'audaces', modelos: ['Bristle'], img: 'cerdas-audaces-bristle' },
  { id: 'cerdas-kuris', categoria: 'cerdas', maquina: 'kuris', modelos: [], img: 'cerdas-kuris' },
  { id: 'cerdas-yin', categoria: 'cerdas', maquina: 'yin', modelos: [], img: 'cerdas-yin' },

  // Lixas
  { id: 'lixa-lectra-p150-260x19', categoria: 'lixas', maquina: 'lectra', modelos: ['P150'], detalhe: '260 × 19 mm', img: 'lixas-p150-lectra' },
  { id: 'lixa-lectra-p150-295x12', categoria: 'lixas', maquina: 'lectra', modelos: ['P150'], detalhe: '295 × 12 mm', img: 'lixas-p150-ix100' },
  { id: 'lixa-lectra-p80-260x19', categoria: 'lixas', maquina: 'lectra', modelos: ['P80'], detalhe: '260 × 19 mm', img: 'lixas-lectra-p80' },

  // Afiadores
  { id: 'afiador-yin', categoria: 'afiadores', maquina: 'yin', modelos: [], img: 'afiador-yin' },
  { id: 'afiador-lectra-vt', categoria: 'afiadores', maquina: 'lectra', modelos: ['VT 5000', 'VT 7000'], img: 'afiador-lectra-vt-5000-7000' },
  { id: 'afiador-gerber-gt', categoria: 'afiadores', maquina: 'gerber', modelos: ['GT'], img: 'afiador-rebolo-gerber' },
  { id: 'afiador-bullmer', categoria: 'afiadores', maquina: 'bullmer', modelos: [], img: 'afiador-rebolo-bullmer' },

  // Correias
  { id: 'correia-yin-ytb-3x240', categoria: 'correias', maquina: 'yin', modelos: ['YTB 3×240'], img: 'correias-yin-240' },
  { id: 'correia-yin-ytb-3x390', categoria: 'correias', maquina: 'yin', modelos: ['YTB 3×390'], img: 'correias-yin-390' },
  { id: 'correia-yin-ytb-3x355', categoria: 'correias', maquina: 'yin', modelos: ['YTB 3×355'], img: 'correias-yin-355' },
  { id: 'correia-yin-ytb-3x132', categoria: 'correias', maquina: 'yin', modelos: ['YTB 3×132'], img: 'correias-yin-132' },
  { id: 'correia-bullmer-170135160', categoria: 'correias', maquina: 'bullmer', modelos: ['170135160'], img: 'correias-bullmer-gg' },
  { id: 'correia-dentada-bullmer-170135048', categoria: 'correias', maquina: 'bullmer', modelos: ['170135048'], detalhe: 'Dentada', img: 'correias-dentada-bullmer1' },
  { id: 'correia-dentada-bullmer-063429', categoria: 'correias', maquina: 'bullmer', modelos: ['063429'], detalhe: 'Dentada', img: 'correias-dentada-bullmer2' },
  { id: 'correia-dentada-bullmer-012424', categoria: 'correias', maquina: 'bullmer', modelos: ['012424'], detalhe: 'Dentada', img: 'correias-dentada-bullmer3' },
  { id: 'correia-dentada-bullmer-053759', categoria: 'correias', maquina: 'bullmer', modelos: ['053759'], detalhe: 'Dentada', img: 'correias-dentada-bullmer4' },
  { id: 'correia-dentada-kuris-67477', categoria: 'correias', maquina: 'kuris', modelos: ['67477'], detalhe: 'Dentada', img: 'correias-dentada-kuris' },

  // Kits de manutenção
  { id: 'kit-lectra-pesado', categoria: 'kits-de-manutencao', maquina: 'lectra', modelos: ['500h', '1000h', '2000h', '4000h'], detalhe: 'Pesado', img: 'kit-lectra-4000h-pesado' },
  { id: 'kit-lectra-intermediario', categoria: 'kits-de-manutencao', maquina: 'lectra', modelos: ['500h', '1000h', '2000h', '4000h'], detalhe: 'Intermediário', img: 'kit-lectra-4000h-intermediario' },

  // Guias de lâmina
  { id: 'guia-de-lamina-lectra-q50-ix6', categoria: 'guias-de-lamina', maquina: 'lectra', modelos: ['Q50', 'IX6'], img: 'guia-de-lamina-lectra' },
  { id: 'guia-de-lamina-lectra-3-lixas', categoria: 'guias-de-lamina', maquina: 'lectra', modelos: [], detalhe: '3 lixas', img: 'guia-de-3-lixas-lectra' },

  // Guias de ferramenta
  { id: 'guia-de-ferramenta-yin-2-0', categoria: 'guias-de-ferramenta', maquina: 'yin', modelos: ['2.0'], img: 'guia-de-ferramentas-2-0-yin' },
  { id: 'guia-de-ferramenta-yin-2-5', categoria: 'guias-de-ferramenta', maquina: 'yin', modelos: ['2.5'], img: 'guia-de-ferramentas-2-5-yin' },
  { id: 'guia-de-ferramenta-yin-3-furos', categoria: 'guias-de-ferramenta', maquina: 'yin', modelos: [], detalhe: '3 furos', img: 'guia-de-ferramentas-3-furos' },

  // Blocos, yoke, teclado
  { id: 'bloco-deslizante-yin', categoria: 'bloco-deslizante', maquina: 'yin', modelos: ['2.0', '2.5'], img: 'bloco-deslizante-yin' },
  { id: 'bloco-trava-lectra', categoria: 'bloco-trava', maquina: 'lectra', modelos: ['IX6', 'IX9', 'MX9'], img: 'bloco-trava-lectra' },
  { id: 'yoke-gerber-z7', categoria: 'yoke', maquina: 'gerber', modelos: ['Z7'], img: 'yoke-gerber-z7' },
  { id: 'teclado-bolha-lectra-ngc', categoria: 'teclados', maquina: 'lectra', modelos: ['NGC'], img: 'teclado-bolha-lectra' },

  // Plotter
  { id: 'cartucho-alys-ink-703730', categoria: 'cartuchos', maquina: 'lectra', fabricante: 'Alys INK', modelos: ['703730'], detalhe: 'Plotter', img: 'cartuchos-alys-ink' },
  { id: 'papel-branco-plotag-120', categoria: 'papeis', fabricante: 'Plotag', modelos: ['1,20 m × 250 m'], detalhe: 'Branco', img: 'papel-branco-plotag-1-20-250m' },
  { id: 'papel-branco-plotag-100', categoria: 'papeis', fabricante: 'Plotag', modelos: ['1,00 m × 250 m'], detalhe: 'Branco', img: 'papel-branco-plotag-1m-250m' },
  { id: 'papel-pardo-plotag-200', categoria: 'papeis', fabricante: 'Plotag', modelos: ['2,00 m × 200 m'], detalhe: 'Pardo', img: 'papel-pardo-plotag-2m-200m' },
];

// ---------------------------------------------------------------------------
// Consultas
// ---------------------------------------------------------------------------

const DIMENSOES = imagens as Record<string, { w: number; h: number; pw: number; ph: number }>;

export const dimensoes = (img: string) => DIMENSOES[img] ?? { w: 900, h: 900, pw: 720, ph: 720 };

export const categoriaPorSlug = (slug: string) => CATEGORIAS.find((c) => c.slug === slug);
export const marcaPorSlug = (slug: string) => MARCAS.find((m) => m.slug === slug);

export const produtosDaCategoria = (slug: string) => PRODUTOS.filter((p) => p.categoria === slug);
export const produtosDaMarca = (slug: string) => PRODUTOS.filter((p) => p.maquina === slug);

export const marcasDaCategoria = (slug: string) => {
  const usadas = new Set(produtosDaCategoria(slug).map((p) => p.maquina));
  return MARCAS.filter((m) => usadas.has(m.slug));
};

export const categoriasDaMarca = (slug: string) => {
  const usadas = new Set(produtosDaMarca(slug).map((p) => p.categoria));
  return CATEGORIAS.filter((c) => usadas.has(c.slug));
};

/** "Lâmina de corte para Lectra", "Papel para plotter Plotag". */
export function nomeDoProduto(p: Produto) {
  const cat = categoriaPorSlug(p.categoria)!;
  const marca = p.maquina ? marcaPorSlug(p.maquina)!.nome : undefined;
  if (p.fabricante && marca) return `${cat.singular} ${p.fabricante} para ${marca}`;
  if (p.fabricante) return `${cat.singular} ${p.fabricante}`;
  return `${cat.singular} para ${marca}`;
}

/** Linha curta com modelo e detalhe: "Q50 · IX6". */
export function especificacao(p: Produto) {
  return [p.detalhe, ...p.modelos].filter(Boolean).join(' · ');
}

/** Texto usado na lista de orçamento e nas mensagens. */
export function descricaoCompleta(p: Produto) {
  const esp = especificacao(p);
  return esp ? `${nomeDoProduto(p)} (${esp})` : nomeDoProduto(p);
}

export const produtoPorId = (id: string) => PRODUTOS.find((p) => p.id === id);

export const TOTAIS = {
  produtos: PRODUTOS.length,
  categorias: CATEGORIAS.length,
  marcas: MARCAS.length,
};
