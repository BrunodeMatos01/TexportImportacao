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
  ga4: 'G-FZMLXWSND1',
  emailjs: {
    chavePublica: 'tvprxa42kv6DuKqdj',
    servico: 'service_956840h',
    modelo: 'template_5e103md',
  },
} as const;

export const urlAbsoluta = (caminho = '/') => `${SITE.url}${caminho}`;
