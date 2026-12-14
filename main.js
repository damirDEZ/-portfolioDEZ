/* Рендер сайта из content.js. Тексты правятся в content.js, не здесь. */
{
  const S = window.SITE || {};
  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const href = (u) => (u && !/^\s*(javascript|data|vbscript):/i.test(u) ? esc(String(u).trim()) : "");
  const set = (sel, v) => { const el = $(sel); if (el) el.textContent = v ?? ""; };
  const ext = (u) => (/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : "");

  const works = S.works || [];
  const exp = S.experience || [];
  const name = S.name || "";

  /* --- шапка, первый экран, подвал --- */
  $("#draft").hidden = !S.draft;
  if (name) document.title = `${name} — портфолио`;
  set("#logo", name || "Портфолио");
  set("#h-name", name);
  set("#h-status", S.status);
  set("#h-role", S.role);
  set("#h-intro", S.intro);
  set("#f-name", `© ${new Date().getFullYear()} ${name}`);

  const photo = href(S.photo);
  $("#photo").innerHTML = photo
    ? `<img src="${photo}" alt="${esc(name)}">`
    : `<img src="assets/portrait-placeholder.svg" alt=""><figcaption>Здесь будет твоё фото</figcaption>`;

  /* маленькие карточки-факты */
  const done = works.filter((w) => w.status !== "wip").length;
  const wip = works.length - done;
  const years = exp.flatMap((x) => String(x.period || "").match(/\d{4}/g) || []).map(Number);
  set("#f-loc", S.location);
  set("#f-works", [done && `${done} готово`, wip && `${wip} в работе`].filter(Boolean).join(" · "));
  set("#f-exp", years.length ? `с ${Math.min(...years)} года` : "");
  document.querySelectorAll(".fact").forEach((c) => { if (!c.querySelector("b").textContent) c.hidden = true; });

  /* --- работы --- */
  $("#works-grid").innerHTML = works
    .map((w, i) => {
      const isWip = w.status === "wip";
      const url = href(w.url), repo = href(w.repo), img = href(w.image);
      const main = url || repo;
      const visual = img
        ? `<img src="${img}" alt="${esc(w.title)}" loading="lazy">`
        : `<div class="mock v${i % 3}" aria-hidden="true">
             <div class="bar"><i></i><i></i><i></i></div>
             <div class="screen"><strong>${esc(w.title)}</strong><u></u><u></u><em></em></div>
           </div>`;
      const shot = main
        ? `<a class="shot" href="${main}"${ext(main)} tabindex="-1" aria-hidden="true">${visual}</a>`
        : `<div class="shot">${visual}</div>`;
      const links = [
        url && `<a href="${url}"${ext(url)}>Открыть сайт ↗</a>`,
        repo && `<a href="${repo}"${ext(repo)}>Код на GitHub ↗</a>`,
      ].filter(Boolean).join("");
      const tags = (w.tags || []).map((t) => `<li>${esc(t)}</li>`).join("");
      return `<article class="card work">
        ${shot}
        <div class="work-body">
          <div class="work-title"><h3>${esc(w.title)}</h3><span class="year">${esc(w.year)}</span></div>
          <p class="text">${esc(w.description)}</p>
        </div>
        <div class="work-foot">
          <span class="pill ${isWip ? "wip" : "done"}">${isWip ? "В работе" : "Готово"}</span>
          ${tags ? `<ul class="tags">${tags}</ul>` : ""}
        </div>
        ${links ? `<div class="links">${links}</div>` : ""}
      </article>`;
    })
    .join("");

  /* фильтры: Все · категории · В работе */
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
    /* сетка в 2 колонки: при нечётном числе первая карточка во всю ширину — без дыр */
    if (vis.length % 2) vis[0].classList.add("wide");
  };
  show(filters[0]);
  fbox.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    fbox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    show(filters[+b.dataset.i]);
  });
  if (!works.length) $("#works-grid").innerHTML = `<p class="text">Скоро здесь появятся работы.</p>`;

  /* --- обо мне --- */
  const A = S.about || {};
  set("#a-lead", A.lead);
  $("#a-text").innerHTML = (A.text || []).map((p) => `<p>${esc(p)}</p>`).join("");
  $("#a-skills").innerHTML = (A.skills || []).map((s) => `<li>${esc(s)}</li>`).join("");
  $("#a-tools").innerHTML = (A.tools || []).map((s) => `<li>${esc(s)}</li>`).join("");
  ["#a-skills", "#a-tools"].forEach((id) => { if (!$(id).children.length) $(id).closest(".card").hidden = true; });

  /* --- опыт --- */
  $("#exp").innerHTML = exp
    .map(
      (x) => `<li class="card">
        <span class="period">${esc(x.period)}</span>
        <h3>${esc(x.role)}<span class="place">${esc(x.place)}</span></h3>
        <p class="text">${esc(x.text)}</p>
      </li>`
    )
    .join("");
  if (!exp.length) $("#experience").hidden = true;

  /* --- контакты --- */
  const C = S.contacts || {};
  const mail = $("#mail");
  if (C.email) {
    mail.textContent = C.email;
    mail.href = `mailto:${C.email}`;
  } else mail.hidden = true;
  $("#socials").innerHTML = (C.links || [])
    .filter((l) => href(l.url))
    .map((l) => { const u = href(l.url); return `<li><a href="${u}"${ext(u)}>${esc(l.label)} <span>${esc(l.text)}</span></a></li>`; })
    .join("");

  /* --- подсветка пункта меню текущей секции --- */
  const navLinks = [...document.querySelectorAll(".nav a")];
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#${en.target.id}`));
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ["works", "about", "experience", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) navObserver.observe(el); });
  }
}
