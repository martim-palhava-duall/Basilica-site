import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n.ts')

const nextConfig: NextConfig = {
  images: {
    // WebP: descodifica bem mais depressa que o AVIF, que num ecrã retina (2x) com
    // fotos de 1376 a 2880 de largura pesava no CPU ao entrar numa página.
    formats: ['image/webp'],
    // Teto de 2400px de largura: nítido em retina sem gerar imagens de 3840. 828 e 1080
    // servem os telemóveis (2x e 3x): sem eles saltavam para 960 e 1280, mais pesadas.
    deviceSizes: [640, 828, 960, 1080, 1280, 1600, 1920, 2400],
    imageSizes: [16, 32, 64, 128, 256, 384, 512, 710],
    qualities: [75, 80],
  },
  // Cabeçalhos de segurança básicos em todas as respostas (o relatório de produção dava-os em falta)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default withNextIntl(nextConfig)
