/** Base dos endereços absolutos (imagem de partilha, sitemap): o domínio de produção na Vercel, ou o local */
export const BASE = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

/** Páginas públicas do site, para o sitemap (sem as provisórias nem as notícias de exemplo) */
export const PAGINAS = [
  '/',
  '/sobre-a-basilica',
  '/basilica-e-convento',
  '/celebracoes',
  '/vida-paroquia',
  '/obra-social',
  '/donativos',
  '/contactos',
  '/blog',
  '/politica-de-privacidade',
  '/politica-de-cookies',
  '/termos-e-condicoes',
]
