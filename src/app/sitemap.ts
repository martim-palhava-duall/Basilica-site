import type { MetadataRoute } from 'next'
import { BASE, PAGINAS } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGINAS.map((p) => ({
    url: `${BASE}${p === '/' ? '' : p}`,
    changeFrequency: 'monthly',
    priority: p === '/' ? 1 : 0.7,
  }))
}
