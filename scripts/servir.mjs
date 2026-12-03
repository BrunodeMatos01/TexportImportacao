// Servidor estático mínimo para conferir a pasta `out` antes de publicar.
// Uso: node scripts/servir.mjs out 3001
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const raiz = path.resolve(process.argv[2] ?? 'out');
const porta = Number(process.argv[3] ?? 3001);
const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

http
  .createServer((req, res) => {
    let caminho = decodeURIComponent((req.url ?? '/').split('?')[0]);
    if (caminho.endsWith('/')) caminho += 'index.html';
    let arquivo = path.join(raiz, caminho);
    if (!arquivo.startsWith(raiz)) {
      res.writeHead(403).end();
      return;
    }
    if (!fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
      arquivo = path.join(raiz, '404.html');
      res.statusCode = 404;
    }
    res.setHeader('Content-Type', TIPOS[path.extname(arquivo).toLowerCase()] ?? 'application/octet-stream');
    fs.createReadStream(arquivo).pipe(res);
  })
  .listen(porta, () => console.log(`Servindo ${raiz} em http://localhost:${porta}`));
