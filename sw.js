// Service worker: guarda uma cópia dos arquivos do app para ele abrir sem internet.
// Estratégia "rede primeiro": com internet, sempre busca a versão mais nova
// (assim cada "git push" aparece na hora); sem internet, usa a cópia guardada.

var CACHE = "lista-compras-v2"; // mude o número quando quiser limpar o cache antigo
var ARQUIVOS = [
  "./",
  "index.html",
  "css/style.css",
  "js/app.js",
  "manifest.json",
  "icons/icon.svg",
  "icons/icon-192.png",
];

// Instalação: baixa e guarda os arquivos principais
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // "reload": baixa direto do servidor, ignorando cópias antigas do navegador
      return c.addAll(
        ARQUIVOS.map(function (u) {
          return new Request(u, { cache: "reload" });
        }),
      );
    }),
  );
  self.skipWaiting();
});

// Ativação: apaga caches de versões antigas (se um dia mudarmos o nome do CACHE)
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(
        nomes
          .filter(function (n) {
            return n !== CACHE;
          })
          .map(function (n) {
            return caches.delete(n);
          }),
      );
    }),
  );
  self.clients.claim();
});

// Cada pedido: tenta a rede; se falhar (offline), responde com o cache
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  // Arquivos do próprio app: "no-cache" faz o navegador SEMPRE conferir com o
  // servidor se há versão nova (em vez de usar a cópia de até 10 min do GitHub
  // Pages). Se nada mudou, a resposta é rápida e quase sem dados.
  var mesmoSite = new URL(e.request.url).origin === self.location.origin;
  var pedido = mesmoSite
    ? new Request(e.request.url, { cache: "no-cache", credentials: "same-origin" })
    : e.request; // fontes do Google etc.: pedido original
  e.respondWith(
    fetch(pedido)
      .then(function (resp) {
        var copia = resp.clone();
        caches.open(CACHE).then(function (c) {
          c.put(e.request, copia);
        });
        return resp;
      })
      .catch(function () {
        return caches.match(e.request, { ignoreSearch: true });
      }),
  );
});
