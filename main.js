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
      worksSub: "Сайты и проекты — готовые и те, над которыми работаю сейчас.",
      expSub: "Где и чем занимался.",
      skills: "Умею", tools: "Инструменты",
      all: "Все", wip: "В работе", done: "Готово", inWork: "в работе", filter: "Фильтр работ",
      openSite: "Открыть сайт", code: "Код на GitHub",
      copy: "Скопировать почту", copied: "Скопировано ✓",
      noMail: "Мои контакты", empty: "Скоро здесь появятся работы.", photo: "Здесь будет твоё фото",
      proj: { one: "проект", few: "проекта", many: "проектов", other: "проекта" },
    },
    en: {
      title: "portfolio",
      draft: "Draft: texts and projects are examples. Replace them in content.js and set draft: false.",
      works: "Work", about: "About", experience: "Experience", contact: "Contact",
      open: "open", close: "Close", write: "Email me",
      worksSub: "Websites and projects — finished ones and what I'm working on now.",
      expSub: "Where I've worked and what I did.",
      skills: "Skills", tools: "Tools",
      all: "All", wip: "In progress", done: "Done", inWork: "in progress", filter: "Filter projects",
      openSite: "Open website", code: "Code on GitHub",
      copy: "Copy email", copied: "Copied ✓",
      noMail: "My contacts", empty: "Projects coming soon.", photo: "Your photo goes here",
      proj: { one: "project", other: "projects" },
    },
    uk: {
      title: "портфоліо",
      draft: "Чернетка: тексти й роботи — приклади. Заміни їх у файлі content.js і постав draft: false.",
      works: "Роботи", about: "Про мене", experience: "Досвід", contact: "Контакти",
      open: "відкрити", close: "Закрити", write: "Написати",
      worksSub: "Сайти та проєкти — готові й ті, над якими працюю зараз.",
      expSub: "Де і чим займався.",
      skills: "Вмію", tools: "Інструменти",
      all: "Усі", wip: "У роботі", done: "Готово", inWork: "у роботі", filter: "Фільтр робіт",
      openSite: "Відкрити сайт", code: "Код на GitHub",
      copy: "Скопіювати пошту", copied: "Скопійовано ✓",
      noMail: "Мої контакти", empty: "Незабаром тут з'являться роботи.", photo: "Тут буде твоє фото",
      proj: { one: "проєкт", few: "проєкти", many: "проєктів", other: "проєкту" },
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
  const count = (n) => `${n} ${L.proj[new Intl.PluralRules(lang).select(n)] || L.proj.other}`;

  const works = S.works || [];
  const exp = S.experience || [];
  const A = S.about || {};
  const C = S.contacts || {};

  const site = (w, i, cls) =>
    `<div class="${cls} v${i % 3}"><div class="bar"><i></i><i></i><i></i></div>` +
    `<div class="screen"><strong>${esc(t(w.title))}</strong><u></u><u></u><em></em></div></div>`;

  let filters = [];
  let cards = [];
  const show = (f) => {
    cards.forEach((c, i) => { c.hidden = !f.test(works[i]); c.classList.remove("wide"); });
    const vis = cards.filter((c) => !c.hidden);
    /* 2 колонки: при нечётном числе первая карточка во всю ширину — без дыр в сетке */
    if (vis.length % 2) vis[0].classList.add("wide");
  };

  /* ================= Сборка страницы на текущем языке ================= */
  const render = () => {
    L = UI[lang];
    const name = t(S.name);
    const wipCount = works.filter((w) => w.status === "wip").length;

    document.documentElement.lang = lang;
    if (name) document.title = `${name} — ${L.title}`;
    $$("[data-i18n]").forEach((el) => { el.textContent = L[el.dataset.i18n] ?? ""; });
    $$("[data-open]").forEach((a) => a.setAttribute("aria-label", `${L[a.dataset.open]} — ${L.open}`));
    $$(".close").forEach((b) => b.setAttribute("aria-label", L.close));
    $$(".langs button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $("#draft").hidden = !S.draft;

    /* --- главная --- */
    set("#h-name", name);
    set("#h-status", S.status);
    set("#h-role", S.role);
    set("#h-intro", S.intro);
    set("#f-name", `© ${new Date().getFullYear()} ${name}`);
    set("#f-loc", S.location);

    const photo = href(t(S.photo));
    $("#photo").innerHTML = photo
      ? `<img src="${photo}" alt="${esc(name)}">`
      : `<img src="assets/portrait-placeholder.svg" alt="">${S.draft ? `<figcaption>${esc(L.photo)}</figcaption>` : ""}`;

    /* веер из первых работ; первая работа лежит сверху */
    const order = works.length >= 3 ? [1, 2, 0] : works.length === 2 ? [1, 0] : [0];
    $("#t-stack").innerHTML = order.filter((i) => works[i]).map((i) => site(works[i], i, "mini")).join("");
    set("#t-works", works.length ? `${count(works.length)}${wipCount ? ` · ${wipCount} ${L.inWork}` : ""}` : L.empty);
    set("#t-about", A.lead);
    $("#t-exp").innerHTML = exp
      .slice(0, 3)
      .map((x) => `<li><span>${esc(t(x.period))}</span><b>${esc(t(x.role))}<small>${esc(t(x.place))}</small></b></li>`)
      .join("");
    if (C.email) $("#t-mail").innerHTML = mailHtml(C.email);
    else set("#t-mail", L.noMail);

    /* --- работы --- */
    $("#works-grid").innerHTML =
      works
        .map((w, i) => {
          const wip = w.status === "wip";
          const title = t(w.title);
          const url = href(t(w.url)), repo = href(t(w.repo)), img = href(t(w.image));
          const main = url || repo;
          const visual = img ? `<img src="${img}" alt="${esc(title)}" loading="lazy">` : site(w, i, "site");
          const shot = main
            ? `<a class="shot" href="${main}"${ext(main)} tabindex="-1" aria-hidden="true">${visual}</a>`
            : `<div class="shot" aria-hidden="true">${visual}</div>`;
          const links = [
            url && `<a href="${url}"${ext(url)}>${esc(L.openSite)} ↗</a>`,
            repo && `<a href="${repo}"${ext(repo)}>${esc(L.code)} ↗</a>`,
          ].filter(Boolean).join("");
          const tags = list(w.tags).map((x) => `<li>${esc(x)}</li>`).join("");
          return `<article class="work">
            ${shot}
            <div class="w-body">
              <div class="w-title"><h3>${esc(title)}</h3><span class="year">${esc(t(w.year))}</span></div>
              <p class="w-desc">${esc(t(w.description))}</p>
            </div>
            <div class="w-foot">
              <span class="pill ${wip ? "wip" : ""}">${esc(wip ? L.wip : L.done)}</span>
              ${tags ? `<ul class="tags">${tags}</ul>` : ""}
            </div>
            ${links ? `<div class="links">${links}</div>` : ""}
          </article>`;
        })
        .join("") || `<p class="p-sub">${esc(L.empty)}</p>`;

    /* фильтры: Все · разделы · В работе */
    const cats = [...new Set(works.map((w) => t(w.category)).filter(Boolean))];
    filters = [
      { label: L.all, test: () => true },
      ...cats.map((c) => ({ label: c, test: (w) => t(w.category) === c })),
      { label: L.wip, test: (w) => w.status === "wip" },
    ].filter((f, i) => i === 0 || works.some(f.test));
    const fbox = $("#filters");
    fbox.setAttribute("aria-label", L.filter);
    fbox.innerHTML =
      works.length > 1
        ? filters
            .map((f, i) => `<button type="button" id="filter-${i}" data-i="${i}" aria-pressed="${i === 0}">${esc(f.label)}<small>${works.filter(f.test).length}</small></button>`)
            .join("")
        : "";
    cards = $$(".work");
    if (cards.length) show(filters[0]);

    /* --- обо мне --- */
    set("#a-lead", A.lead);
    $("#a-text").innerHTML = list(A.text).map((p) => `<p>${esc(p)}</p>`).join("");
    $("#a-skills").innerHTML = list(A.skills).map((s) => `<li>${esc(s)}</li>`).join("");
    $("#a-tools").innerHTML = list(A.tools).map((s) => `<li>${esc(s)}</li>`).join("");
    ["#a-skills", "#a-tools"].forEach((id) => { $(id).closest(".box").hidden = !$(id).children.length; });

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
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("#filters button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    show(filters[+b.dataset.i]);
  });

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
  addEventListener("keydown", (e) => { if (e.key === "Escape" && cur) close(); });

  render();
  route(false);
}
