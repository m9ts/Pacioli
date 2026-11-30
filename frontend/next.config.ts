import type { NextConfig } from 'next';

// O rewrite é resolvido no build. Em produção usamos a API publicada no Render por
// padrão; API_URL permite apontar para outra API (útil em testes).
const API_URL =
  process.env.API_URL ??
  (process.env.NODE_ENV === 'production'
    ? 'https://pacioli-api-bs5n.onrender.com'
    : 'http://localhost:4000');

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${API_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
