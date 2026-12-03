// Gera as imagens otimizadas do site a partir dos originais em legado/img.
// Rode com: npm run imagens
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ORIGEM = 'legado/img';
const PRODUTOS = path.join(ORIGEM, 'imgProdutos');
const SAIDA_PRODUTOS = 'public/img/produtos';
const SAIDA_PECAS = 'public/img/pecas';
const SAIDA_IMG = 'public/img';

// Nomes de arquivo corrigidos (erros de digitação nos originais).
const RENOMEAR = {
  'esmeril-lecta-vt-5000-7000': 'afiador-lectra-vt-5000-7000',
};

const slug = (nome) =>
  nome
    .replace(/\.\w+$/, '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

for (const d of [SAIDA_PRODUTOS, SAIDA_PECAS, SAIDA_IMG, 'public/video', 'src/data']) {
  fs.mkdirSync(d, { recursive: true });
}

/**
 * Apaga a marca d'água "TEXPORT IMPORTAÇÃO" de uma imagem RGBA.
 * Ela é um bloco dourado, solto da peça, na parte de baixo da foto. O código
 * separa a imagem em "ilhas" de pixels e apaga as ilhas douradas de baixo.
 */
function apagarMarcaDagua(data, W, H) {
  const E = 4; // escala da máscara
  const mw = Math.ceil(W / E);
  const mh = Math.ceil(H / E);
  const base = new Uint8Array(mw * mh);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > 8) base[Math.floor(y / E) * mw + Math.floor(x / E)] = 1;
    }
  }
  // Engorda a máscara para as letras virarem um bloco só.
  const R = 3;
  const mascara = new Uint8Array(mw * mh);
  for (let y = 0; y < mh; y++) {
    for (let x = 0; x < mw; x++) {
      if (!base[y * mw + x]) continue;
      for (let dy = -R; dy <= R; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          const yy = y + dy;
          const xx = x + dx;
          if (yy >= 0 && yy < mh && xx >= 0 && xx < mw) mascara[yy * mw + xx] = 1;
        }
      }
    }
  }
  const rotulo = new Int32Array(mw * mh);
  let n = 0;
  for (let inicio = 0; inicio < mw * mh; inicio++) {
    if (!mascara[inicio] || rotulo[inicio]) continue;
    n++;
    const fila = [inicio];
    rotulo[inicio] = n;
    const celulas = [];
    while (fila.length) {
      const c = fila.pop();
      celulas.push(c);
      const cx = c % mw;
      const cy = (c - cx) / mw;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const xx = cx + dx;
        const yy = cy + dy;
        if (xx < 0 || yy < 0 || xx >= mw || yy >= mh) continue;
        const v = yy * mw + xx;
        if (mascara[v] && !rotulo[v]) {
          rotulo[v] = n;
          fila.push(v);
        }
      }
    }
    // Estatísticas da ilha, medidas nos pixels reais.
    let r = 0, g = 0, b = 0, peso = 0, somaY = 0, minY = mh, maxY = 0;
    for (const c of celulas) {
      const cx = c % mw;
      const cy = (c - cx) / mw;
      minY = Math.min(minY, cy);
      maxY = Math.max(maxY, cy);
      somaY += cy;
      for (let y = cy * E; y < Math.min(H, cy * E + E); y++) {
        for (let x = cx * E; x < Math.min(W, cx * E + E); x++) {
          const i = (y * W + x) * 4;
          const a = data[i + 3];
          if (a > 8) {
            r += data[i] * a;
            g += data[i + 1] * a;
            b += data[i + 2] * a;
            peso += a;
          }
        }
      }
    }
    if (!peso) continue;
    r /= peso; g /= peso; b /= peso;
    const centroY = somaY / celulas.length / mh;
    const altura = (maxY - minY) / mh;
    const dourada = r > g && g > b && r - b > 45;
    if (dourada && centroY > 0.66 && altura < 0.2) {
      for (const c of celulas) {
        const cx = c % mw;
        const cy = (c - cx) / mw;
        for (let y = cy * E; y < Math.min(H, cy * E + E); y++) {
          for (let x = cx * E; x < Math.min(W, cx * E + E); x++) {
            data[(y * W + x) * 4 + 3] = 0;
          }
        }
      }
    }
  }
}

const manifesto = {};

for (const arquivo of fs.readdirSync(PRODUTOS).sort()) {
  const entrada = path.join(PRODUTOS, arquivo);
  let s = slug(arquivo);
  s = RENOMEAR[s] ?? s;

  // 1) Foto de catálogo: mantém a marca d'água, só recorta as bordas vazias.
  const catalogo = sharp(entrada).trim({ threshold: 1 });
  const grande = await catalogo
    .clone()
    .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80, alphaQuality: 90 })
    .toFile(path.join(SAIDA_PRODUTOS, `${s}.webp`));
  await catalogo
    .clone()
    .resize({ width: 480, height: 480, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 76, alphaQuality: 88 })
    .toFile(path.join(SAIDA_PRODUTOS, `${s}-480.webp`));

  // 2) Peça solta para as animações: apaga a marca d'água e recorta justo.
  const { data, info } = await sharp(entrada)
    .resize({ width: 1000, withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  apagarMarcaDagua(data, W, H);
  const peca = await sharp(data, { raw: { width: W, height: H, channels: 4 } })
    .trim({ threshold: 1 })
    .resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78, alphaQuality: 88 })
    .toFile(path.join(SAIDA_PECAS, `${s}.webp`));

  manifesto[s] = { w: grande.width, h: grande.height, pw: peca.width, ph: peca.height };
  console.log('ok', s);
}

fs.writeFileSync('src/data/imagens.json', JSON.stringify(manifesto, null, 2) + '\n');

// Foto da máquina (recorte que deixa de fora o selo do canto).
await sharp(path.join(ORIGEM, 'Maquina-Corte-automatico-2-WEB.png'))
  .extract({ left: 0, top: 0, width: 1840, height: 1840 })
  .resize({ width: 1400 })
  .webp({ quality: 72 })
  .toFile(path.join(SAIDA_IMG, 'maquina-de-corte.webp'));
await sharp(path.join(ORIGEM, 'Maquina-Corte-automatico-2-WEB.png'))
  .extract({ left: 0, top: 0, width: 1840, height: 1840 })
  .resize({ width: 720 })
  .webp({ quality: 70 })
  .toFile(path.join(SAIDA_IMG, 'maquina-de-corte-720.webp'));

// Logos.
await sharp(path.join(ORIGEM, 'Logo-TEXPORT-LETREIRO-SEM-FUNDO.png'))
  .resize({ width: 520 })
  .webp({ quality: 90, alphaQuality: 100 })
  .toFile(path.join(SAIDA_IMG, 'texport-importacao.webp'));

fs.copyFileSync(
  path.join(ORIGEM, 'Video-Maquinas-de-corte-automatico.mp4'),
  'public/video/maquina-de-corte-automatico.mp4',
);

console.log('Imagens geradas.');
