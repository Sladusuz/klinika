// Statik fayllarni Workers Assets o'rniga KV'dan beradigan o'ram (zaxira deploy: wrangler.kv.toml).
// Asosiy deploy (wrangler.toml, GitHub Actions) bunga tegmaydi.
import worker from '../src/index.mjs';
const FIRST = [/^\/api\//, /^\/google6376e58e4d0e9ebb\.html$/, /^\/assets\/video\//];
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'application/javascript; charset=utf-8', mjs: 'application/javascript; charset=utf-8', json: 'application/json', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webmanifest: 'application/manifest+json', txt: 'text/plain; charset=utf-8', xml: 'application/xml; charset=utf-8' };
const SEC = { 'Strict-Transport-Security': 'max-age=31536000', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()' };

async function fromKV(env, pathname, status) {
  let p = decodeURIComponent(pathname);
  const keys = p.endsWith('/') ? [p + 'index.html'] : [p, p + '.html'];
  for (const k of keys) {
    const body = await env.SITE.get(k, 'arrayBuffer');
    if (body == null) continue;
    const ext = k.split('.').pop().toLowerCase(), html = ext === 'html';
    const h = new Headers({ ...SEC, 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': html ? 'public, max-age=0, must-revalidate' : 'public, max-age=604800' });
    if (html) h.set('Content-Security-Policy', "frame-ancestors 'self'");
    return new Response(body, { status: status || 200, headers: h });
  }
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p) && await env.SITE.get(p + '/index.html', 'arrayBuffer') != null) return new Response(null, { status: 308, headers: { Location: p + '/' } });
  return null;
}
const shim = env => ({ fetch: async req => (await fromKV(env, new URL(req.url).pathname)) || new Response('Not found', { status: 404 }) });
const withAssets = env => Object.assign(Object.create(env), { ASSETS: shim(env) });

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), e = withAssets(env);
    if (!FIRST.some(r => r.test(url.pathname)) && (req.method === 'GET' || req.method === 'HEAD')) {
      const r = await fromKV(e, url.pathname);
      if (r) return r;
      return (await fromKV(e, '/404.html', 404)) || new Response('Not found', { status: 404 });
    }
    return worker.fetch(req, e, ctx);
  },
  scheduled: (event, env, ctx) => worker.scheduled(event, withAssets(env), ctx)
};
