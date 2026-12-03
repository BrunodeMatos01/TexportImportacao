import type { NextConfig } from 'next';

// Site 100% estático: o `npm run build` gera a pasta `out`, que vai para a Hostinger.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
