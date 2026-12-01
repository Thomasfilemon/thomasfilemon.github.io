import type { APIRoute } from 'astro';
export const GET: APIRoute = ({site}) => {
  const release=process.env.PORTFOLIO_RELEASE==='1';
  const body=release?'User-agent: *\nAllow: /\nSitemap: '+new URL('/sitemap-index.xml',site).href+'\n':'User-agent: *\nDisallow: /\n';
  return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
