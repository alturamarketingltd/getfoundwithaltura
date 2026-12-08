import type { APIRoute } from 'astro';
import { site } from '../content/site';
import { getPosts } from '../lib/blog';

// Add new pages here.
// Trailing slashes match the canonical URLs (Cloudflare redirects /check to /check/).
const pages = ['/', '/check/', '/about/', '/privacy/', '/terms/'];

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const paths = [...pages, ...(posts.length ? ['/blog/', ...posts.map((p) => `/blog/${p.id}/`)] : [])];
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
