// Gera o ícone do site (favicon) em todos os tamanhos e a imagem de compartilhamento (og.jpg).
// Rode com: node scripts/marca.mjs
import sharp from 'sharp';
import fs from 'node:fs';

// "T" serifado dourado sobre fundo escuro, ocupando o quadro inteiro.
// O desenho cabe dentro de um círculo, porque o Google recorta o ícone em círculo.
const icone = (cantos = 14) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="ouro" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e2c27c"/>
      <stop offset="1" stop-color="#a57a33"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="${cantos}" fill="#0f0e0d"/>
  <path transform="translate(32 32.6) scale(.86) translate(-32 -32.5)" fill="url(#ouro)"
    d="M9 13H55L56.500 27H54.600C53.500 22.500 50 20.500 44 20.500H36.800V44C36.800 47.800 38.200 49.300 43.500 49.800V52H20.500V49.800C25.800 49.300 27.200 47.800 27.200 44V20.500H20C14 20.500 10.500 22.500 9.400 27H7.500Z"/>
</svg>`;

fs.writeFileSync('src/app/icon.svg', icone());

const png = (tamanho, cantos) =>
  sharp(Buffer.from(icone(cantos)), { density: 600 }).resize(tamanho, tamanho).png().toBuffer();

fs.writeFileSync('src/app/apple-icon.png', await png(180, 0));
fs.writeFileSync('public/icon-192.png', await png(192, 14));
fs.writeFileSync('public/icon-512.png', await png(512, 14));

// favicon.ico com 16, 32 e 48 px (PNG embutido).
const tamanhos = [16, 32, 48];
const imagens = await Promise.all(tamanhos.map((t) => png(t, 14)));
const cabecalho = Buffer.alloc(6);
cabecalho.writeUInt16LE(0, 0);
cabecalho.writeUInt16LE(1, 2);
cabecalho.writeUInt16LE(imagens.length, 4);
let deslocamento = 6 + 16 * imagens.length;
const entradas = imagens.map((img, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(tamanhos[i], 0);
  e.writeUInt8(tamanhos[i], 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.length, 8);
  e.writeUInt32LE(deslocamento, 12);
  deslocamento += img.length;
  return e;
});
fs.writeFileSync('src/app/favicon.ico', Buffer.concat([cabecalho, ...entradas, ...imagens]));

// Imagem de compartilhamento (WhatsApp, redes sociais).
const peca = async (nome, largura, giro = 0) =>
  sharp(`public/img/pecas/${nome}.webp`)
    .resize({ width: largura })
    .rotate(giro, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();

const texto = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#f2f0ea"/>
  <path d="M70 0V630M1130 0V630M0 548H1200" stroke="#131210" stroke-opacity=".14"/>
  <text x="70" y="286" font-family="Segoe UI, Arial, sans-serif" font-weight="300" font-size="74" letter-spacing="-2.500" fill="#131210">Peças para as máquinas</text>
  <text x="70" y="372" font-family="Segoe UI, Arial, sans-serif" font-weight="300" font-size="74" letter-spacing="-2.500" fill="#8a6526">da sua indústria</text>
  <text x="70" y="592" font-family="Consolas, monospace" font-size="19" letter-spacing="3" fill="#5d5951">IMPORTADORA  /  PEÇAS SOB ENCOMENDA  /  TODO O BRASIL</text>
</svg>`);

await sharp(texto)
  .composite([
    { input: await sharp('public/img/texport-importacao.webp').resize({ width: 300 }).toBuffer(), left: 70, top: 70 },
    { input: await peca('cerdas-lectra-vector', 330), left: 800, top: 250 },
    { input: await peca('laminas-lectra-q80', 150, 12), left: 990, top: 40 },
    { input: await peca('correias-yin-355', 170), left: 780, top: 60 },
  ])
  .jpeg({ quality: 86 })
  .toFile('public/og.jpg');

console.log('Ícones e og.jpg gerados.');
