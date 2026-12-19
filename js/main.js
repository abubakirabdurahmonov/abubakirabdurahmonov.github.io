/*
 * The Passenger — renders DATA (from data.js) into the page, in English or Uzbek.
 * No personal content here: change data.js instead.
 */
(function () {
  const root = document.documentElement;
  root.classList.add("js"); // shows JS-only parts (see [data-js] in style.css)

  const LANGS = ["en", "uz"];
  const STORAGE_KEY = "lang";
  let lang = "en"; // default language
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) lang = saved;
  } catch (e) { /* storage blocked: stay on English */ }

  // ---------- helpers ----------
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // t(): pick the current language from { en, uz }; plain strings/numbers are the same in both.
  const t = (v, l = lang) => (v !== null && typeof v === "object" && !Array.isArray(v)) ? (v[l] ?? v.en) : v;
  const tx = (v, l) => esc(t(v, l));
  const list = items => items.map(x => `<li>${tx(x)}</li>`).join("");
  const get = path => path.split(".").reduce((o, k) => (o == null ? o : o[k]), DATA);

  // ---------- pieces ----------
  function heroHTML(l) {
    const h = DATA.hero;
    const [tg, ig] = DATA.contacts;
    return `<span class="tag">${tx(h.location, l)} · ${esc(h.age)}</span>` +
      `<h1>${esc(h.firstName)}<br>${esc(h.lastName)}</h1>` +
      `<p class="role">${tx(h.role, l)}</p>` +
      `<p class="motto"><span>${tx(h.motto, l)}</span></p>` +
      `<div class="cta"><a class="btn y" href="${esc(tg.url)}">${esc(tg.name)}</a>` +
      `<a class="btn" href="${esc(ig.url)}">${esc(ig.name)}</a>` +
      `<a class="btn" href="#route">${tx(h.routeButton, l)}</a></div>`;
  }

  // Map label positions belong to the drawing in index.html (layout, not data).
  // [titleX, titleY, subX, subY, textAnchor]
  const MAP_POS = [[64, 36, 64, 54], [64, 106, 64, 124], [120, 190, 120, 207, "middle"], [274, 211, 274, 229], [150, 242, 150, 259, "middle"]];
  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgText(x, y, text, attrs = {}) {
    const el = document.createElementNS(SVG_NS, "text");
    el.setAttribute("x", x); el.setAttribute("y", y);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    el.textContent = text;
    return el;
  }
  function renderMap() {
    const m = DATA.map, labels = [];
    m.stops.forEach((s, i) => {
      const [x, y, sx, sy, anchor] = MAP_POS[i];
      const a = anchor ? { "text-anchor": anchor } : {};
      labels.push(svgText(x, y, t(s.title), a), svgText(sx, sy, t(s.sub), { class: "s", ...a }));
    });
    labels.push(svgText(70, 335, t(m.now), { style: "font-weight:800" }));
    labels.push(svgText(66, 405, t(m.next), { class: "s" }));
    $("map-labels").replaceChildren(...labels);
    $("map-svg").setAttribute("aria-label", t(m.label));
    $("map-caption").textContent = t(m.caption);
  }

  // Warn (developer console only) if the no-JS hero copy in index.html drifted from data.js.
  const norm = s => s.replace(/\s+/g, ""); // ignore whitespace between tags
  const tmp = document.createElement("div");
  tmp.innerHTML = heroHTML("en");
  if (norm($("intro").textContent) !== norm(tmp.textContent)) {
    console.warn("The Passenger: the English hero fallback in index.html differs from js/data.js — update index.html.");
  }

  // ---------- render everything in the current language ----------
  function render() {
    root.lang = lang;

    // Simple texts: <el data-t="path.in.DATA">
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(get(el.dataset.t)); });

    // Nav + language switch
    $("brand").textContent = DATA.site.brand;
    $("nav-links").innerHTML = DATA.ui.nav.map(n => `<a href="${esc(n.href)}">${tx(n.label)}</a>`).join("");
    $("lang").setAttribute("aria-label", t(DATA.ui.languageSwitch));
    $("lang").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));

    // Hero + map
    $("intro").innerHTML = heroHTML(lang);
    renderMap();

    // Numbers strip
    $("nums").innerHTML = DATA.numbers.map(n =>
      `<div class="rv"><b>${esc(n.value)}${n.accent ? `<em>${esc(n.accent)}</em>` : ""}</b><span>${tx(n.label)}</span></div>`
    ).join("");

    // About
    const a = DATA.about;
    $("about-text").innerHTML =
      `<p class="lead">${tx(a.lead)}</p>` +
      a.paragraphs.map(p => `<p>${tx(p)}</p>`).join("") +
      `<div class="pillars">${a.pillars.map(x => `<span>${tx(x)}</span>`).join("")}</div>`;

    // The route
    $("stops").innerHTML = DATA.route.map(s =>
      `<li class="rv${s.now ? " now" : ""}"><small>${tx(s.label)}</small><h3>${tx(s.title)}</h3><p>${tx(s.text)}</p><ul>${list(s.items)}</ul></li>`
    ).join("");

    // Projects
    $("proj").innerHTML = DATA.projects.map(p =>
      `<article class="card rv${p.highlight ? " hl" : ""}"><span class="st">${tx(p.status)}</span><h3>${tx(p.title)}</h3><ul>${list(p.items)}</ul></article>`
    ).join("");

    // Skills
    $("sk").innerHTML = DATA.skills.map(s => `<div class="rv"><h3>${tx(s.name)}</h3><p>${tx(s.text)}</p></div>`).join("");

    // Languages (rows go after the "Languages" heading)
    $("langs").querySelectorAll(".lg").forEach(el => el.remove());
    $("langs").insertAdjacentHTML("beforeend", DATA.languages.map(l =>
      `<div class="lg"><span>${tx(l.name)}</span><div class="bar"><i style="width:${Number(l.level)}%"></i></div><span>${tx(l.note)}</span></div>`
    ).join(""));

    // Goals
    $("goals").innerHTML = DATA.goals.map(g => `<li class="rv">${tx(g)}</li>`).join("");

    // Contact section, footer, mobile bottom buttons
    const [tg, ig] = DATA.contacts;
    $("contact-cta").innerHTML =
      `<a class="btn d" href="${esc(tg.url)}">${esc(tg.name)}</a><a class="btn" href="${esc(ig.url)}">${esc(ig.name)}</a>`;
    $("handles").textContent = DATA.contacts.map(c => `${c.name}: ${c.handle}`).join(" · ");
    $("copyright").textContent = `© ${DATA.site.year} ${DATA.hero.firstName} ${DATA.hero.lastName} · ${DATA.site.brand}`;
    $("dock").innerHTML =
      `<a class="btn y" href="${esc(tg.url)}">${esc(tg.name)}</a><a class="btn" href="${esc(ig.url)}">${esc(ig.name)}</a>`;
  }

  render();

  // Reveal-on-scroll animation (first load only)
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));

  // Language switch: re-render without replaying the animation
  $("lang").addEventListener("click", e => {
    const b = e.target.closest("button[data-lang]");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (err) { /* ignore */ }
    io.disconnect();
    render();
    document.querySelectorAll(".rv").forEach(el => el.classList.add("in"));
  });
})();
