// Lets the web app open without internet. web/build.cjs fills in the constants.
// Each version keeps all its files in its own cache and serves only those, so one version's page never
// gets another's files. A new version is fetched while the app is open and takes over once it's closed.
const CACHE = "ritual-web-94f044c7dd89";
const FILES = ["apple-touch-icon.png","assets/decode-zUXsfJe_.js","assets/fraunces-latin-opsz-italic-Cw5OXxUB.woff2","assets/fraunces-latin-opsz-normal-ta8Jnhes.woff2","assets/index-hPzNUmIE.js","assets/jetbrains-mono-latin-wght-normal-COxB-7iQ.woff2","assets/note-Bmt0z7Lj.js","assets/qr-DLQbx8OP.js","assets/routes-BCcWhm4i.js","assets/styles-W0cvEYKz.css","assets/use-fit-window-qj--v17b.js","favicon.ico","icon-192.png","icon-512.png","manifest.webmanifest"];
const PAGE_SHA256 = "09cd50fcfe5a444fbd86517d02c2155bb439ddfdfa4e0d31622f247ff9354c24";
const PAGE = "./";

self.addEventListener("install", (e) => {
  // "reload": not from the browser's own cache, which may still hold the last version's page.
  e.waitUntil(install());
});

async function install() {
  // GitHub's servers keep each file for up to 10 minutes, so just after an update they may still send the
  // last version's page, which wants files that are gone. Then this fails, the version that's there stays,
  // and the browser tries again another time.
  const page = await fetch(new Request(PAGE, { cache: "reload" }));
  const hash = await crypto.subtle.digest("SHA-256", await page.clone().arrayBuffer());
  const hex = [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (!page.ok || hex !== PAGE_SHA256) throw new Error("The page isn't this version's yet");
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" })));
  await cache.put(PAGE, page);
}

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
