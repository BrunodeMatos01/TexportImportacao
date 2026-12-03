// Roda depois do `next build`.
// O Next grava os dados de pré-carregamento das páginas em pastas
// (ex.: produtos/__next.produtos/__PAGE__.txt), mas o navegador pede o nome
// com pontos (produtos/__next.produtos.__PAGE__.txt). Em hospedagem estática
// isso viraria erro 404, então este script cria as cópias com o nome pedido.
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = 'out';
let copias = 0;

function achatar(pasta, prefixo, destino) {
  for (const item of fs.readdirSync(pasta, { withFileTypes: true })) {
    const origem = path.join(pasta, item.name);
    const nome = `${prefixo}.${item.name}`;
    if (item.isDirectory()) achatar(origem, nome, destino);
    else {
      fs.copyFileSync(origem, path.join(destino, nome));
      copias++;
    }
  }
}

function percorrer(pasta) {
  for (const item of fs.readdirSync(pasta, { withFileTypes: true })) {
    if (!item.isDirectory()) continue;
    const caminho = path.join(pasta, item.name);
    if (item.name.startsWith('__next.')) achatar(caminho, item.name, pasta);
    else if (item.name !== '_next') percorrer(caminho);
  }
}

percorrer(RAIZ);
console.log(`pos-build: ${copias} arquivos de pré-carregamento ajustados.`);
