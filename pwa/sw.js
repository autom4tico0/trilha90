/* global offline */
// build-offline.mjs embeds only the generic HTML and a versioned list of static assets.
const prefix = 'trilha90-static-'
const cacheName = prefix + offline.revision
const allowed = new Set(offline.files)

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    try {
      await Promise.all(offline.files.map(async path => {
        const response = await fetch(path, { cache: 'reload', redirect: 'error', credentials: 'same-origin' })
        if (!response.ok || response.redirected || /text\/html/i.test(response.headers.get('content-type'))) {
          throw Error('Não foi possível preparar ' + path)
        }
        await cache.put(path, response)
      }))
    } catch (err) {
      await caches.delete(cacheName)
      throw err
    }
  })())
})

// Let the browser wait for open study sessions to finish before updating.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(n => n.startsWith(prefix) && n !== cacheName).map(n => caches.delete(n)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin || url.search) return
  if (req.mode === 'navigate' && url.pathname === '/') {
    // Preserve all server responses, including sign-in, 401 and 403.
    event.respondWith(fetch(req).catch(() => new Response(offline.html, {
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
    })))
  } else if (allowed.has(url.pathname) && req.mode !== 'navigate') {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(url.pathname)) || fetch(req)))
  }
})
