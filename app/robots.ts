import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://januscore.pro';

  const publicAgents = [
    '*',
    'Googlebot',
    'OAI-SearchBot',
    'GPTBot',
    'PerplexityBot',
  ];

  const disallowedRoutes = [
    '/api/',
    '/api/*',
    '/admin/',
    '/admin/*',
    '/dashboard/',
    '/dashboard/*',
    '/receipts/',
    '/receipts/*',
    '/upload/',
    '/upload/*',
    '/portal/',
    '/portal/*',
    '/settings/',
    '/settings/*',
    '/tenants/',
    '/tenants/*',
    '/support/',
    '/support/*',
    '/metrics/',
    '/metrics/*',
  ];

  return {
    rules: publicAgents.map((userAgent) => ({
      userAgent,
      allow: ['/', '/signin'],
      disallow: disallowedRoutes,
    })),
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
