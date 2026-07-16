import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // disallow: '/admin/', // Descomentarás esto cuando hagamos el Backoffice
    },
    sitemap: 'https://tudominio.com/sitemap.xml',
  }
}