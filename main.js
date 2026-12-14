/* Собирает сайт из content.js и раскрывает карточки. Тексты правятся в content.js. */
{
  const S = window.SITE || {};
  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const href = (u) => (u && !/^\s*(javascript|data|vbscript):/i.test(u) ? esc(String(u).trim()) : "");
  const set = (sel, v) => { const el = $(sel); if (el) el.textContent = v ?? ""; };
  const ext = (u) => (/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "");
  const plural = (n, one, few, many) => {
    const a = n % 10, b = n % 100;
    return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
  };

  const works = S.works || [];
  const exp = S.experience || [];
  const A = S.about || {};
  const C = S.contacts || {};
  const name = S.name || "";
  const wipCount = works.filter((w) => w.status === "wip").length;
  /* почта с мягким переносом перед @, чтобы не рвалась посередине */
  const mailHtml = (m) => esc(m).replace("@", "<wbr>@");

  /* ================= Главная ================= */
  $("#draft").hidden = !S.draft;
  if (name) document.title = `${name} — портфолио`;
  set("#h-name", name);
  set("#h-status", S.status);
  set("#h-role", S.role);
  set("#h-intro", S.intro);
  set("#f-name", `© ${new Date().getFullYear()} ${name}`);
  set("#f-loc", S.location);

  const photo = href(S.photo);
  $("#photo").innerHTML = photo
    ? `<img src="${photo}" alt="${esc(name)}">`
    : `<img src="assets/portrait-placeholder.svg" alt="">${S.draft ? "<figcaption>Здесь будет твоё фото</figcaption>" : ""}`;

  const site = (w, i, cls) =>
    `<div class="${cls} v${i % 3}"><div class="bar"><i></i><i></i><i></i></div>` +
    `<div class="screen"><strong>${esc(w.title)}</strong><u></u><u></u><em></em></div></div>`;

  /* веер из первых работ; первая работа лежит сверху */
  const order = works.length >= 3 ? [1, 2, 0] : works.length === 2 ? [1, 0] : [0];
  $("#t-stack").innerHTML = order
    .filter((i) => works[i])
    .map((i) => site(works[i], i, "mini"))
    .join("");
  set(
    "#t-works",
    works.length
      ? `${works.length} ${plural(works.length, "проект", "проекта", "проектов")}${wipCount ? ` · ${wipCount} в работе` : ""}`
      : "Скоро здесь появятся работы"
  );
  set("#t-about", A.lead);
  $("#t-exp").innerHTML = exp
    .slice(0, 3)
    .map((x) => `<li><span>${esc(x.period)}</span><b>${esc(x.role)}<small>${esc(x.place)}</small></b></li>`)
    .join("");
  if (C.email) $("#t-mail").innerHTML = mailHtml(C.email);
  else set("#t-mail", "Мои контакты");

  /* ================= Работы ================= */
  $("#works-grid").innerHTML = works
    .map((w, i) => {
      const wip = w.status === "wip";
      const url = href(w.url), repo = href(w.repo), img = href(w.image);
      const main = url || repo;
      const visual = img ? `<img src="${img}" alt="${esc(w.title)}" loading="lazy">` : site(w, i, "site");
      const shot = main
        ? `<a class="shot" href="${main}"${ext(main)} tabindex="-1" aria-hidden="true">${visual}</a>`
        : `<div class="shot" aria-hidden="true">${visual}</div>`;
      const links = [
        url && `<a href="${url}"${ext(url)}>Открыть сайт ↗</a>`,
        repo && `<a href="${repo}"${ext(repo)}>Код на GitHub ↗</a>`,
      ].filter(Boolean).join("");
      const tags = (w.tags || []).map((t) => `<li>${esc(t)}</li>`).join("");
      return `<article class="work">
        ${shot}
        <div class="w-body">
          <div class="w-title"><h3>${esc(w.title)}</h3><span class="year">${esc(w.year)}</span></div>
          <p class="w-desc">${esc(w.description)}</p>
        </div>
        <div class="w-foot">
          <span class="pill ${wip ? "wip" : ""}">${wip ? "В работе" : "Готово"}</span>
          ${tags ? `<ul class="tags">${tags}</ul>` : ""}
        </div>
        ${links ? `<div class="links">${links}</div>` : ""}
      </article>`;
    })
    .join("") || `<p class="p-sub">Скоро здесь появятся работы.</p>`;

  /* фильтры: Все · разделы · В работе */
  const cats = [...new Set(works.map((w) => w.category).filter(Boolean))];
  const filters = [
    { label: "Все", test: () => true },
    ...cats.map((c) => ({ label: c, test: (w) => w.category === c })),
    { label: "В работе", test: (w) => w.status === "wip" },
  ].filter((f, i) => i === 0 || works.some(f.test));
  const fbox = $("#filters");
  fbox.innerHTML =
    works.length > 1
      ? filters
          .map((f, i) => `<button type="button" id="filter-${i}" data-i="${i}" aria-pressed="${i === 0}">${esc(f.label)}<small>${works.filter(f.test).length}</small></button>`)
          .join("")
      : "";
  const cards = [...document.querySelectorAll(".work")];
  const show = (f) => {
    cards.forEach((c, i) => { c.hidden = !f.test(works[i]); c.classList.remove("wide"); });
    const vis = cards.filter((c) => !c.hidden);
    /* 2 колонки: при нечётном числе первая карточка во всю ширину — без дыр в сетке */
    if (vis.length % 2) vis[0].classList.add("wide");
  };
  if (cards.length) show(filters[0]);
  fbox.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    fbox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    show(filters[+b.dataset.i]);
  });

  /* ================= Обо мне ================= */
  set("#a-lead", A.lead);
  $("#a-text").innerHTML = (A.text || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#a-skills").innerHTML = (A.skills || []).map((s) => `<li>${esc(s)}</li>`).join("");
  $("#a-tools").innerHTML = (A.tools || []).map((s) => `<li>${esc(s)}</li>`).join("");
  ["#a-skills", "#a-tools"].forEach((id) => { if (!$(id).children.length) $(id).closest(".box").hidden = true; });

  /* ================= Опыт ================= */
  $("#exp").innerHTML = exp
    .map(
      (x) => `<li>
        <span class="period">${esc(x.period)}</span>
        <h3>${esc(x.role)}<span class="place">${esc(x.place)}</span></h3>
        <div class="x-body">
          ${x.text ? `<p>${esc(x.text)}</p>` : ""}
          ${x.points?.length ? `<ul class="points">${x.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </div>
      </li>`
    )
    .join("");

  /* ================= Контакты ================= */
  const mail = $("#mail");
  const copy = $("#copy");
  if (C.email) {
    mail.innerHTML = mailHtml(C.email);
    mail.href = `mailto:${C.email}`;
  } else {
    mail.hidden = true;
    copy.hidden = true;
  }
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(C.email);
      copy.textContent = "Скопировано ✓";
    } catch {
      copy.textContent = C.email;
    }
    setTimeout(() => { copy.textContent = "Скопировать почту"; }, 2000);
  });
  $("#socials").innerHTML = (C.links || [])
    .filter((l) => href(l.url))
    .map((l) => { const u = href(l.url); return `<li><a href="${u}"${ext(u)}><b>${esc(l.label)}</b><span>${esc(l.text)} ↗</span></a></li>`; })
    .join("");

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
  document.querySelectorAll(".close").forEach((b) => b.addEventListener("click", close));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && cur) close(); });
  route(false);
}
