(function () {
  "use strict";
  var ICON = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
    trash:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 002 2h6a2 2 0 002-2l1-12M9 7V4h6v3"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
    sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>',
    share:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11.5a8 8 0 01-11.8 7L4 20l1.5-4.1A8 8 0 1120 11.5z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4 18-7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5z"/><path d="M8 10h8M8 13h5"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1.8 1.8 0 001.8 1.4h8.4a1.8 1.8 0 001.8-1.4L21.5 7H6"/></svg>',
  };
  var COMMON = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Açúcar",
    "Café",
    "Sal",
    "Óleo",
    "Azeite",
    "Farinha de trigo",
    "Molho de tomate",
    "Leite",
    "Manteiga",
    "Queijo",
    "Presunto",
    "Iogurte",
    "Requeijão",
    "Ovos",
    "Pão de forma",
    "Biscoito",
    "Carne",
    "Frango",
    "Linguiça",
    "Batata",
    "Cebola",
    "Alho",
    "Tomate",
    "Alface",
    "Cenoura",
    "Banana",
    "Maçã",
    "Laranja",
    "Limão",
    "Detergente",
    "Sabão em pó",
    "Amaciante",
    "Água sanitária",
    "Desinfetante",
    "Esponja",
    "Papel higiênico",
    "Papel toalha",
    "Saco de lixo",
    "Sabonete",
    "Shampoo",
    "Condicionador",
    "Pasta de dente",
    "Desodorante",
  ];
  // Conjuntos de itens pré-definidos, escolhidos ao criar uma lista nova.
  // Para criar/editar uma categoria, basta mexer aqui.
  var CATEGORIES = [
    { k: "frutas", label: "Frutas", emoji: "🍎", items: ["Banana", "Maçã", "Laranja", "Limão", "Mamão", "Uva", "Abacaxi", "Melancia", "Morango", "Pera"] },
    { k: "verduras", label: "Verduras e legumes", emoji: "🥬", items: ["Alface", "Tomate", "Cebola", "Alho", "Batata", "Cenoura", "Abobrinha", "Brócolis", "Pimentão", "Pepino", "Couve"] },
    { k: "laticinios", label: "Laticínios", emoji: "🧀", items: ["Leite", "Queijo", "Iogurte", "Manteiga", "Requeijão", "Creme de leite", "Leite condensado"] },
    { k: "carnes", label: "Carnes e ovos", emoji: "🥩", items: ["Carne moída", "Frango", "Bife", "Linguiça", "Peixe", "Ovos", "Presunto"] },
    { k: "padaria", label: "Padaria", emoji: "🍞", items: ["Pão francês", "Pão de forma", "Bolo", "Biscoito", "Torrada"] },
    { k: "mercearia", label: "Mercearia", emoji: "🍚", items: ["Arroz", "Feijão", "Macarrão", "Açúcar", "Café", "Sal", "Óleo", "Azeite", "Farinha de trigo", "Molho de tomate", "Achocolatado"] },
    { k: "bebidas", label: "Bebidas", emoji: "🥤", items: ["Água", "Suco", "Refrigerante", "Cerveja", "Chá"] },
    { k: "limpeza", label: "Limpeza", emoji: "🧽", items: ["Detergente", "Sabão em pó", "Amaciante", "Água sanitária", "Desinfetante", "Esponja", "Saco de lixo", "Papel toalha"] },
    { k: "higiene", label: "Higiene", emoji: "🧴", items: ["Papel higiênico", "Sabonete", "Shampoo", "Condicionador", "Pasta de dente", "Escova de dente", "Desodorante", "Fio dental"] },
  ];

  var S = {
    templates: {},
    lists: {},
    view: "home",
    tab: "lists",
    openId: null,
    filter: "all",
    editItems: false,
    loaded: false,
    mode: "starting",
    readOnly: false,
    note: "",
  };
  var db = null;
  var LS_KEY = "lista-compras-v1";
  var $app = document.getElementById("app");
  var $modal = document.getElementById("modal");

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  }
  function str(v, max) {
    if (typeof v === "number") v = String(v);
    return typeof v === "string" ? v.slice(0, max || 200) : "";
  }
  function num(v) {
    return typeof v === "number" && isFinite(v) ? v : 0;
  }
  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");
  }
  function qnum(s) {
    s = String(s || "")
      .trim()
      .replace(",", ".");
    if (!s) return null;
    var n = parseFloat(s);
    return isNaN(n) ? null : n;
  }
  function isPick(it) {
    var g = String(it.get || "").trim();
    // Item adicionado à mão na lista ("extra"): se você o adicionou, é porque
    // quer comprar, então conta como "a pegar" mesmo sem quantidade.
    // Só deixa de contar se "Pegar" for preenchido com 0.
    if (it.extra && g === "") return true;
    return g !== "" && qnum(it.get) !== 0;
  }
  function fmtDate(ts) {
    if (!ts) return "";
    try {
      return new Date(ts).toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
      });
    } catch (e) {
      return "";
    }
  }
  function today() {
    try {
      return new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
      });
    } catch (e) {
      return "";
    }
  }
  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }
  function cleanList(d) {
    d = d || {};
    return {
      name: str(d.name, 120) || "Lista",
      templateId: str(d.templateId, 80),
      createdAt: num(d.createdAt),
      updatedAt: num(d.updatedAt),
      items: Array.isArray(d.items)
        ? d.items
            .filter(function (o) {
              return o && typeof o === "object";
            })
            .slice(0, 1000)
            .map(function (o) {
              var item = {
                id: str(o.id, 40) || uid(),
                name: str(o.name),
                have: str(o.have, 20),
                get: str(o.get, 20),
                done: !!o.done,
              };
              // Preserva a marcação de item adicionado à mão (ver isPick)
              if (o.extra) item.extra = true;
              return item;
            })
        : [],
    };
  }
  function cleanTpl(d) {
    d = d || {};
    return {
      name: str(d.name, 120) || "Modelo",
      createdAt: num(d.createdAt),
      updatedAt: num(d.updatedAt),
      items: Array.isArray(d.items)
        ? d.items
            .filter(function (o) {
              return o && typeof o === "object";
            })
            .slice(0, 1000)
            .map(function (o) {
              return { id: str(o.id, 40) || uid(), name: str(o.name) };
            })
        : [],
    };
  }
  function listStats(l) {
    var total = l.items.length,
      pick = 0,
      done = 0,
      donePick = 0;
    l.items.forEach(function (it) {
      var p = isPick(it);
      if (p) pick++;
      if (it.done) {
        done++;
        if (p) donePick++;
      }
    });
    var base = pick > 0 ? pick : total,
      got = pick > 0 ? donePick : done;
    return {
      total: total,
      pick: pick,
      done: done,
      base: base,
      got: got,
      pct: base ? Math.round((got / base) * 100) : 0,
    };
  }
  function isComplete(l) {
    var st = listStats(l);
    return st.base > 0 && st.got === st.base;
  }
  // Aviso rápido no rodapé. Opcional: um botão de ação (ex.: "Desfazer").
  function toast(msg, actionLabel, onAction) {
    [].forEach.call(document.querySelectorAll(".toast"), function (x) {
      x.remove();
    });
    var t = document.createElement("div");
    t.className = "toast";
    var span = document.createElement("span");
    span.textContent = msg;
    t.appendChild(span);
    if (actionLabel) {
      var b = document.createElement("button");
      b.textContent = actionLabel;
      b.onclick = function () {
        t.remove();
        onAction();
      };
      t.appendChild(b);
    }
    document.body.appendChild(t);
    setTimeout(
      function () {
        t.remove();
      },
      actionLabel ? 4500 : 2200,
    );
  }

  /* ---------- storage ---------- */
  function lsLoad() {
    try {
      var r = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (r) {
        Object.keys(r.templates || {}).forEach(function (k) {
          S.templates[k] = cleanTpl(r.templates[k]);
        });
        Object.keys(r.lists || {}).forEach(function (k) {
          S.lists[k] = cleanList(r.lists[k]);
        });
      }
    } catch (e) {}
  }
  function lsSave() {
    try {
      localStorage.setItem(
        LS_KEY,
        JSON.stringify({ templates: S.templates, lists: S.lists }),
      );
    } catch (e) {}
  }

  var timers = {},
    inflight = {},
    dirty = {},
    deleted = {};
  function busy(key) {
    return !!(dirty[key] || inflight[key] || timers[key]);
  }
  function markDirty(kind, id) {
    var d = S[kind][id];
    if (!d) return;
    d.updatedAt = Date.now();
    if (S.mode !== "db") {
      lsSave();
      return;
    }
    var key = kind + "/" + id;
    dirty[key] = true;
    clearTimeout(timers[key]);
    timers[key] = setTimeout(function () {
      timers[key] = null;
      flush(kind, id, 0);
    }, 450);
    syncStatus();
  }
  function flush(kind, id, attempt) {
    var key = kind + "/" + id;
    if (inflight[key] || !dirty[key]) {
      syncStatus();
      return;
    }
    var d = S[kind][id];
    dirty[key] = false;
    if (!d) {
      syncStatus();
      return;
    }
    inflight[key] = true;
    syncStatus();
    db.collection(kind)
      .doc(id)
      .set(clone(d))
      .then(
        function () {
          inflight[key] = false;
          if (dirty[key]) flush(kind, id, 0);
          else syncStatus();
        },
        function (e) {
          inflight[key] = false;
          var code = e && e.code;
          if (code === "unavailable" && attempt < 1) {
            dirty[key] = true;
            setTimeout(
              function () {
                flush(kind, id, attempt + 1);
              },
              700 + Math.random() * 800,
            );
            return;
          }
          if (code === "invalid_argument" || code === "not_granted") {
            S.readOnly = true;
            S.note =
              "Você pode ver estas listas, mas não tem permissão para editá-las.";
          } else if (code === "quota_exceeded") {
            S.note =
              "O espaço de armazenamento está cheio. Exclua listas antigas para continuar salvando.";
            dirty[key] = true;
          } else {
            S.note =
              "Não consegui salvar a última alteração. Verifique a conexão e tente de novo.";
            dirty[key] = true;
          }
          render();
        },
      );
  }
  function removeDoc(kind, id) {
    var key = kind + "/" + id;
    clearTimeout(timers[key]);
    timers[key] = null;
    dirty[key] = false;
    delete S[kind][id];
    if (S.mode !== "db") {
      lsSave();
      return;
    }
    deleted[key] = true;
    db.collection(kind)
      .doc(id)
      .delete()
      .catch(function (e) {
        if (e && e.code === "invalid_argument") {
          S.readOnly = true;
          S.note = "Você não tem permissão para editar estas listas.";
          render();
        }
      });
  }
  function syncStatus() {
    var el = document.getElementById("sync");
    if (!el) return;
    var pending =
      Object.keys(dirty).some(function (k) {
        return dirty[k];
      }) ||
      Object.keys(inflight).some(function (k) {
        return inflight[k];
      });
    el.textContent =
      S.mode === "db"
        ? S.readOnly
          ? "Somente leitura"
          : pending
            ? "Salvando…"
            : "Salvo"
        : S.mode === "local"
          ? "Neste aparelho"
          : "";
  }

  /* ---------- init ---------- */
  function useLocal(note) {
    S.mode = "local";
    lsLoad();
    S.loaded = true;
    if (note) S.note = note;
    render();
  }
  function init() {
    render();
    if (!window.claude || typeof window.claude.use !== "function") {
      useLocal("");
      return;
    }
    window.claude.use("db").then(
      function (d) {
        if (!d) {
          useLocal(
            "Entre na sua conta para sincronizar entre aparelhos. Por enquanto, as listas ficam salvas só neste navegador.",
          );
          return;
        }
        db = d;
        S.mode = "db";
        subscribe();
      },
      function () {
        useLocal("");
      },
    );
  }
  function subscribe() {
    var got = { templates: false, lists: false };
    var loadTimer = setTimeout(function () {
      if (!S.loaded) {
        S.loaded = true;
        S.note =
          "Ainda não consegui carregar suas listas. Verifique a conexão.";
        scheduleRender();
      }
    }, 10000);
    ["templates", "lists"].forEach(function (kind) {
      db.collection(kind).onSnapshot(
        function (snap) {
          applySnap(kind, snap);
          if (!snap.metadata.fromCache) got[kind] = true;
          if (got.templates && got.lists && !S.loaded) {
            S.loaded = true;
            clearTimeout(loadTimer);
          }
          if (got.templates && got.lists && /carregar/.test(S.note))
            S.note = "";
          scheduleRender();
        },
        function (e) {
          clearTimeout(loadTimer);
          S.loaded = true;
          S.note =
            (e && e.code) === "revoked"
              ? "O acesso a estas listas não está disponível agora."
              : "A sincronização parou. Recarregue a página para tentar de novo.";
          scheduleRender();
        },
      );
    });
  }
  function applySnap(kind, snap) {
    var seen = {};
    snap.docs.forEach(function (doc) {
      if (!doc.exists) return;
      var key = kind + "/" + doc.id;
      seen[doc.id] = true;
      if (busy(key) || deleted[key]) return;
      S[kind][doc.id] =
        kind === "lists" ? cleanList(doc.data()) : cleanTpl(doc.data());
    });
    if (!snap.metadata.fromCache) {
      Object.keys(S[kind]).forEach(function (id) {
        if (!seen[id] && !busy(kind + "/" + id)) delete S[kind][id];
      });
    }
  }

  /* ---------- rendering ---------- */
  var pendingRender = false;
  function editing() {
    var a = document.activeElement;
    return (
      a &&
      $app.contains(a) &&
      (a.tagName === "INPUT" || a.tagName === "TEXTAREA")
    );
  }
  function scheduleRender() {
    if (editing() || $modal.firstChild) {
      pendingRender = true;
      return;
    }
    render();
  }
  document.addEventListener("focusout", function () {
    setTimeout(function () {
      if (pendingRender && !editing() && !$modal.firstChild) {
        pendingRender = false;
        render();
      }
    }, 0);
  });

  /* ---------- tema claro/escuro ---------- */
  /* ---------- ordem dos itens da lista ---------- */
  // "recent": ordem de cadastro, mais recente primeiro (itens novos já entram
  // no topo do array, então é a ordem guardada); "az": alfabética.
  var SORT_KEY = "lista-compras-ordem";
  try {
    S.sort = localStorage.getItem(SORT_KEY) === "az" ? "az" : "recent";
  } catch (e) {
    S.sort = "recent";
  }
  function sortItems(arr) {
    if (S.sort !== "az") return arr;
    return arr.slice().sort(function (a, b) {
      // localeCompare em pt-BR: "Açúcar" fica junto do "A", sem ligar p/ acento
      return a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" });
    });
  }
  function toggleSort() {
    S.sort = S.sort === "az" ? "recent" : "az";
    try {
      localStorage.setItem(SORT_KEY, S.sort);
    } catch (e) {}
    render();
    toast(S.sort === "az" ? "Ordem alfabética (A–Z)" : "Mais recentes primeiro");
  }
  // Depois de adicionar: rola até o(s) item(ns) novo(s) e destaca por um
  // instante, para a pessoa ver onde ele entrou (no A–Z pode ser no meio!)
  function showNewItems(ids) {
    var first = null;
    ids.forEach(function (id) {
      var row = $app.querySelector('[data-row="' + id + '"]');
      if (!row) return;
      row.classList.add("justadded");
      if (!first) first = row;
    });
    if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  var THEME_KEY = "lista-compras-tema";
  // O tema que está valendo agora: a escolha salva ou, sem escolha, o do sistema
  function isDark() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t === "dark";
    return !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function toggleTheme() {
    var t = isDark() ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem(THEME_KEY, t);
    } catch (e) {}
    syncThemeColor();
    render();
  }
  // Cor da barra do navegador no celular acompanha o tema escolhido
  function syncThemeColor() {
    var c = isDark() ? "#11161c" : "#f3f6f9";
    [].forEach.call(
      document.querySelectorAll('meta[name="theme-color"]'),
      function (m) {
        m.setAttribute("content", c);
      },
    );
  }
  if (document.documentElement.getAttribute("data-theme")) syncThemeColor();

  function header(title, back, menu, renameAct, brand) {
    var t = brand
      ? // Cabeçalho da tela inicial: menu ☰ + título + data de hoje
        '<div class="brand"><button class="iconbtn" data-act="drawer" aria-label="Abrir menu">' +
        ICON.menu +
        '</button><span class="logo">' +
        ICON.cart +
        "</span><div><h1>" +
        esc(title) +
        "</h1><small>" +
        esc(
          new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
          }),
        ) +
        "</small></div></div>"
      : renameAct && !S.readOnly
        ? '<h1><button class="titlebtn" data-act="' +
          renameAct +
          '" title="Renomear"><span>' +
          esc(title) +
          "</span>" +
          ICON.pen +
          "</button></h1>"
        : "<h1>" + esc(title) + "</h1>";
    return (
      '<header class="top">' +
      (back
        ? '<button class="iconbtn" data-act="back" aria-label="Voltar">' +
          ICON.back +
          "</button>"
        : "") +
      t +
      '<span class="sync" id="sync"></span>' +
      // Botão de tema (só na tela inicial, no canto superior direito)
      (brand
        ? '<button class="iconbtn" data-act="theme" aria-label="' +
          (isDark() ? "Usar tema claro" : "Usar tema escuro") +
          '" title="' +
          (isDark() ? "Tema claro" : "Tema escuro") +
          '">' +
          (isDark() ? ICON.sun : ICON.moon) +
          "</button>"
        : "") +
      (menu
        ? '<button class="iconbtn" data-act="' +
          menu +
          '" aria-label="Mais opções">' +
          ICON.more +
          "</button>"
        : "") +
      "</header>" +
      (S.note ? '<div class="note">' + esc(S.note) + "</div>" : "")
    );
  }
  function render() {
    pendingRender = false;
    if (S.view === "list" && !S.lists[S.openId]) S.view = "home";
    if (S.view === "tpl" && !S.templates[S.openId]) S.view = "home";
    var h =
      S.view === "list"
        ? viewList()
        : S.view === "tpl"
          ? viewTpl()
          : viewHome();
    $app.innerHTML = h;
    syncStatus();
  }
  function sortedIds(kind) {
    return Object.keys(S[kind]).sort(function (a, b) {
      var A = S[kind][a],
        B = S[kind][b];
      return kind === "lists"
        ? B.createdAt - A.createdAt
        : A.name.localeCompare(B.name, "pt-BR");
    });
  }
  // Tela inicial: botão grande "Criar nova lista" + Histórico das listas
  function viewHome() {
    if (S.tab === "templates") return viewTemplates();
    var h = header("Lista de compras", false, null, null, true);
    var nt = Object.keys(S.templates).length;
    if (!S.loaded && S.mode !== "local")
      return h + '<div class="loading">Carregando…</div>';
    if (!S.readOnly)
      h +=
        '<div class="createwrap"><button class="createbtn" data-act="new-list">' +
        '<span class="plus">+</span><span>Criar nova lista</span></button>' +
        (nt
          ? ""
          : '<p class="hint">Dica: em <b>☰ → Modelos</b> você cadastra os itens de sempre e gera listas a partir deles.</p>') +
        "</div>";
    h += '<h2 class="sectitle">Histórico</h2>';
    var ids = sortedIds("lists");
    if (!ids.length) {
      h += '<p class="hint">Nenhuma lista ainda.</p>';
      return h;
    }
    var nDone = 0;
    h +=
      '<div class="history">' +
      ids
        .map(function (id) {
          var l = S.lists[id],
            st = listStats(l),
            done = isComplete(l);
          if (done) nDone++;
          var sub =
            st.pick > 0
              ? st.got + " de " + st.pick + " no carrinho"
              : st.total + " itens";
          return (
            '<div class="hrow" role="button" tabindex="0" data-act="open-list" data-id="' +
            esc(id) +
            '">' +
            statusIcon(st, done) +
            '<div class="hmain"><div class="hname">' +
            esc(l.name) +
            '</div><div class="hsub">' +
            (done ? "Concluída" : esc(sub)) +
            "</div></div>" +
            '<div class="hside"><span class="hdate">' +
            esc(fullDate(l.createdAt)) +
            "</span>" +
            (S.readOnly
              ? ""
              : '<button class="mv" data-act="list-more" data-id="' +
                esc(id) +
                '" aria-label="Opções da lista">' +
                ICON.more +
                "</button>") +
            "</div></div>"
          );
        })
        .join("") +
      "</div>";
    // Ação secundária e destrutiva: discreta, no fim da página
    if (nDone && !S.readOnly)
      h +=
        '<div class="cleanup"><button class="linkbtn" data-act="del-done">' +
        ICON.trash +
        "Excluir " +
        nDone +
        " lista" +
        (nDone > 1 ? "s" : "") +
        " concluída" +
        (nDone > 1 ? "s" : "") +
        "</button></div>";
    return h;
  }
  // Ícone de status: check cheio = concluída; anel = progresso da lista
  function statusIcon(st, done) {
    if (done) return '<span class="stat done">' + ICON.check + "</span>";
    var c = 2 * Math.PI * 9;
    return (
      '<span class="stat"><svg viewBox="0 0 24 24"><circle class="trk" cx="12" cy="12" r="9"/>' +
      '<circle class="val" cx="12" cy="12" r="9" transform="rotate(-90 12 12)" stroke-dasharray="' +
      ((c * st.pct) / 100).toFixed(1) +
      " " +
      c.toFixed(1) +
      '"/></svg></span>'
    );
  }
  function fullDate(ts) {
    try {
      return new Date(ts).toLocaleDateString("pt-BR");
    } catch (e) {
      return "";
    }
  }
  // Página "Modelos" (aberta pelo menu ☰)
  function viewTemplates() {
    var h = header("Modelos", true);
    var nt = Object.keys(S.templates).length;
    if (!S.readOnly)
      h +=
        '<button class="btn primary block" data-act="new-tpl" style="margin-bottom:14px">+ Novo modelo</button>';
    if (!nt) {
      h +=
        '<div class="empty"><p>O modelo é a sua lista impressa: todos os itens de sempre, sem quantidades. Ao criar uma lista nova, você escolhe de qual modelo ela parte.</p></div>';
      return h;
    }
    h +=
      '<div class="cards">' +
      sortedIds("templates")
        .map(function (id) {
          var t = S.templates[id];
          // O cartão é uma <div> (e não um <button>) porque um botão
          // não pode ter outros botões dentro dele (lápis e lixeira).
          return (
            '<div class="card" role="button" tabindex="0" data-act="open-tpl" data-id="' +
            esc(id) +
            '"><div class="t"><span>' +
            esc(t.name) +
            "</span>" +
            '<span class="cardr">' +
            (S.readOnly
              ? ""
              : '<button class="mv" data-act="rename-tpl" data-id="' +
                esc(id) +
                '" aria-label="Renomear modelo">' +
                ICON.pen +
                "</button>" +
                '<button class="mv delmv" data-act="del-tpl" data-id="' +
                esc(id) +
                '" aria-label="Excluir modelo">' +
                ICON.trash +
                "</button>") +
            "</span></div>" +
            '<div class="s">' +
            t.items.length +
            " itens</div></div>"
          );
        })
        .join("") +
      "</div>";
    return h;
  }
  // Menu lateral (☰)
  function openDrawer() {
    $modal.innerHTML =
      '<div class="scrim drawerscrim"><nav class="drawer" aria-label="Menu">' +
      '<div class="dhead"><span class="logo">' +
      ICON.cart +
      "</span><b>Lista de compras</b></div>" +
      '<button data-v="lists"' +
      (S.tab === "lists" ? ' class="on"' : "") +
      ">Listas</button>" +
      '<button data-v="templates"' +
      (S.tab === "templates" ? ' class="on"' : "") +
      ">Modelos</button>" +
      '<div class="dfoot">Seus dados ficam salvos neste aparelho.</div>' +
      "</nav></div>";
    var scrim = $modal.firstChild;
    scrim.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-v]");
      if (b) {
        S.tab = b.getAttribute("data-v");
        S.view = "home";
        closeModal();
        render();
        window.scrollTo(0, 0);
      } else if (e.target === scrim) closeModal();
    });
  }
  // Menu ⋯ de cada linha do Histórico
  function listMoreMenu(id) {
    var l = S.lists[id];
    if (!l) return;
    openModal(
      "<h3>" +
        esc(l.name) +
        '</h3><div class="menu">' +
        '<button data-m="share">Compartilhar lista<small>WhatsApp, e-mail…</small></button>' +
        '<button data-m="rename">Renomear lista</button>' +
        '<button data-m="dup">Duplicar lista<small>com quantidades</small></button>' +
        '<button data-m="base">Nova lista a partir desta<small>sem quantidades</small></button>' +
        '<button data-m="tpl">Salvar como modelo</button>' +
        '<button data-m="del" class="danger">Excluir lista</button></div>',
      function (s) {
        s.querySelector(".menu").onclick = function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          var m = b.getAttribute("data-m");
          closeModal();
          if (m === "share") shareDialog(id);
          else if (m === "rename") renameList(id);
          else if (m === "dup") duplicateList(id);
          else if (m === "base") newListFromList(id);
          else if (m === "tpl") saveListAsTemplate(id);
          else if (m === "del") deleteList(id);
        };
      },
    );
  }
  // Cópia fiel: mesmos itens e quantidades, tudo desmarcado
  function duplicateList(id) {
    var l = S.lists[id];
    if (!l) return;
    var nid = uid(),
      now = Date.now(),
      c = clone(l);
    c.name = l.name + " (cópia)";
    c.createdAt = now;
    c.updatedAt = now;
    c.items.forEach(function (it) {
      it.id = uid();
      it.done = false;
    });
    S.lists[nid] = c;
    markDirty("lists", nid);
    openList(nid);
  }
  // Usa a lista como "pré-modelo": mesmos itens, quantidades em branco
  function newListFromList(id) {
    var l = S.lists[id];
    if (!l) return;
    promptDialog(
      "Nova lista a partir de “" + l.name + "”",
      "Compras " + today(),
      "Criar",
    ).then(
      function (v) {
        if (!v || !S.lists[id]) return;
        var nid = uid(),
          now = Date.now();
        S.lists[nid] = {
          name: v.slice(0, 120),
          templateId: l.templateId,
          createdAt: now,
          updatedAt: now,
          items: l.items
            .filter(function (it) {
              return it.name.trim();
            })
            .map(function (it) {
              return { id: uid(), name: it.name, have: "", get: "", done: false };
            }),
        };
        markDirty("lists", nid);
        openList(nid);
      },
    );
  }
  // Transforma os itens da lista num modelo novo (só os nomes)
  function saveListAsTemplate(id) {
    var l = S.lists[id];
    if (!l) return;
    promptDialog("Nome do novo modelo", l.name, "Criar").then(function (v) {
      if (!v || !S.lists[id]) return;
      var tid = uid(),
        now = Date.now(),
        t = { name: v.slice(0, 120), createdAt: now, updatedAt: now, items: [] };
      var seen = {};
      l.items.forEach(function (it) {
        var k = norm(it.name);
        if (k && !seen[k]) {
          seen[k] = 1;
          t.items.push({ id: uid(), name: it.name.trim() });
        }
      });
      S.templates[tid] = t;
      markDirty("templates", tid);
      render();
      toast("Modelo “" + t.name + "” criado com " + t.items.length + " itens");
    });
  }
  function openList(id) {
    S.view = "list";
    S.openId = id;
    S.filter = "todo";
    S.editItems = false;
    render();
    window.scrollTo(0, 0);
  }
  function viewList() {
    var l = S.lists[S.openId],
      st = listStats(l),
      ro = S.readOnly ? " disabled" : "";
    // Cabeçalho + barra de progresso ficam "grudados" no topo ao rolar
    var h =
      '<div class="stickyhead">' +
      header(l.name, true, "list-menu", "rename-list") +
      '<div class="prog"><div class="bar"><i id="pbar" style="width:' +
      st.pct +
      '%"></i></div><span id="ptxt">' +
      progText(st) +
      "</span></div>" +
      addRow("list") +
      "</div>";
    // Duas abas: "A pegar" (ainda não pegos) e "No carrinho" (já pegos)
    var todo = l.items.filter(function (it) {
        return !it.done;
      }),
      inCart = l.items.filter(function (it) {
        return it.done;
      }),
      onCart = S.filter === "cart",
      items = sortItems(onCart ? inCart : todo);
    h +=
      '<div class="toolbar"><div class="seg listtabs">' +
      '<button data-act="filter" data-v="todo" class="' +
      (onCart ? "" : "on") +
      '">A pegar<b>' +
      todo.length +
      "</b></button>" +
      '<button data-act="filter" data-v="cart" id="carttab" class="' +
      (onCart ? "on" : "") +
      '">' +
      ICON.cart +
      "No carrinho<b>" +
      inCart.length +
      "</b></button></div>" +
      (S.readOnly
        ? ""
        : '<button class="btn small" data-act="edit-items">' +
          (S.editItems ? "Concluir" : "Editar") +
          "</button>") +
      "</div>";
    h += '<div id="donebox">' + doneBox(l) + "</div>";
    h +=
      '<div class="table"><div class="thead"><span></span><span>' +
      // Tocar em "Comprar" alterna a ordem: recentes primeiro ↔ A–Z
      '<button class="sorth" data-act="sort" aria-label="Mudar a ordem dos itens">Comprar <small>' +
      (S.sort === "az" ? "A–Z" : "recentes") +
      " " +
      ICON.sort +
      "</small></button>" +
      '</span><span>Casa</span><span class="hpick">Pegar</span></div>';
    if (!items.length) {
      h +=
        '<div class="hiddeninfo">' +
        (!l.items.length
          ? "Lista vazia. Adicione itens no campo acima ou toque em “Categorias”."
          : onCart
            ? "Nada no carrinho ainda. Quando pegar um item, toque no círculo ao lado dele."
            : "Tudo no carrinho! 🎉") +
        "</div>";
    }
    function rowHtml(it) {
        var cls =
          "row" +
          (it.done ? " done" : "") +
          (isPick(it) && !it.done ? " pick" : "");
        var first = S.editItems
          ? '<button class="del" data-act="del-item" data-id="' +
            esc(it.id) +
            '" aria-label="Remover">' +
            ICON.x +
            "</button>"
          : '<button class="chk" data-act="toggle" data-id="' +
            esc(it.id) +
            '" aria-label="' +
            (it.done ? "Tirar do carrinho" : "Colocar no carrinho") +
            '"' +
            ro +
            ">" +
            ICON.check +
            "</button>";
        var name = S.editItems
          ? '<input class="txt" data-f="iname" data-id="' +
            esc(it.id) +
            '" value="' +
            esc(it.name) +
            '" placeholder="Nome do item">'
          : // Só o círculo marca; tocar no nome não faz nada (evita toques sem querer)
            '<span class="name">' + esc(it.name || "(sem nome)") + "</span>";
        return (
          '<div class="' +
          cls +
          '" data-row="' +
          esc(it.id) +
          '">' +
          first +
          name +
          stepper(it, "have", "Tem em casa") +
          stepper(it, "get", "Pegar") +
          "</div>"
        );
    }
    // Bloco de quantidade: [−] [campo] [+]. O campo continua digitável.
    function stepper(it, f, label) {
      var id = esc(it.id);
      return (
        '<div class="step step-' +
        f +
        '"><button class="sb" data-act="qty-dec" data-f="' +
        f +
        '" data-id="' +
        id +
        '" aria-label="Diminuir ' +
        label +
        '"' +
        ro +
        ">−</button>" +
        '<input class="qty" data-f="' +
        f +
        '" data-id="' +
        id +
        '" value="' +
        esc(it[f]) +
        '" inputmode="decimal" placeholder="–" aria-label="' +
        label +
        '"' +
        ro +
        ">" +
        '<button class="sb" data-act="qty-inc" data-f="' +
        f +
        '" data-id="' +
        id +
        '" aria-label="Aumentar ' +
        label +
        '"' +
        ro +
        ">+</button></div>"
      );
    }
    h += items.map(rowHtml).join("");
    h += "</div>";
    return h;
  }
  // Campo "Adicionar item…" (fica dentro do cabeçalho fixo, no topo)
  function addRow(kind) {
    if (S.readOnly) return "";
    return (
      '<div class="addrow"><input data-add="' +
      kind +
      '" placeholder="Adicionar item…" enterkeyhint="done"><button class="btn primary small" data-act="add-' +
      kind +
      '">Adicionar</button>' +
      '<button class="btn small catbtn" data-act="cats-' +
      kind +
      '" title="Adicionar por categoria" aria-label="Adicionar por categoria">' +
      ICON.grid +
      "<span>Categorias</span></button></div>"
    );
  }
  function progText(st) {
    if (!st.total) return "";
    if (st.pick > 0) return st.got + " de " + st.pick + " no carrinho";
    return st.done + " de " + st.total + " riscados";
  }
  // PWA: registra o "service worker" que permite abrir o app offline.
  // Só funciona em http(s), não ao abrir o arquivo direto do disco (file://).
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
  function doneBox(l) {
    if (S.readOnly || !isComplete(l)) return "";
    return (
      '<div class="donebar ok"><span>Tudo no carrinho! Já pode excluir esta lista.</span><button class="btn small danger" data-act="del-list" data-id="' +
      esc(S.openId) +
      '">Excluir lista</button></div>'
    );
  }
  function updateProgress() {
    var l = S.lists[S.openId];
    if (!l) return;
    var st = listStats(l);
    var dbx = document.getElementById("donebox");
    if (dbx) dbx.innerHTML = doneBox(l);
    var b = document.getElementById("pbar"),
      t = document.getElementById("ptxt");
    if (b) b.style.width = st.pct + "%";
    if (t) t.textContent = progText(st);
  }
  // Coloca (toCart = true) ou tira (false) um item do carrinho.
  // Antes de mudar de aba, o item faz uma animação "indo para o carrinho"
  // (ou voltando), e aparece um aviso com "Desfazer".
  function moveItem(id, toCart, row) {
    var l = S.lists[S.openId];
    // Ignora toques repetidos enquanto a animação ainda está rodando
    if (row && (row.classList.contains("going") || row.classList.contains("goingback")))
      return;
    function apply(done) {
      var i = findItem(l.items, id);
      if (i < 0) return;
      l.items[i].done = done;
      markDirty("lists", S.openId);
      render();
      var tab = document.getElementById("carttab");
      if (tab && done) {
        tab.classList.remove("bump");
        void tab.offsetWidth; // reinicia a animação do CSS
        tab.classList.add("bump");
      }
    }
    var reduce =
      window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var it = l.items[findItem(l.items, id)];
    var name = it ? it.name : "";
    function after() {
      apply(toCart);
      toast(
        toCart
          ? "“" + name + "” foi para o carrinho"
          : "“" + name + "” voltou para A pegar",
        "Desfazer",
        function () {
          apply(!toCart);
        },
      );
    }
    if (!row || reduce) return after();
    row.classList.add(toCart ? "going" : "goingback");
    setTimeout(after, 420);
  }
  function viewTpl() {
    var t = S.templates[S.openId],
      ro = S.readOnly ? " disabled" : "";
    var h =
      '<div class="stickyhead">' +
      header("Modelo", true, "tpl-menu") +
      addRow("tpl") +
      "</div>";
    h +=
      '<label class="field"><span>Nome do modelo</span><input data-f="tpl-name" value="' +
      esc(t.name) +
      '"' +
      ro +
      "></label>";
    h +=
      '<button class="btn primary block" data-act="gen-from-tpl"' +
      (S.readOnly || !t.items.length ? " disabled" : "") +
      ">Gerar lista nova a partir deste modelo</button>";
    h +=
      '<div class="sechead"><h2>Itens (' +
      t.items.length +
      ")</h2>" +
      (S.readOnly
        ? ""
        : '<button class="btn small" data-act="bulk-add">Colar vários</button>') +
      "</div>";
    if (!t.items.length && !S.readOnly) {
      h +=
        '<div class="empty" style="margin-bottom:12px"><p>Adicione os itens que você sempre compra, na ordem em que aparecem no mercado. Ou comece com uma lista pronta e ajuste.</p><button class="btn" data-act="add-common">Usar itens comuns de mercado</button></div>';
    }
    h += '<div class="table">';
    h += t.items
      .map(function (it, i) {
        return (
          '<div class="trow"><input class="txt" data-f="tname" data-id="' +
          esc(it.id) +
          '" value="' +
          esc(it.name) +
          '" placeholder="Nome do item"' +
          ro +
          ">" +
          '<button class="mv" data-act="tpl-up" data-id="' +
          esc(it.id) +
          '" aria-label="Subir"' +
          (i === 0 || S.readOnly ? " disabled" : "") +
          ">" +
          ICON.up +
          "</button>" +
          '<button class="mv" data-act="tpl-down" data-id="' +
          esc(it.id) +
          '" aria-label="Descer"' +
          (i === t.items.length - 1 || S.readOnly ? " disabled" : "") +
          ">" +
          ICON.down +
          "</button>" +
          '<button class="del" data-act="tpl-del" data-id="' +
          esc(it.id) +
          '" aria-label="Remover"' +
          ro +
          ">" +
          ICON.x +
          "</button></div>"
        );
      })
      .join("");
    h += "</div>";
    return h;
  }

  /* ---------- modal ---------- */
  function openModal(inner, onMount) {
    $modal.innerHTML =
      '<div class="scrim"><div class="sheet" role="dialog">' +
      inner +
      "</div></div>";
    var scrim = $modal.firstChild;
    scrim.addEventListener("click", function (e) {
      if (e.target === scrim) closeModal();
    });
    if (onMount) onMount($modal.querySelector(".sheet"));
  }
  function closeModal() {
    $modal.innerHTML = "";
    if (pendingRender && !editing()) {
      pendingRender = false;
      render();
    }
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && $modal.firstChild) closeModal();
  });
  function confirmDialog(title, text, okLabel, danger) {
    return new Promise(function (res) {
      openModal(
        "<h3>" +
          esc(title) +
          "</h3><p>" +
          esc(text) +
          '</p><div class="btns"><button class="btn" data-m="no">Cancelar</button><button class="btn ' +
          (danger ? "danger" : "primary") +
          '" data-m="ok">' +
          esc(okLabel) +
          "</button></div>",
        function (s) {
          s.querySelector("[data-m=no]").onclick = function () {
            closeModal();
            res(false);
          };
          s.querySelector("[data-m=ok]").onclick = function () {
            closeModal();
            res(true);
          };
        },
      );
    });
  }
  function promptDialog(title, value, okLabel) {
    return new Promise(function (res) {
      openModal(
        "<h3>" +
          esc(title) +
          '</h3><label class="field"><input data-m="in" value="' +
          esc(value) +
          '"></label><div class="btns"><button class="btn" data-m="no">Cancelar</button><button class="btn primary" data-m="ok">' +
          esc(okLabel || "Salvar") +
          "</button></div>",
        function (s) {
          var inp = s.querySelector("[data-m=in]");
          inp.focus();
          inp.select();
          function ok() {
            var v = inp.value.trim();
            closeModal();
            res(v || null);
          }
          s.querySelector("[data-m=no]").onclick = function () {
            closeModal();
            res(null);
          };
          s.querySelector("[data-m=ok]").onclick = ok;
          inp.onkeydown = function (e) {
            if (e.key === "Enter") ok();
          };
        },
      );
    });
  }

  /* ---------- actions ---------- */
  // extraNames: nomes vindos das categorias escolhidas (adicionados ao final,
  // sem repetir itens que o modelo já tem)
  function createListFrom(tplId, name, extraNames) {
    var t = S.templates[tplId],
      id = uid(),
      now = Date.now();
    S.lists[id] = {
      name: name,
      templateId: t ? tplId : "",
      createdAt: now,
      updatedAt: now,
      items: t
        ? t.items
            .filter(function (it) {
              return it.name.trim();
            })
            .map(function (it) {
              return {
                id: uid(),
                name: it.name,
                have: "",
                get: "",
                done: false,
              };
            })
        : [],
    };
    if (extraNames && extraNames.length) {
      var items = S.lists[id].items,
        seen = {};
      items.forEach(function (it) {
        seen[norm(it.name)] = 1;
      });
      extraNames.forEach(function (n) {
        var k = norm(n);
        if (k && !seen[k]) {
          seen[k] = 1;
          items.push({ id: uid(), name: n, have: "", get: "", done: false });
        }
      });
    }
    markDirty("lists", id);
    S.view = "list";
    S.openId = id;
    S.filter = "todo";
    S.editItems = false;
    render();
    window.scrollTo(0, 0);
  }
  function newListDialog(preselect) {
    var tids = sortedIds("templates");
    var sel = preselect || tids[0] || "";
    function opts() {
      return (
        tids
          .map(function (id) {
            var t = S.templates[id];
            return (
              '<div class="opt' +
              (sel === id ? " on" : "") +
              '" data-tid="' +
              esc(id) +
              '"><span class="dot"></span><span>' +
              esc(t.name) +
              "</span><small>" +
              t.items.length +
              " itens</small></div>"
            );
          })
          .join("") +
        '<div class="opt' +
        (sel === "" ? " on" : "") +
        '" data-tid=""><span class="dot"></span><span>Lista em branco</span></div>'
      );
    }
    openModal(
      '<h3>Nova lista</h3><label class="field"><span>Nome</span><input data-m="name" value="Compras ' +
        esc(today()) +
        '"></label>' +
        '<div class="field" style="margin-bottom:4px"><span>Começar a partir de</span></div><div data-m="opts">' +
        opts() +
        "</div>" +
        // Categorias de itens pré-definidos (pode escolher várias)
        '<div class="field" style="margin:14px 0 6px"><span>Adicionar itens prontos <small data-m="ccount"></small></span></div>' +
        catChipsHtml() +
        '<div class="btns"><button class="btn" data-m="no">Cancelar</button><button class="btn primary" data-m="ok">Criar lista</button></div>',
      function (s) {
        var box = s.querySelector("[data-m=opts]");
        box.onclick = function (e) {
          var o = e.target.closest(".opt");
          if (!o) return;
          sel = o.getAttribute("data-tid");
          box.innerHTML = opts();
        };
        var ccount = s.querySelector("[data-m=ccount]");
        var picked = bindCatChips(s, function (n) {
          ccount.textContent = n ? "· " + n + " itens" : "";
        });
        s.querySelector("[data-m=no]").onclick = closeModal;
        s.querySelector("[data-m=ok]").onclick = function () {
          var n =
            s.querySelector("[data-m=name]").value.trim() ||
            "Compras " + today();
          closeModal();
          createListFrom(sel, n, catNames(picked));
        };
      },
    );
  }
  // Etiquetas de categoria (usadas em "Nova lista" e no botão Categorias)
  function catChipsHtml() {
    return (
      '<div class="chips" data-m="cats">' +
      CATEGORIES.map(function (c) {
        return (
          '<button type="button" class="chip" data-cat="' +
          c.k +
          '" aria-pressed="false">' +
          c.emoji +
          " " +
          esc(c.label) +
          "</button>"
        );
      }).join("") +
      "</div>"
    );
  }
  // Liga os cliques nas etiquetas. Devolve o objeto "picked" (categorias
  // marcadas), que é atualizado a cada toque; onChange recebe o nº de itens.
  function bindCatChips(s, onChange) {
    var picked = {};
    s.querySelector("[data-m=cats]").onclick = function (e) {
      var c = e.target.closest(".chip");
      if (!c) return;
      var k = c.getAttribute("data-cat");
      picked[k] = !picked[k];
      c.classList.toggle("on", picked[k]);
      c.setAttribute("aria-pressed", picked[k] ? "true" : "false");
      onChange(catNames(picked).length);
    };
    return picked;
  }
  // Botão "Categorias" dentro da lista/modelo.
  // Etapa 1: escolhe a categoria. Etapa 2: vê os itens dela, toca nos que quer
  // e (na lista) define a quantidade com − / +. Pode passar por várias
  // categorias antes de confirmar; no fim, "Adicionar" leva tudo de uma vez.
  function categoryDialog(kind) {
    var isList = kind === "list";
    var target = isList ? S.lists[S.openId] : S.templates[S.openId];
    if (!target || S.readOnly) return;
    // Itens que já estão na lista/modelo (pelo nome normalizado)
    var existing = {};
    target.items.forEach(function (it) {
      existing[norm(it.name)] = it;
    });
    var qty = {}; // nome -> quantidade escolhida (no modelo: 1 = marcado)
    var cur = null; // categoria aberta (null = tela das categorias)

    function count(names) {
      return names.filter(function (n) {
        return qty[n] > 0;
      }).length;
    }
    function allChosen() {
      return Object.keys(qty).filter(function (n) {
        return qty[n] > 0;
      });
    }
    function catsHtml() {
      return (
        '<div class="catgrid">' +
        CATEGORIES.map(function (c) {
          var n = count(c.items);
          return (
            '<button data-cat="' +
            c.k +
            '"><span class="ce">' +
            c.emoji +
            "</span><span>" +
            esc(c.label) +
            "</span>" +
            (n ? "<b>" + n + "</b>" : "") +
            "</button>"
          );
        }).join("") +
        "</div>"
      );
    }
    function itemsHtml(c) {
      return (
        '<div class="catitems">' +
        c.items
          .map(function (name) {
            var q = qty[name] || 0,
              ex = existing[norm(name)],
              tag = ex
                ? '<small class="inlist">' +
                  (isList ? "na lista" : "no modelo") +
                  "</small>"
                : "";
            if (!isList) {
              // Modelo: só marcar/desmarcar (modelo não tem quantidade)
              return (
                '<button class="ci' +
                (q ? " on" : "") +
                '" data-pick="' +
                esc(name) +
                '"' +
                (ex ? " disabled" : "") +
                '><span class="cbox">' +
                ICON.check +
                "</span><span class=\"cn\">" +
                esc(name) +
                "</span>" +
                tag +
                "</button>"
              );
            }
            return (
              '<div class="ci' +
              (q ? " on" : "") +
              '"><button class="cn" data-pick="' +
              esc(name) +
              '">' +
              esc(name) +
              tag +
              "</button>" +
              '<div class="cstep"><button data-dec="' +
              esc(name) +
              '" aria-label="Diminuir">−</button><span>' +
              (q || "–") +
              '</span><button data-inc="' +
              esc(name) +
              '" aria-label="Aumentar">+</button></div></div>'
            );
          })
          .join("") +
        "</div>"
      );
    }
    function draw(s) {
      var c = cur && CATEGORIES.filter(function (x) {
        return x.k === cur;
      })[0];
      var n = allChosen().length;
      s.innerHTML =
        (c
          ? '<div class="cathead"><button class="iconbtn" data-back="1" aria-label="Voltar às categorias">' +
            ICON.back +
            "</button><h3>" +
            c.emoji +
            " " +
            esc(c.label) +
            "</h3></div>" +
            "<p>" +
            (isList
              ? "Toque no item e ajuste a quantidade com − / +."
              : "Toque nos itens que quer no modelo.") +
            "</p>" +
            itemsHtml(c)
          : "<h3>Adicionar por categoria</h3><p>Escolha uma categoria para ver os itens.</p>" +
            catsHtml()) +
        '<div class="btns"><button class="btn" data-m="no">Cancelar</button>' +
        '<button class="btn primary" data-m="ok"' +
        (n ? "" : " disabled") +
        ">" +
        (n ? "Adicionar " + n + " ite" + (n > 1 ? "ns" : "m") : "Adicionar") +
        "</button></div>";
    }
    openModal("", function (s) {
      draw(s);
      s.onclick = function (e) {
        var b = e.target.closest("button");
        if (!b || b.disabled) return;
        var name;
        if (b.getAttribute("data-m") === "no") return closeModal();
        if (b.getAttribute("data-m") === "ok") return finish();
        if (b.hasAttribute("data-back")) cur = null;
        else if (b.hasAttribute("data-cat")) cur = b.getAttribute("data-cat");
        else if ((name = b.getAttribute("data-pick")) !== null) {
          // Tocar no item: seleciona (1) ou, no modelo, desmarca
          qty[name] = isList ? qty[name] || 1 : qty[name] ? 0 : 1;
        } else if ((name = b.getAttribute("data-inc")) !== null) {
          qty[name] = (qty[name] || 0) + 1;
        } else if ((name = b.getAttribute("data-dec")) !== null) {
          qty[name] = Math.max(0, (qty[name] || 0) - 1);
        } else return;
        var y = s.scrollTop;
        draw(s);
        s.scrollTop = y; // mantém a rolagem ao redesenhar
      };
    });
    function finish() {
      var names = allChosen();
      closeModal();
      if (!names.length) return;
      var novos = [];
      var touched = []; // ids para destacar depois
      names.forEach(function (n) {
        var ex = existing[norm(n)];
        if (ex) {
          // Já está na lista: só atualiza a quantidade de "Pegar"
          if (isList) {
            ex.get = String(qty[n]);
            touched.push(ex.id);
          }
        } else {
          novos.push(
            isList
              ? { id: uid(), name: n, have: "", get: String(qty[n]), done: false }
              : { id: uid(), name: n },
          );
        }
      });
      target.items = novos.concat(target.items); // novos entram no topo
      markDirty(isList ? "lists" : "templates", S.openId);
      if (isList) S.filter = "todo";
      render();
      if (isList)
        showNewItems(
          novos
            .map(function (x) {
              return x.id;
            })
            .concat(touched),
        );
      else window.scrollTo(0, 0);
      toast(names.length + " ite" + (names.length > 1 ? "ns adicionados" : "m adicionado"));
    }
  }
  // Junta os itens das categorias marcadas, sem repetir
  function catNames(picked) {
    var out = [],
      seen = {};
    CATEGORIES.forEach(function (c) {
      if (!picked[c.k]) return;
      c.items.forEach(function (n) {
        var k = norm(n);
        if (!seen[k]) {
          seen[k] = 1;
          out.push(n);
        }
      });
    });
    return out;
  }
  function deleteList(id) {
    var l = S.lists[id];
    if (!l || S.readOnly) return;
    confirmDialog(
      "Excluir lista?",
      "“" + l.name + "” será apagada. Isso não pode ser desfeito.",
      "Excluir",
      true,
    ).then(function (ok) {
      if (!ok) return;
      removeDoc("lists", id);
      if (S.view === "list") {
        S.view = "home";
        S.tab = "lists";
        window.scrollTo(0, 0);
      }
      render();
      toast("Lista excluída");
    });
  }
  function deleteDoneLists() {
    var ids = Object.keys(S.lists).filter(function (id) {
      return isComplete(S.lists[id]);
    });
    if (!ids.length) return;
    confirmDialog(
      "Excluir listas concluídas?",
      ids.length +
        " lista" +
        (ids.length > 1 ? "s" : "") +
        " com tudo no carrinho será" +
        (ids.length > 1 ? "o" : "") +
        " apagada" +
        (ids.length > 1 ? "s" : "") +
        ". Isso não pode ser desfeito.",
      "Excluir",
      true,
    ).then(function (ok) {
      if (!ok) return;
      ids.forEach(function (id) {
        removeDoc("lists", id);
      });
      render();
      toast(ids.length + " lista(s) excluída(s)");
    });
  }
  function renameList(id) {
    var l = S.lists[id];
    if (!l || S.readOnly) return;
    promptDialog("Renomear lista", l.name).then(function (v) {
      if (v && S.lists[id]) {
        S.lists[id].name = v.slice(0, 120);
        markDirty("lists", id);
        render();
      }
    });
  }
  function deleteTpl(id) {
    var t = S.templates[id];
    if (!t || S.readOnly) return;
    confirmDialog(
      "Excluir modelo?",
      "O modelo “" +
        t.name +
        "” será apagado. As listas já geradas a partir dele continuam.",
      "Excluir",
      true,
    ).then(function (ok) {
      if (!ok) return;
      removeDoc("templates", id);
      if (S.view === "tpl") {
        S.view = "home";
        S.tab = "templates";
        window.scrollTo(0, 0);
      }
      render();
      toast("Modelo excluído");
    });
  }
  function renameTpl(id) {
    var t = S.templates[id];
    if (!t || S.readOnly) return;
    promptDialog("Renomear modelo", t.name).then(function (v) {
      if (v && S.templates[id]) {
        S.templates[id].name = v.slice(0, 120);
        markDirty("templates", id);
        render();
      }
    });
  }
  // Texto da lista para compartilhar.
  // mode "pick": só o que falta pegar; mode "all": a lista inteira (pegos com ✓)
  function listText(l, mode) {
    var arr;
    if (mode === "all") arr = l.items;
    else {
      var picks = l.items.filter(function (it) {
        return isPick(it) && !it.done;
      });
      arr = picks.length
        ? picks
        : l.items.filter(function (it) {
            return !it.done;
          });
    }
    return (
      "🛒 " +
      l.name +
      "\n" +
      arr
        .map(function (it) {
          var q = String(it.get || "").trim();
          return (
            (it.done ? "✓ " : "• ") +
            it.name +
            (q && qnum(q) !== 0 ? " — " + q : "")
          );
        })
        .join("\n")
    );
  }
  // Tela "Compartilhar lista": WhatsApp, Telegram, e-mail, SMS, copiar
  // e (no celular) o menu de compartilhar do próprio sistema.
  function shareDialog(id) {
    var l = S.lists[id];
    if (!l) return;
    var mode = "pick";
    var appUrl = location.origin + location.pathname;
    function txt() {
      return listText(l, mode);
    }
    function enc(s) {
      return encodeURIComponent(s);
    }
    var opts = [
      { k: "whatsapp", label: "WhatsApp", icon: ICON.chat },
      { k: "telegram", label: "Telegram", icon: ICON.send },
      { k: "email", label: "E-mail", icon: ICON.mail },
      { k: "sms", label: "SMS", icon: ICON.sms },
      { k: "copy", label: "Copiar", icon: ICON.copy },
    ];
    if (navigator.share) opts.push({ k: "native", label: "Mais…", icon: ICON.share });
    openModal(
      "<h3>Compartilhar lista</h3>" +
        '<div class="seg sharemode" data-m="mode">' +
        '<button data-v="pick" class="on">A pegar</button>' +
        '<button data-v="all">Lista completa</button></div>' +
        '<pre class="sharepreview" data-m="prev"></pre>' +
        '<div class="sharegrid">' +
        opts
          .map(function (o) {
            return (
              '<button data-k="' +
              o.k +
              '"><span class="sic">' +
              o.icon +
              "</span>" +
              o.label +
              "</button>"
            );
          })
          .join("") +
        "</div>",
      function (s) {
        var prev = s.querySelector("[data-m=prev]");
        prev.textContent = txt();
        s.querySelector("[data-m=mode]").onclick = function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          mode = b.getAttribute("data-v");
          [].forEach.call(this.children, function (x) {
            x.classList.toggle("on", x === b);
          });
          prev.textContent = txt();
        };
        s.querySelector(".sharegrid").onclick = function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          var k = b.getAttribute("data-k"),
            t = txt();
          if (k === "copy") {
            closeModal();
            copyText(t);
          } else if (k === "native") {
            navigator.share({ title: l.name, text: t }).catch(function () {});
          } else if (k === "whatsapp") {
            window.open("https://wa.me/?text=" + enc(t), "_blank");
          } else if (k === "telegram") {
            window.open(
              "https://t.me/share/url?url=" + enc(appUrl) + "&text=" + enc(t),
              "_blank",
            );
          } else if (k === "email") {
            location.href = "mailto:?subject=" + enc(l.name) + "&body=" + enc(t);
          } else if (k === "sms") {
            location.href = "sms:?&body=" + enc(t);
          }
        };
      },
    );
  }
  function copyText(txt) {
    function fallback() {
      openModal(
        "<h3>Copiar lista</h3><p>Selecione o texto e copie.</p><textarea readonly>" +
          esc(txt) +
          '</textarea><div class="btns"><button class="btn primary" data-m="ok">Fechar</button></div>',
        function (s) {
          var ta = s.querySelector("textarea");
          ta.focus();
          ta.select();
          s.querySelector("[data-m=ok]").onclick = closeModal;
        },
      );
    }
    try {
      navigator.clipboard.writeText(txt).then(function () {
        toast("Lista copiada");
      }, fallback);
    } catch (e) {
      fallback();
    }
  }
  function newItemsForTemplate(l) {
    var t = S.templates[l.templateId];
    if (!t) return [];
    var have = {};
    t.items.forEach(function (it) {
      have[norm(it.name)] = 1;
    });
    var out = [],
      seen = {};
    l.items.forEach(function (it) {
      var k = norm(it.name);
      if (k && !have[k] && !seen[k]) {
        seen[k] = 1;
        out.push(it.name.trim());
      }
    });
    return out;
  }
  function listMenu() {
    var l = S.lists[S.openId],
      news = newItemsForTemplate(l),
      t = S.templates[l.templateId],
      ro = S.readOnly ? " disabled" : "";
    openModal(
      "<h3>" +
        esc(l.name) +
        '</h3><div class="menu">' +
        '<button data-m="share">Compartilhar lista<small>WhatsApp, e-mail…</small></button>' +
        '<button data-m="rename"' +
        ro +
        ">Renomear lista</button>" +
        '<button data-m="uncheck"' +
        ro +
        ">Desmarcar todos os itens</button>" +
        '<button data-m="clearq"' +
        ro +
        ">Limpar quantidades</button>" +
        (t
          ? '<button data-m="savetpl"' +
            (S.readOnly || !news.length ? " disabled" : "") +
            ">Salvar itens novos no modelo<small>" +
            (news.length
              ? news.length + " novo" + (news.length > 1 ? "s" : "")
              : "nenhum novo") +
            "</small></button>"
          : "") +
        '<button data-m="dup"' +
        ro +
        ">Duplicar lista</button>" +
        '<button data-m="del" class="danger"' +
        ro +
        ">Excluir lista</button>" +
        "</div>",
      function (s) {
        s.querySelector(".menu").onclick = function (e) {
          var b = e.target.closest("button");
          if (!b || b.disabled) return;
          var m = b.getAttribute("data-m");
          closeModal();
          if (m === "share") shareDialog(S.openId);
          else if (m === "rename") renameList(S.openId);
          else if (m === "uncheck") {
            l.items.forEach(function (it) {
              it.done = false;
            });
            markDirty("lists", S.openId);
            render();
          } else if (m === "clearq")
            confirmDialog(
              "Limpar quantidades?",
              "Os campos “Tem em casa” e “Pegar” de todos os itens ficarão vazios.",
              "Limpar",
              true,
            ).then(function (ok) {
              if (ok) {
                l.items.forEach(function (it) {
                  it.have = "";
                  it.get = "";
                  it.done = false;
                });
                markDirty("lists", S.openId);
                render();
              }
            });
          else if (m === "savetpl") {
            news.forEach(function (n) {
              t.items.push({ id: uid(), name: n });
            });
            markDirty("templates", l.templateId);
            toast(news.length + " item(ns) adicionado(s) a “" + t.name + "”");
          } else if (m === "dup") duplicateList(S.openId);
          else if (m === "del") deleteList(S.openId);
        };
      },
    );
  }
  function tplMenu() {
    var t = S.templates[S.openId],
      ro = S.readOnly ? " disabled" : "";
    openModal(
      "<h3>" +
        esc(t.name) +
        '</h3><div class="menu">' +
        '<button data-m="sort"' +
        ro +
        ">Ordenar itens de A a Z</button>" +
        '<button data-m="dup"' +
        ro +
        ">Duplicar modelo</button>" +
        '<button data-m="del" class="danger"' +
        ro +
        ">Excluir modelo</button></div>",
      function (s) {
        s.querySelector(".menu").onclick = function (e) {
          var b = e.target.closest("button");
          if (!b || b.disabled) return;
          var m = b.getAttribute("data-m");
          closeModal();
          if (m === "sort")
            confirmDialog(
              "Ordenar de A a Z?",
              "A ordem atual dos itens será substituída pela ordem alfabética.",
              "Ordenar",
            ).then(function (ok) {
              if (ok) {
                t.items.sort(function (a, b) {
                  return a.name.localeCompare(b.name, "pt-BR");
                });
                markDirty("templates", S.openId);
                render();
              }
            });
          else if (m === "dup") {
            var id = uid(),
              now = Date.now(),
              c = clone(t);
            c.name = t.name + " (cópia)";
            c.createdAt = now;
            c.items.forEach(function (it) {
              it.id = uid();
            });
            S.templates[id] = c;
            markDirty("templates", id);
            S.openId = id;
            render();
          } else if (m === "del") deleteTpl(S.openId);
        };
      },
    );
  }
  function addNames(t, names) {
    var have = {};
    t.items.forEach(function (it) {
      have[norm(it.name)] = 1;
    });
    var n = 0;
    names.forEach(function (x) {
      x = String(x)
        .replace(/^[\s\-•*·\d.)]+/, "")
        .trim();
      var k = norm(x);
      if (k && !have[k]) {
        have[k] = 1;
        t.items.push({ id: uid(), name: x.slice(0, 200) });
        n++;
      }
    });
    return n;
  }
  function bulkDialog() {
    var t = S.templates[S.openId];
    openModal(
      '<h3>Colar vários itens</h3><p>Um item por linha. Itens repetidos são ignorados.</p><textarea data-m="ta" placeholder="Arroz&#10;Feijão&#10;Leite"></textarea><div class="btns"><button class="btn" data-m="no">Cancelar</button><button class="btn primary" data-m="ok">Adicionar</button></div>',
      function (s) {
        var ta = s.querySelector("textarea");
        ta.focus();
        s.querySelector("[data-m=no]").onclick = closeModal;
        s.querySelector("[data-m=ok]").onclick = function () {
          var n = addNames(t, ta.value.split(/\r?\n/));
          closeModal();
          if (n) {
            markDirty("templates", S.openId);
            render();
          }
          toast(n + " item(ns) adicionado(s)");
        };
      },
    );
  }
  // Pergunta antes de remover um item (evita exclusão por toque acidental)
  function confirmItemDelete(name) {
    return confirmDialog(
      "Remover item?",
      "“" + (name || "(sem nome)") + "” será removido.",
      "Remover",
      true,
    );
  }
  function addFromInput(kind) {
    var inp = $app.querySelector('[data-add="' + kind + '"]');
    if (!inp) return;
    var v = inp.value.trim();
    if (!v) {
      inp.focus();
      return;
    }
    // O item novo entra no TOPO do array (= "mais recente primeiro").
    // Na ordem A–Z ele pode aparecer no meio: por isso, depois de desenhar,
    // rolamos até ele e o destacamos (showNewItems).
    var newId = uid();
    if (kind === "list") {
      S.lists[S.openId].items.unshift({
        id: newId,
        name: v,
        have: "",
        get: "",
        done: false,
        extra: true, // adicionado à mão: conta como "a pegar" (ver isPick)
      });
      markDirty("lists", S.openId);
      S.filter = "todo"; // mostra a aba onde o item novo entrou
    } else {
      var t = S.templates[S.openId];
      if (!addNames(t, [v])) {
        toast("Esse item já está no modelo");
        inp.select();
        return;
      }
      t.items.unshift(t.items.pop()); // addNames põe no fim; trazemos para o topo
      markDirty("templates", S.openId);
    }
    render();
    var n = $app.querySelector('[data-add="' + kind + '"]');
    // preventScroll: o campo está no cabeçalho fixo; focar nele não deve
    // "puxar" a página de volta para o topo
    if (n) n.focus({ preventScroll: true });
    if (kind === "list") showNewItems([newId]);
    else window.scrollTo(0, 0);
  }
  function findItem(arr, id) {
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return i;
    return -1;
  }

  $app.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el || el.disabled) return;
    var act = el.getAttribute("data-act"),
      id = el.getAttribute("data-id"),
      v = el.getAttribute("data-v");
    if (act === "tab") {
      S.tab = v;
      render();
    } else if (act === "new-list") {
      newListDialog();
    } else if (act === "new-tpl") {
      // Como no protótipo: primeiro pergunta o nome, depois abre o modelo
      promptDialog("Nome do novo modelo", "", "Criar").then(function (nome) {
        if (!nome) return;
        var nid = uid(),
          now = Date.now();
        S.templates[nid] = {
          name: nome.slice(0, 120),
          createdAt: now,
          updatedAt: now,
          items: [],
        };
        markDirty("templates", nid);
        S.view = "tpl";
        S.openId = nid;
        render();
        window.scrollTo(0, 0);
        var f = $app.querySelector('[data-add="tpl"]');
        if (f) f.focus();
      });
    } else if (act === "open-list") {
      S.view = "list";
      S.openId = id;
      S.filter = "todo";
      S.editItems = false;
      render();
      window.scrollTo(0, 0);
    } else if (act === "open-tpl") {
      S.view = "tpl";
      S.openId = id;
      render();
      window.scrollTo(0, 0);
    } else if (act === "back") {
      S.tab = S.view === "tpl" ? "templates" : "lists";
      S.view = "home";
      S.editItems = false;
      render();
      window.scrollTo(0, 0);
    } else if (act === "list-menu") {
      listMenu();
    } else if (act === "tpl-menu") {
      tplMenu();
    } else if (act === "filter") {
      S.filter = v;
      render();
    } else if (act === "rename-list") {
      renameList(id || S.openId);
    } else if (act === "del-list") {
      deleteList(id || S.openId);
    } else if (act === "sort") {
      toggleSort();
    } else if (act === "theme") {
      toggleTheme();
    } else if (act === "drawer") {
      openDrawer();
    } else if (act === "list-more") {
      listMoreMenu(id);
    } else if (act === "rename-tpl") {
      renameTpl(id || S.openId);
    } else if (act === "del-tpl") {
      deleteTpl(id || S.openId);
    } else if (act === "del-done") {
      deleteDoneLists();
    } else if (act === "edit-items") {
      S.editItems = !S.editItems;
      render();
    } else if (act === "toggle") {
      if (S.readOnly) return;
      var l = S.lists[S.openId],
        i = findItem(l.items, id);
      if (i < 0) return;
      moveItem(id, !l.items[i].done, el.closest(".row"));
    } else if (act === "qty-inc" || act === "qty-dec") {
      if (S.readOnly) return;
      var lq = S.lists[S.openId],
        iq = findItem(lq.items, id);
      if (iq < 0) return;
      var itq = lq.items[iq],
        fq = el.getAttribute("data-f"),
        cur = qnum(itq[fq]) || 0,
        nv = Math.max(0, act === "qty-inc" ? cur + 1 : cur - 1);
      nv = Math.round(nv * 100) / 100; // evita 1.4999999 com decimais
      // "Pegar" em 0 volta a ficar vazio (–); "Casa" guarda o 0 ("não tenho")
      itq[fq] = fq === "get" && nv === 0 ? "" : String(nv).replace(".", ",");
      markDirty("lists", S.openId);
      var rowq = el.closest(".row"),
        inpq = rowq && rowq.querySelector('.qty[data-f="' + fq + '"]');
      if (inpq) inpq.value = itq[fq];
      if (rowq) rowq.classList.toggle("pick", isPick(itq) && !itq.done);
      updateProgress();
    } else if (act === "del-item") {
      var l2 = S.lists[S.openId],
        j = findItem(l2.items, id);
      if (j < 0) return;
      confirmItemDelete(l2.items[j].name).then(function (ok) {
        var k2 = findItem(l2.items, id); // procura de novo: a lista pode ter mudado
        if (!ok || k2 < 0) return;
        l2.items.splice(k2, 1);
        markDirty("lists", S.openId);
        render();
      });
    } else if (act === "add-list") {
      addFromInput("list");
    } else if (act === "add-tpl") {
      addFromInput("tpl");
    } else if (act === "cats-list") {
      categoryDialog("list");
    } else if (act === "cats-tpl") {
      categoryDialog("tpl");
    } else if (act === "tpl-up" || act === "tpl-down") {
      var t = S.templates[S.openId],
        k = findItem(t.items, id),
        to = act === "tpl-up" ? k - 1 : k + 1;
      if (k < 0 || to < 0 || to >= t.items.length) return;
      var tmp = t.items[k];
      t.items[k] = t.items[to];
      t.items[to] = tmp;
      markDirty("templates", S.openId);
      render();
      var b = $app.querySelector(
        '[data-act="' + act + '"][data-id="' + id + '"]',
      );
      if (b && !b.disabled) b.focus();
    } else if (act === "tpl-del") {
      var t2 = S.templates[S.openId],
        q = findItem(t2.items, id);
      if (q < 0) return;
      confirmItemDelete(t2.items[q].name).then(function (ok) {
        var q2 = findItem(t2.items, id);
        if (!ok || q2 < 0) return;
        t2.items.splice(q2, 1);
        markDirty("templates", S.openId);
        render();
      });
    } else if (act === "bulk-add") {
      bulkDialog();
    } else if (act === "add-common") {
      var t3 = S.templates[S.openId];
      addNames(t3, COMMON);
      markDirty("templates", S.openId);
      render();
    } else if (act === "gen-from-tpl") {
      newListDialog(S.openId);
    }
  });
  $app.addEventListener("input", function (e) {
    var el = e.target,
      f = el.getAttribute("data-f");
    if (!f || S.readOnly) return;
    var id = el.getAttribute("data-id");
    if (f === "have" || f === "get" || f === "iname") {
      var l = S.lists[S.openId],
        i = findItem(l.items, id);
      if (i < 0) return;
      var it = l.items[i];
      if (f === "have") it.have = el.value.slice(0, 20);
      else if (f === "get") {
        it.get = el.value.slice(0, 20);
        var row = el.closest(".row");
        if (row) row.classList.toggle("pick", isPick(it) && !it.done);
        updateProgress();
      } else it.name = el.value.slice(0, 200);
      markDirty("lists", S.openId);
    } else if (f === "tname") {
      var t = S.templates[S.openId],
        j = findItem(t.items, id);
      if (j < 0) return;
      t.items[j].name = el.value.slice(0, 200);
      markDirty("templates", S.openId);
    } else if (f === "tpl-name") {
      S.templates[S.openId].name = el.value.slice(0, 120);
      markDirty("templates", S.openId);
    }
  });
  $app.addEventListener("keydown", function (e) {
    var el = e.target;
    if (
      e.key === "Enter" &&
      (el.classList.contains("card") || el.classList.contains("hrow"))
    ) {
      e.preventDefault();
      el.click();
    } else if (e.key === "Enter" && el.hasAttribute("data-add")) {
      e.preventDefault();
      addFromInput(el.getAttribute("data-add"));
    } else if (e.key === "Enter" && el.classList.contains("qty")) {
      e.preventDefault();
      var all = [].slice.call(
          $app.querySelectorAll(
            '.qty[data-f="' + el.getAttribute("data-f") + '"]',
          ),
        ),
        i = all.indexOf(el);
      if (all[i + 1]) all[i + 1].focus();
      else el.blur();
    }
  });
  $app.addEventListener("focusin", function (e) {
    if (e.target.classList && e.target.classList.contains("qty")) {
      try {
        e.target.select();
      } catch (x) {}
    }
  });
  $app.addEventListener("change", function (e) {
    // on leaving the template name field, never keep it empty
    if (
      e.target.getAttribute("data-f") === "tpl-name" &&
      !e.target.value.trim() &&
      S.templates[S.openId]
    ) {
      S.templates[S.openId].name = "Modelo";
      markDirty("templates", S.openId);
    }
  });

  init();
})();
