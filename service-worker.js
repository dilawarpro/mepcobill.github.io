const CACHE_NAME = "mepco-bill-check-shell-v28";
const APP_SHELL = [
  "/",
  "/index.html",
  "/about-us/",
  "/contact-us/",
  "/disclaimer/",
  "/editorial-policy/",
  "/mepco-bill-calculator/",
  "/mepco-bill-faqs/",
  "/mepco-duplicate-bill/",
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/styles.css",
  "/pages.css",
  "/script.js",
  "/manifest.webmanifest",
  "/robots.txt",
  "/sitemap.xml",
  "/icons/mepco-bill-192.png",
  "/icons/mepco-bill-512.png",
  "/favicon.jpg"
];
const APP_DOCUMENT_PATHS = new Set([
  "/",
  "/index.html",
  "/about-us/",
  "/contact-us/",
  "/disclaimer/",
  "/editorial-policy/",
  "/mepco-bill-calculator/",
  "/mepco-bill-faqs/",
  "/mepco-duplicate-bill/",
  "/privacy-policy/",
  "/terms-and-conditions/"
]);
const REMOTE_SHELL_ASSETS = [
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL).then(() => Promise.all(
        REMOTE_SHELL_ASSETS.map((assetUrl) => fetch(assetUrl, { mode: "no-cors" })
          .then((response) => cache.put(assetUrl, response))
          .catch((error) => {
            console.error(`Could not cache the offline app dependency: ${assetUrl}`, error);
          }))
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);

  if (request.method !== "GET") {
    return;
  }

  if (REMOTE_SHELL_ASSETS.includes(request.url)) {
    event.respondWith(
      caches.match(request).then((cachedResource) => cachedResource || fetch(request))
    );
    return;
  }

  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    if (APP_DOCUMENT_PATHS.has(requestUrl.pathname)) {
      const fallbackPath = requestUrl.pathname === "/" ? "/index.html" : requestUrl.pathname;
      event.respondWith(
        fetch(request).catch(() => caches.match(fallbackPath).then((cachedPage) => {
          if (!cachedPage) {
            throw new Error("The MEPCO Bill Check app shell is not available offline.");
          }
          return cachedPage;
        }))
      );
    }
    return;
  }

  event.respondWith(
    caches.match(request).then((cachedResource) => cachedResource || fetch(request))
  );
});
