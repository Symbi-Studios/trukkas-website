import type { MetadataRoute } from 'next'
import { absoluteUrl, routes } from '../lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return routes
    .filter((route) => !('hidden' in route && route.hidden))
    .map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: new Date(),
      changeFrequency: route.path === '/' ? 'weekly' : 'monthly',
      priority: route.path === '/' ? 1 : 0.8,
    }))
}
