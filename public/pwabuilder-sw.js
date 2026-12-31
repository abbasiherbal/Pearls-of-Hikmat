/* eslint-disable no-restricted-globals */
/**
 * PWABuilder-compatible Service Worker for Khazain al-Mufradat & Murakkabat.
 *
 * At production build time (`npm run build`), vite.config.ts injects a content
 * hash and the full list of built assets (including /assets/*, local images,
 * /index.html, and /offline.html) into dist/pwabuilder-sw.js.
 *
 * Offline honesty note:
 * - Bundled encyclopedia data inside the precached app JS bundle, static icons,
 *   local specimen images, and /offline.html are cached locally after install.
 * - Live Firebase Firestore reads/writes, Google Sign-In/OAuth, and uncached
 *   external requests ALWAYS bypass the Service Worker cache (network-only).
 */

const CACHE_VERSION = '__BUILD_CACHE_VERSION__';
const APP_CACHE = `khazain-v2-app-${CACHE_VERSION}`;
const RUNTIME_CACHE = `khazain-v2-runtime-${CACHE_VERSION}`;
const FONT_CACHE = 'khazain-fonts-v1';

// Explicit PWABuilder offline fallback path (always precached during install)
const offlineFallbackPage = '/offline.html';

// Default fallback list used during dev server preview; production builds
// automatically inject every hashed JS/CSS bundle and local image asset here.
const DEFAULT_PRECACHE_URLS = [
  '/',
  '/index.html',
  offlineFallbackPage,
  '/manifest.webmanifest',
  '/icon.svg',
  '/apple-touch-icon.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
];

const INJECTED_PRECACHE_URLS = /*__PRECACHE_URLS__*/[];
const PRECACHE_URLS = Array.from(
  new Set(
    Array.isArray(INJECTED_PRECACHE_URLS) && INJECTED_PRECACHE_URLS.length > 0
      ? INJECTED_PRECACHE_URLS
      : DEFAULT_PRECACHE_URLS
  )
);

const NETWORK_ONLY_HOSTS = [
  'firestore.googleapis.com',
  'firebase.googleapis.com',
  'firebaseinstallations.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'accounts.google.com',
  'oauth2.googleapis.com',
  'apis.google.com',
  'www.googleapis.com',
];

function isHeavyAsset(url) {
  return (url.includes('/assets/') && !/\.css$/i.test(url)) || /\.(jpg|jpeg|webp)$/i.test(url);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(APP_CACHE)
      .then(async (cache) => {
        // Always ensure offline fallback page is cached first
        await cache.add(new Request(offlineFallbackPage, { cache: 'reload' }));

        // Precache lightweight shell, CSS & icons so installation completes immediately
        const coreUrls = PRECACHE_URLS.filter((url) => url !== offlineFallbackPage && !isHeavyAsset(url));
        await Promise.all(
          coreUrls.map(async (url) => {
            try {
              const res = await fetch(new Request(url, { cache: 'reload' }));
              if (res && res.ok) {
                await cache.put(url, res);
              }
            } catch {
              // Skip unreachable URL during dev
            }
          })
        );
      })
      .then(() => {
        // Warm heavy bundles & images in the background so install never times out
        const heavyUrls = PRECACHE_URLS.filter(isHeavyAsset);
        if (heavyUrls.length > 0) {
          caches.open(APP_CACHE).then((cache) => {
            heavyUrls.forEach((url) => {
              cache.match(url).then((existing) => {
                if (existing) return undefined;
                return fetch(new Request(url, { cache: 'default' }))
                  .then((res) => {
                    if (res && res.ok) return cache.put(url, res);
                    return undefined;
                  })
                  .catch(() => undefined);
              }).catch(() => undefined);
            });
          }).catch(() => undefined);
        }
        return self.skipWaiting();
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== APP_CACHE && key !== RUNTIME_CACHE && key !== FONT_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => {
        if (self.registration && self.registration.navigationPreload) {
          return self.registration.navigationPreload.enable().catch(() => undefined);
        }
        return undefined;
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isNetworkOnlyRequest(url) {
  if (NETWORK_ONLY_HOSTS.includes(url.hostname)) return true;
  if (url.pathname.startsWith('/__/auth/')) return true;
  if (url.pathname.startsWith('/api/')) return true;
  // Never cache Vite dev-server module endpoints so live edits always show immediately
  if (
    url.pathname.startsWith('/src/') && !/\.(jpg|jpeg|png|webp|svg|ico)$/i.test(url.pathname)
  ) {
    return true;
  }
  if (
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/@id/') ||
    url.pathname.startsWith('/@react-refresh') ||
    url.pathname.startsWith('/node_modules/')
  ) {
    return true;
  }
  return false;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Never intercept or cache Firebase Firestore / Google Sign-In / API calls
  if (isNetworkOnlyRequest(url)) return;

  // Navigation requests (HTML pages): network first, then cached app shell (/index.html),
  // then explicit PWABuilder offline fallback (/offline.html)
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const preloadResp = await event.preloadResponse;
          if (preloadResp) {
            const cache = await caches.open(RUNTIME_CACHE);
            cache.put(request, preloadResp.clone()).catch(() => undefined);
            return preloadResp;
          }

          const networkResp = await fetch(request);
          if (
            networkResp &&
            networkResp.ok &&
            url.origin === self.location.origin &&
            url.pathname !== offlineFallbackPage
          ) {
            const cache = await caches.open(RUNTIME_CACHE);
            cache.put('/index.html', networkResp.clone()).catch(() => undefined);
          }
          return networkResp;
        } catch {
          // If the user explicitly requested offline.html, serve it
          if (url.pathname === offlineFallbackPage) {
            const cachedOffline = await caches.match(offlineFallbackPage);
            if (cachedOffline) return cachedOffline;
          }

          // Serve cached SPA shell for offline browsing of bundled data
          const cachedShell =
            (await caches.match(request)) ||
            (await caches.match('/index.html')) ||
            (await caches.match('/'));
          if (cachedShell) return cachedShell;

          // Final PWABuilder offline fallback
          const fallback = await caches.match(offlineFallbackPage);
          if (fallback) return fallback;

          return new Response('Offline — please reconnect to load this page.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          });
        }
      })()
    );
    return;
  }

  // Google Fonts: CacheFirst for fast repeat offline Urdu typography
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const res = await fetch(request);
          if (res && (res.ok || res.type === 'opaque')) {
            cache.put(request, res.clone()).catch(() => undefined);
          }
          return res;
        } catch {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Same-origin static assets (JS, CSS, images, icons, manifest): CacheFirst with runtime update
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(request).then(async (cached) => {
        if (cached) return cached;
        try {
          const networkResp = await fetch(request);
          if (networkResp && networkResp.ok) {
            const cache = await caches.open(RUNTIME_CACHE);
            cache.put(request, networkResp.clone()).catch(() => undefined);
          }
          return networkResp;
        } catch {
          return Response.error();
        }
      })
    );
  }
});
