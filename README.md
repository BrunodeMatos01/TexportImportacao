# Texport Importação

Site da Texport Importação (peças para máquinas de corte automático), feito em Next.js e exportado como site estático para a Hostinger.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site em `http://localhost:3000` para desenvolver |
| `npm run build` | Gera o site pronto para publicar na pasta `out` |
| `npm run imagens` | Otimiza as fotos de `legado/img` e recorta as peças |
| `node scripts/marca.mjs` | Gera o ícone do site e a imagem de compartilhamento |
| `node scripts/servir.mjs out 3001` | Confere a pasta `out` em `http://localhost:3001` |

## Onde mexer

- **Peças, categorias e marcas:** `src/data/catalogo.ts`
- **Telefone, e-mail, WhatsApp, Analytics, EmailJS:** `src/data/site.ts`
- **Página inicial:** `src/app/page.tsx` e `src/components/home/`
- **Regras do servidor (redirecionamentos, segurança, cache):** `public/.htaccess`

## Adicionar uma peça

1. Coloque a foto (PNG ou WebP, fundo transparente) em `legado/img/imgProdutos`.
2. Rode `npm run imagens`.
3. Acrescente a peça em `PRODUTOS`, em `src/data/catalogo.ts`, usando no campo `img` o nome do arquivo gerado em `public/img/produtos` (sem `.webp`).

## Publicar

1. `npm run build`
2. Compacte o conteúdo de `out` com o `tar.exe` do Windows, de dentro da pasta `out`:
   `C:\Windows\System32\tar.exe -a -c -f ..\site.zip * .htaccess`
3. Na Hostinger, extraia em `public_html`, substituindo os arquivos.
4. Limpe o cache da CDN no painel.
5. Confira no ar: página inicial, `/sitemap.xml`, uma categoria e o formulário.

A pasta `legado/` guarda o site antigo e as fotos originais, e não vai para o servidor.
