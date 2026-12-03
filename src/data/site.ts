// Dados fixos da empresa. Mude aqui e o site inteiro acompanha.
export const SITE = {
  nome: 'Texport Importação',
  url: 'https://www.texportimportacao.com',
  cidade: 'Blumenau',
  uf: 'SC',
  cnpj: '53.121.058/0001-50',
  email: 'texport.vendas@gmail.com',
  telefone: '+55 (47) 98864-3697',
  telefoneLink: '+5547988643697',
  whatsapp: '554788643697',
  instagram: 'https://instagram.com/texport.importacao',
  // ---------- Medição ----------
  // Deixe vazio o que ainda não foi criado: o site simplesmente não carrega aquele serviço.
  // ID da TAG do Google (é ela que o navegador carrega). Ela envia para o fluxo 'texport',
  // cujo ID da métrica é G-LPXW5D82DS. O Google responde 404 para o script com o ID da métrica.
  ga4: 'G-FZMLXWSND1',
  clarity: 'zn3cw7ftyu', // ID do projeto no Microsoft Clarity (ex.: 'zjfl1j4erf')
  metaPixel: '1409983814547155', // ID do Pixel da Meta (só números)
  verificacao: {
    google: '', // só se não usar a verificação por DNS do Search Console
    bing: '8BA73A205EE29EF82E50ABF3F9A89EB1', // conteúdo da meta tag msvalidate.01 do Bing Webmaster
    meta: 'j6k9lrtqtu0vv9k9aauym3erbwsiel', // portfólio 'Texport' (o mesmo do Pixel)
  },
  emailjs: {
    chavePublica: 'tvprxa42kv6DuKqdj',
    servico: 'service_956840h',
    modelo: 'template_5e103md',
  },
} as const;

export const urlAbsoluta = (caminho = '/') => `${SITE.url}${caminho}`;
