// Lets the web app open without internet. web/build.cjs fills in the two constants.
// Each version keeps all its files in its own cache and serves only those, so one version's page never
// gets another's files. A new version is fetched while the app is open and takes over once it's closed.
const CACHE = "ritual-web-889d8d0ca350";
const FILES = ["apple-touch-icon.png","assets/decode-zUXsfJe_.js","assets/fraunces-latin-opsz-italic-Cw5OXxUB.woff2","assets/fraunces-latin-opsz-normal-ta8Jnhes.woff2","assets/index-CA708Lwt.js","assets/jetbrains-mono-latin-wght-normal-COxB-7iQ.woff2","assets/note-CUNwptL9.js","assets/qr-DLQbx8OP.js","assets/routes-Dv5w2NTm.js","assets/styles-D1SmkG-X.css","assets/use-fit-window-CCrnmV8J.js","favicon.ico","icon-192.png","icon-512.png","manifest.webmanifest"];
const PAGE = "./";

self.addEventListener("install", (e) => {
  // "reload": not from the browser's own cache, which may still hold the last version's page.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([PAGE, ...FILES].map((f) => new Request(f, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("ritual-web-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const wanted = e.request.mode === "navigate" ? PAGE : e.request; // every address is the same page
  e.respondWith(caches.open(CACHE).then((c) => c.match(wanted)).then((hit) => hit || fetch(e.request)));
});
