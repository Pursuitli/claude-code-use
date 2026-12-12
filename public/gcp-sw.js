/* Offline support for /gcp. Registered with scope /gcp/; the "download for offline"
   button fills the cache, and this worker answers from it when the network is gone. */
const CACHE = 'gcp-offline-v1';
// v2 2026-12-12: assets keyed by path

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

const isAsset = (u) => u.pathname.startsWith('/_next/static/') || u.pathname.startsWith('/fonts/') || u.pathname.startsWith('/gcp/duckdb/');

async function fromCache(req, opts) {
  const c = await caches.open(CACHE);
  return c.match(req, opts);
}
async function save(req, res) {
  if (res && res.ok && res.type === 'basic') { const c = await caches.open(CACHE); await c.put(req, res.clone()); }
  return res;
}
function withTimeout(p, ms) {
  return new Promise((ok, no) => { const t = setTimeout(() => no(new Error('timeout')), ms); p.then((v) => { clearTimeout(t); ok(v); }, (e) => { clearTimeout(t); no(e); }); });
}

self.addEventListener('fetch', (e) => {
  const req = e.request; const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // The SQL engine probes its wasm with HEAD before loading it.
  if (req.method === 'HEAD' && url.pathname.startsWith('/gcp/duckdb/')) {
    e.respondWith(fetch(req).catch(async () => ((await fromCache(url.pathname)) ? new Response(null, { status: 200 }) : Response.error())));
    return;
  }
  if (req.method !== 'GET') return;

  // Next's in-app navigation payloads are not cached: when one fails, Next falls
  // back to a full page load, which the branch below answers from the cache.
  if (url.searchParams.has('_rsc') || req.headers.get('RSC')) return;

  if (isAsset(url)) {
    // Hashed files never change, and the host appends a deployment tag (?dpl=...) to their
    // URLs, so they are stored and looked up by path alone.
    e.respondWith(fromCache(url.pathname).then((hit) => hit || fetch(req).then((res) => save(url.pathname, res))));
    return;
  }
  if (url.pathname === '/gcp' || url.pathname.startsWith('/gcp/')) {
    e.respondWith(
      withTimeout(fetch(req), 4000).then((res) => save(req, res)).catch(async () =>
        (await fromCache(req, { ignoreSearch: true })) || (await fromCache('/gcp/')) || Response.error()),
    );
  }
});
