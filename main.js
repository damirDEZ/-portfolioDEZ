/* Собирает сайт из content.js, переключает язык и раскрывает карточки.
   Тексты о тебе правятся в content.js; здесь — только надписи интерфейса. */
{
  const S = window.SITE || {};
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const href = (u) => (u && !/^\s*(javascript|data|vbscript):/i.test(u) ? esc(String(u).trim()) : "");
  const ext = (u) => (/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "");
  const mailHtml = (m) => esc(m).replace("@", "<wbr>@"); // перенос перед @, а не посреди адреса

  /* ================= Надписи интерфейса ================= */
  const UI = {
    ru: {
      title: "портфолио",
      draft: "Черновик: тексты и работы — примеры. Замени их в файле content.js и поставь draft: false.",
      works: "Работы", about: "Обо мне", experience: "Опыт", contact: "Контакты",
      open: "открыть", close: "Закрыть", write: "Написать",
      worksSub: "Продукты, видео и проекты, над которыми работаю сейчас.",
      expSub: "Где и чем занимался.",
      skills: "Умею", tools: "Инструменты",
      live: "Работает", wip: "В работе", done: "Готово", dev: "В разработке", jump: "Разделы",
      instead: "вместо", free: "бесплатно · открытый код", view: "Смотреть крупно",
      openSite: "Открыть сайт", code: "Код на GitHub",
      still: "Кадр", prev: "Предыдущий кадр", next: "Следующий кадр",
      copy: "Скопировать почту", copied: "Скопировано ✓",
      noMail: "Мои контакты", empty: "Скоро здесь появятся работы.", photo: "Здесь будет твоё фото",
      proj: { one: "проект", few: "проекта", many: "проектов", other: "проекта" },
      vid: { other: "видео" },
      yrs: { one: "год", few: "года", many: "лет", other: "года" },
    },
    en: {
      title: "portfolio",
      draft: "Draft: texts and projects are examples. Replace them in content.js and set draft: false.",
      works: "Work", about: "About", experience: "Experience", contact: "Contact",
      open: "open", close: "Close", write: "Email me",
      worksSub: "Products, videos and projects I'm working on right now.",
      expSub: "Where I've worked and what I did.",
      skills: "Skills", tools: "Tools",
      live: "Live", wip: "In progress", done: "Done", dev: "In development", jump: "Sections",
      instead: "instead of", free: "free · open source", view: "View larger",
      openSite: "Open website", code: "Code on GitHub",
      still: "Still", prev: "Previous image", next: "Next image",
      copy: "Copy email", copied: "Copied ✓",
      noMail: "My contacts", empty: "Projects coming soon.", photo: "Your photo goes here",
      proj: { one: "project", other: "projects" },
      vid: { one: "video", other: "videos" },
      yrs: { one: "year old", other: "years old" },
    },
    uk: {
      title: "портфоліо",
      draft: "Чернетка: тексти й роботи — приклади. Заміни їх у файлі content.js і постав draft: false.",
      works: "Роботи", about: "Про мене", experience: "Досвід", contact: "Контакти",
      open: "відкрити", close: "Закрити", write: "Написати",
      worksSub: "Продукти, відео та проєкти, над якими працюю зараз.",
      expSub: "Де і чим займався.",
      skills: "Вмію", tools: "Інструменти",
      live: "Працює", wip: "У роботі", done: "Готово", dev: "У розробці", jump: "Розділи",
      instead: "замість", free: "безкоштовно · відкритий код", view: "Дивитися крупно",
      openSite: "Відкрити сайт", code: "Код на GitHub",
      still: "Кадр", prev: "Попередній кадр", next: "Наступний кадр",
      copy: "Скопіювати пошту", copied: "Скопійовано ✓",
      noMail: "Мої контакти", empty: "Незабаром тут з'являться роботи.", photo: "Тут буде твоє фото",
      proj: { one: "проєкт", few: "проєкти", many: "проєктів", other: "проєкту" },
      vid: { other: "відео" },
      yrs: { one: "рік", few: "роки", many: "років", other: "року" },
    },
  };
  const LANGS = Object.keys(UI);

  /* язык: сохранённый выбор → язык браузера → английский */
  const store = {
    get: () => { try { return localStorage.getItem("lang"); } catch { return null; } },
    set: (v) => { try { localStorage.setItem("lang", v); } catch {} },
  };
  const fromBrowser = (navigator.languages || [navigator.language || ""])
    .map((l) => String(l).slice(0, 2).toLowerCase())
    .find((l) => LANGS.includes(l));
  let lang = LANGS.includes(store.get()) ? store.get() : fromBrowser || "en";
  let L = UI[lang];

  /* значение из content.js: строка (для всех языков) или { ru, en, uk } */
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.ru ?? v.en ?? "" : v ?? "");
  const list = (v) => { const x = t(v); return (Array.isArray(x) ? x : x ? [x] : []).map(t); };
  const set = (sel, v) => { const el = $(sel); if (el) el.textContent = t(v); };
  const count = (n, k = "proj") => `${n} ${L[k][new Intl.PluralRules(lang).select(n)] || L[k].other}`;

  const W = S.works || {};
  const P = W.products || {}, M = W.media || {}, X = W.models || {}, D = W.dev || {};
  const products = P.items || [];
  const groups = M.groups || [];
  const models = X.items || [];
  const devs = D.items || [];
  const videoCount = groups.reduce((n, g) => n + (g.videos || []).length, 0);
  /* "имя" → assets/media/папка/имя.расширение; путь с "/" остаётся как есть */
  const path = (v, dir, ext) => { v = String(t(v) || ""); return v && !v.includes("/") ? `assets/media/${dir}/${v}.${ext}` : v; };
  const media = (v, dir, ext) => href(path(v, dir, ext));
  const exp = S.experience || [];
  const A = S.about || {};
  const C = S.contacts || {};

  const site = (w, i, cls) => {
    const img = href(t(w.image));
    return `<div class="${cls} v${i % 3}"><div class="bar"><i></i><i></i><i></i></div>` +
      (img
        ? `<img src="${img}" alt="" loading="lazy">`
        : `<div class="screen"><strong>${esc(t(w.title))}</strong><u></u><u></u><em></em></div>`) +
      `</div>`;
  };
  const tagList = (v) => { const x = list(v).map((s) => `<li>${esc(s)}</li>`).join(""); return x ? `<ul class="tags">${x}</ul>` : ""; };
  const pill = (st) => `<span class="pill ${esc(st)}">${esc(L[st] || L.done)}</span>`;

  /* галереи для просмотра фото: [{ title, srcs: [] }] */
  let galleries = [];
  const photoGrid = (names, title, layout) => {
    const srcs = (t(names) || []).map((n) => media(n, "img", "jpg")).filter(Boolean);
    if (!srcs.length) return "";
    const g = galleries.push({ title: t(title), srcs }) - 1;
    return `<ul class="pgrid${layout ? ` ${esc(layout)}` : ""}">${srcs
      .map((src, i) => `<li><button type="button" class="ph" data-g="${g}" data-i="${i}" aria-label="${esc(t(title))} — ${esc(L.still)} ${i + 1}"><img src="${src}" alt="" loading="lazy"></button></li>`)
      .join("")}</ul>`;
  };
  const vidItem = (v) => {
    const src = media(v.video, "video", "mp4");
    if (!src) return "";
    const poster = v.poster ? media(v.poster, "poster", "jpg") : media(v.video, "poster", "jpg");
    const title = t(v.title);
    return `<li class="vid">
      <video src="${src}" poster="${poster}" controls playsinline preload="none" aria-label="${esc(title)}"></video>
      <p class="v-cap"><b>${esc(title)}</b>${v.time ? `<span>${esc(t(v.time))}</span>` : ""}</p>
      ${t(v.text) ? `<p class="v-text">${esc(t(v.text))}</p>` : ""}
    </li>`;
  };
  const secHead = (id, sec, n) =>
    `<div class="sec-head"><h3 class="sec-title" id="${id}-h" tabindex="-1">${esc(t(sec.title))}</h3><span class="sec-n">${n}</span></div>` +
    (t(sec.sub) ? `<p class="sec-sub">${esc(t(sec.sub))}</p>` : "");

  /* ================= Сборка страницы на текущем языке ================= */
  const render = () => {
    L = UI[lang];
    const name = t(S.name);

    document.documentElement.lang = lang;
    if (name) document.title = `${name} — ${L.title}`;
    $$("[data-i18n]").forEach((el) => { el.textContent = L[el.dataset.i18n] ?? ""; });
    $$("[data-open]").forEach((a) => a.setAttribute("aria-label", `${L[a.dataset.open]} — ${L.open}`));
    $$(".close").forEach((b) => b.setAttribute("aria-label", L.close));
    $$(".langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $("#draft").hidden = !S.draft;

    /* --- главная --- */
    /* имя: фамилия с возрастом не переносится, размер шрифта — по самому длинному слову */
    const words = String(name).trim().split(/\s+/);
    const age = Number(S.age) > 0 ? Math.floor(Number(S.age)) : 0;
    const last = words.pop() || "";
    const h1 = $("#h-name");
    h1.innerHTML = (words.length ? `${esc(words.join(" "))} ` : "") +
      `<span class="nw">${esc(last)}${age ? `<sup class="age" aria-hidden="true">${age}</sup>` : ""}</span>` +
      (age ? `<span class="sr-only">, ${esc(count(age, "yrs"))}</span>` : "");
    h1.style.setProperty("--len", Math.max(...String(name).split(/\s+/).map((w) => w.length), 1) + (age ? 1 : 0));
    set("#h-status", S.status);
    set("#h-role", S.role);
    set("#h-intro", S.intro);
    set("#f-name", `© ${new Date().getFullYear()} ${name}`);
    set("#f-loc", S.location);

    const photo = href(t(S.photo)), nick = t(S.nickname);
    $("#photo").classList.toggle("nick", !photo && !!nick);
    $("#photo").innerHTML = photo
      ? `<img src="${photo}" alt="${esc(name)}">`
      : nick
      ? `<span class="nick-text" data-text="${esc(nick)}">${esc(nick)}</span>`
      : `<img src="assets/portrait-placeholder.svg" alt="">${S.draft ? `<figcaption>${esc(L.photo)}</figcaption>` : ""}`;

    /* «Работы» на главной: продукты и игра — как иконки приложений в телефоне */
    const apps = [...products, ...devs.slice(0, 1)].map((w) => {
      const name = t(w.title), icon = href(t(w.icon)), logo = href(t(w.logo));
      const face = icon
        ? `<span class="ico full"><img src="${icon}" alt=""></span>`
        : logo
        ? `<span class="ico logo"><img src="${logo}" alt=""></span>`
        : `<span class="ico word"><svg viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6h11l3-5 4 10 4-8 2 3h16"/></svg><b>${esc(name)}</b></span>`;
      return `<li class="app">${face}<span class="app-name">${esc(name)}</span></li>`;
    });
    $("#t-stack").innerHTML = apps.length ? `<ul class="dock">${apps.join("")}</ul>` : "";
    const sum = [products.length && count(products.length), videoCount && count(videoCount, "vid")].filter(Boolean);
    set("#t-works", sum.length ? sum.join(" · ") : L.empty);
    set("#t-about", A.lead);
    $("#t-exp").innerHTML = exp
      .slice(0, 3)
      .map((x) => `<li><span>${esc(t(x.period))}</span><b>${esc(t(x.role))}<small>${esc(t(x.place))}</small></b></li>`)
      .join("");
    if (C.email) $("#t-mail").innerHTML = mailHtml(C.email);
    else set("#t-mail", L.noMail);

    /* --- работы: продукты, видео и фото, 3D, в разработке --- */
    galleries = [];
    const secs = [];

    if (products.length) {
      const cards = products.map((w, i) => {
        const title = t(w.title);
        const url = href(t(w.url)), repo = href(t(w.repo));
        const main = url || repo;
        const img = href(t(w.image)), logo = href(t(w.logo));
        const domain = url ? url.replace(/^https?:\/\//i, "").replace(/\/$/, "") : "";
        const visual = logo
          ? `<img class="logo" src="${logo}" alt="${esc(title)}" loading="lazy">${domain ? `<span class="domain">${domain}</span>` : ""}`
          : img ? `<img src="${img}" alt="${esc(title)}" loading="lazy">` : site(w, i, "site");
        const cls = logo ? "shot brand" : "shot";
        const shot = main
          ? `<a class="${cls}" href="${main}"${ext(main)} tabindex="-1" aria-hidden="true">${visual}</a>`
          : `<div class="${cls}" aria-hidden="true">${visual}</div>`;
        const links = [
          url && `<a href="${url}"${ext(url)}>${esc(L.openSite)} ↗</a>`,
          repo && `<a href="${repo}"${ext(repo)}>${esc(L.code)} ↗</a>`,
        ].filter(Boolean).join("");
        /* 2 колонки: при нечётном числе первая карточка во всю ширину — без дыр в сетке */
        const wide = i === 0 && products.length % 2 ? " wide" : "";
        return `<article class="work${wide}">
          ${shot}
          <div class="w-body">
            <div class="w-title"><h4>${esc(title)}</h4><span class="year">${esc(t(w.year))}</span></div>
            <p class="w-desc">${esc(t(w.description))}</p>
          </div>
          <div class="w-foot">${pill(w.status || "done")}${tagList(w.tags)}</div>
          ${links ? `<div class="links">${links}</div>` : ""}
        </article>`;
      });
      secs.push({ id: "products", sec: P, n: products.length, html: `<div class="works-grid">${cards.join("")}</div>` });
    }

    if (groups.length) {
      const html = groups.map((g) => {
        const vids = g.videos || [];
        const tall = vids.filter((v) => v.tall).map(vidItem).join("");
        const wide = vids.filter((v) => !v.tall).map(vidItem).join("");
        return `<article class="group">
          <div class="g-head">
            <div><h4>${esc(t(g.title))}</h4>${t(g.meta) ? `<p class="g-meta">${esc(t(g.meta))}</p>` : ""}</div>
          </div>
          ${t(g.text) ? `<p class="g-text">${esc(t(g.text))}</p>` : ""}
          ${tall ? `<ul class="vgrid tall">${tall}</ul>` : ""}
          ${wide ? `<ul class="vgrid">${wide}</ul>` : ""}
          ${photoGrid(g.photos, g.title, g.layout)}
        </article>`;
      });
      secs.push({ id: "media", sec: M, n: videoCount || groups.length, html: `<div class="groups">${html.join("")}</div>` });
    }

    const shown = models.filter((m) => path(m.image, "3d", "jpg"));
    if (shown.length) {
      const g = galleries.push({ title: t(X.title), srcs: shown.map((m) => media(m.image, "3d", "jpg")) }) - 1;
      const html = shown.map((m, i) => `<li class="model">
          <button type="button" class="ph" data-g="${g}" data-i="${i}" aria-label="${esc(t(m.title))} — ${esc(L.view)}"><img src="${media(m.image, "3d", "jpg")}" alt="" loading="lazy"></button>
          <h4>${esc(t(m.title))}</h4>
          ${t(m.text) ? `<p>${esc(t(m.text))}</p>` : ""}
        </li>`);
      secs.push({ id: "models", sec: X, n: shown.length, html: `<ul class="mgrid">${html.join("")}</ul>` });
    }

    if (devs.length) {
      const html = devs.map((d) => {
        const url = href(t(d.url));
        return `<article class="group dev">
          <div class="g-head">
            <div><h4>${esc(t(d.title))}</h4>${t(d.note) ? `<p class="g-meta">${esc(t(d.note))}</p>` : ""}</div>
            ${pill(d.status || "dev")}
          </div>
          <p class="g-text">${esc(t(d.description))}</p>
          ${tagList(d.tags)}
          ${photoGrid(d.photos, d.title, d.layout)}
          ${url ? `<div class="links"><a href="${url}"${ext(url)}>${esc(L.openSite)} ↗</a></div>` : ""}
        </article>`;
      });
      secs.push({ id: "dev", sec: D, n: devs.length, html: `<div class="groups">${html.join("")}</div>` });
    }

    $("#works-body").innerHTML =
      secs.map((x) => `<section class="w-sec" id="sec-${x.id}" aria-labelledby="sec-${x.id}-h">${secHead(`sec-${x.id}`, x.sec, x.n)}${x.html}</section>`).join("") ||
      `<p class="p-sub">${esc(L.empty)}</p>`;
    const jump = $("#jump");
    jump.setAttribute("aria-label", L.jump);
    jump.innerHTML = secs.length > 1
      ? secs.map((x) => `<a href="#works" data-jump="sec-${x.id}">${esc(t(x.sec.title))}<small>${x.n}</small></a>`).join("")
      : "";

    /* --- обо мне --- */
    set("#a-lead", A.lead);
    $("#a-text").innerHTML = list(A.text).map((p) => `<p>${esc(p)}</p>`).join("");
    $("#a-skills").innerHTML = list(A.skills).map((s) => `<li>${esc(s)}</li>`).join("");
    $("#a-tools").innerHTML = list(A.tools).map((s) => `<li>${esc(s)}</li>`).join("");
    ["#a-skills", "#a-tools"].forEach((id) => { $(id).closest(".box").hidden = !$(id).children.length; });
    const K = A.artcraft || {}, crafts = K.apps || [];
    $("#a-craft").hidden = !t(K.title);
    set("#a-craft-h", K.title);
    set("#a-craft-badge", L.free);
    set("#a-craft-text", K.text);
    $("#a-apps").innerHTML = crafts
      .map((a) => `<li><span class="mono" aria-hidden="true">${esc(t(a.mono) || String(t(a.name)).slice(0, 2))}</span><b>${esc(t(a.name))}</b><span class="does">${esc(t(a.does))}</span>${t(a.like) ? `<small>${esc(L.instead)} ${esc(t(a.like))}</small>` : ""}</li>`)
      .join("");

    /* --- опыт --- */
    $("#exp").innerHTML = exp
      .map((x) => {
        const points = list(x.points);
        return `<li>
          <span class="period">${esc(t(x.period))}</span>
          <h3>${esc(t(x.role))}<span class="place">${esc(t(x.place))}</span></h3>
          <div class="x-body">
            ${t(x.text) ? `<p>${esc(t(x.text))}</p>` : ""}
            ${points.length ? `<ul class="points">${points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          </div>
        </li>`;
      })
      .join("");

    /* --- контакты --- */
    set("#c-note", C.note);
    const mail = $("#mail");
    mail.hidden = $("#copy").hidden = !C.email;
    if (C.email) {
      mail.innerHTML = mailHtml(C.email);
      mail.href = `mailto:${C.email}`;
    }
    $("#socials").innerHTML = (C.links || [])
      .filter((l) => href(t(l.url)))
      .map((l) => { const u = href(t(l.url)); return `<li><a href="${u}"${ext(u)}><b>${esc(t(l.label))}</b><span>${esc(t(l.text))} ↗</span></a></li>`; })
      .join("");
  };

  /* ================= События ================= */
  const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

  /* переход к разделу внутри «Работ» */
  $("#jump").addEventListener("click", (e) => {
    const a = e.target.closest("[data-jump]");
    if (!a) return;
    e.preventDefault();
    const sec = document.getElementById(a.dataset.jump);
    sec?.scrollIntoView({ behavior: smooth(), block: "start" });
    sec?.querySelector(".sec-title")?.focus({ preventScroll: true });
  });

  $("#works-body").addEventListener("click", (e) => {
    const ph = e.target.closest(".ph");
    if (ph) lbOpen(+ph.dataset.g, +ph.dataset.i, ph);
  });

  /* играет только один ролик */
  document.addEventListener("play", (e) => {
    $$("video").forEach((v) => { if (v !== e.target) v.pause(); });
  }, true);

  /* ---------- просмотр фото ---------- */
  const lb = $("#lb");
  let lbG = 0, lbI = 0, lbFrom = null;
  const lbShow = () => {
    const g = galleries[lbG];
    if (!g) return;
    lbI = (lbI + g.srcs.length) % g.srcs.length;
    $("#lb-img").src = g.srcs[lbI];
    $("#lb-img").alt = `${g.title} — ${L.still} ${lbI + 1}`;
    $("#lb-cap").textContent = `${g.title} · ${lbI + 1} / ${g.srcs.length}`;
    $("#lb-prev").hidden = $("#lb-next").hidden = g.srcs.length < 2;
  };
  const lbOpen = (g, i, from) => {
    lbG = g; lbI = i; lbFrom = from;
    lb.setAttribute("aria-label", galleries[g]?.title || "");
    $("#lb-x").setAttribute("aria-label", L.close);
    $("#lb-prev").setAttribute("aria-label", L.prev);
    $("#lb-next").setAttribute("aria-label", L.next);
    lbShow();
    lb.hidden = false;
    if (cur) cur.panel.inert = true;
    $("#lb-x").focus({ preventScroll: true });
  };
  const lbClose = () => {
    lb.hidden = true;
    if (cur) cur.panel.inert = false;
    lbFrom?.focus({ preventScroll: true });
  };
  $("#lb-x").addEventListener("click", lbClose);
  $("#lb-prev").addEventListener("click", () => { lbI--; lbShow(); });
  $("#lb-next").addEventListener("click", () => { lbI++; lbShow(); });
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-fig")) lbClose(); });

  const copy = $("#copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(C.email);
      copy.textContent = L.copied;
    } catch {
      copy.textContent = C.email;
    }
    setTimeout(() => { copy.textContent = L.copy; }, 2000);
  });

  $(".langs").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-lang]");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store.set(lang);
    render();
  });

  /* ================= Раскрытие карточек ================= */
  const ids = ["works", "about", "experience", "contact"];
  const home = $("#home");
  const foot = $("#foot");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const FULL = "inset(0px 0px 0px 0px round 0px)";
  const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
  let cur = null;        // открытая карточка
  let pushed = false;    // открыта кликом (есть запись в истории) или прямой ссылкой

  /* clip-path с формой карточки — из неё панель «вырастает» и в неё же сворачивается */
  const clipOf = (el) => {
    const r = el.getBoundingClientRect();
    const W = innerWidth, H = innerHeight;
    return `inset(${Math.max(0, r.top)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px round 28px)`;
  };
  const motion = (card) => card && !still.matches && typeof Element.prototype.animate === "function";

  const open = (id, animate) => {
    const panel = $(`#p-${id}`);
    const card = document.querySelector(`[data-open="${id}"]`);
    if (!panel) return;
    if (cur) shut(false);
    cur = { panel, card };
    panel.hidden = false;
    panel.scrollTop = 0;
    document.body.classList.add("lock");
    home.inert = foot.inert = true;
    if (animate && motion(card)) {
      panel.animate([{ clipPath: clipOf(card) }, { clipPath: FULL }], { duration: 560, easing: EASE });
      panel.querySelector(".p-in").animate(
        [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }],
        { duration: 420, delay: 180, easing: "ease-out", fill: "backwards" }
      );
    }
    panel.querySelector(".close").focus({ preventScroll: true });
  };

  const shut = (animate) => {
    if (!cur) return;
    const { panel, card } = cur;
    cur = null;
    panel.querySelectorAll("video").forEach((v) => v.pause());
    document.body.classList.remove("lock");
    home.inert = foot.inert = false;
    if (animate && motion(card)) {
      const a = panel.animate([{ clipPath: FULL }, { clipPath: clipOf(card) }], { duration: 440, easing: EASE });
      a.onfinish = () => { if (cur?.panel !== panel) panel.hidden = true; };
    } else panel.hidden = true;
    card?.focus({ preventScroll: true });
  };

  const route = (animate) => {
    const id = location.hash.slice(1);
    if (ids.includes(id)) {
      if (cur?.panel.id !== `p-${id}`) open(id, animate);
    } else if (cur) shut(animate);
  };

  const close = () => {
    if (pushed && ids.includes(location.hash.slice(1))) history.back();
    else {
      history.replaceState(null, "", location.pathname + location.search);
      shut(true);
    }
  };

  addEventListener("hashchange", () => { pushed = true; route(true); });
  $$(".close").forEach((b) => b.addEventListener("click", close));
  addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") lbClose();
      else if (e.key === "ArrowLeft") { lbI--; lbShow(); }
      else if (e.key === "ArrowRight") { lbI++; lbShow(); }
      else if (e.key === "Tab") { /* фокус не уходит из просмотра */
        const f = [...lb.querySelectorAll("button:not([hidden])")];
        const k = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
      return;
    }
    if (e.key === "Escape" && cur) close();
  });

  render();
  route(false);
}
