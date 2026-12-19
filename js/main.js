/*
 * The Passenger — renders DATA (from data.js) in English or Uzbek and runs the motion.
 * No personal content here: change data.js instead.
 * No libraries. Everything respects prefers-reduced-motion.
 */
(function () {
  const root = document.documentElement;
  root.classList.add("js"); // shows JS-only parts (see [data-js] in style.css)

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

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
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  // Split text into masked words (headings) or letters (name)
  const words = s => String(s).split(/\s+/).filter(Boolean).map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
  let charIndex = 0;
  const letters = s => [...String(s)].map(c => `<span class="ch" style="--i:${charIndex++}">${esc(c)}</span>`).join("");

  // ---------- hero (left panel) ----------
  const h = DATA.hero;
  const fullName = `${h.firstName} ${h.lastName}`;
  function introHTML(l, split) {
    charIndex = 0;
    const line = s => `<span class="ln"${split ? ' aria-hidden="true"' : ""}>${split ? letters(s) : esc(s)}</span>`;
    return `<p class="loc">${tx(h.location, l)} · ${esc(h.age)}</p>` +
      `<h1 class="name"${split ? ` aria-label="${esc(fullName)}"` : ""}>${line(h.firstName)} ${line(h.lastName)}</h1>` +
      `<p class="role">${tx(h.role, l)}</p>` +
      `<p class="motto">${tx(h.motto, l)}</p>`;
  }

  // Warn (developer console only) if the no-JS intro in index.html drifted from data.js.
  const norm = s => s.replace(/\s+/g, "");
  const probe = document.createElement("div");
  probe.innerHTML = introHTML("en", false);
  if (norm($("intro").textContent) !== norm(probe.textContent)) {
    console.warn("The Passenger: the English intro fallback in index.html differs from js/data.js — update index.html.");
  }

  // Avatar: monogram now, photo if assets/photo.jpg exists
  $("avatar").textContent = (h.firstName[0] + h.lastName[0]).toUpperCase();
  if (h.photo) {
    const img = new Image();
    img.onload = () => { img.alt = ""; $("avatar").replaceChildren(img); $("avatar").classList.add("photo"); };
    img.src = h.photo;
  }

  // ---------- render everything in the current language ----------
  let first = true;
  let countedDone = false;
  function render() {
    root.lang = lang;

    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(get(el.dataset.t)); });
    document.querySelectorAll("[data-h]").forEach(el => { el.innerHTML = words(t(get(el.dataset.h))); });

    // Panel
    $("intro").innerHTML = introHTML(lang, true);
    if (!first || reduced) $("intro").querySelector(".name").classList.add("done");
    $("nav").setAttribute("aria-label", t(DATA.ui.navLabel));
    $("nav-links").innerHTML = DATA.ui.nav.map(n => `<li><a href="${esc(n.href)}">${tx(n.label)}</a></li>`).join("");
    document.querySelectorAll(".lang").forEach(g => {
      g.setAttribute("aria-label", t(DATA.ui.languageSwitch));
      g.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    });
    $("social").querySelectorAll("a").forEach((a, i) => {
      const c = DATA.contacts[i];
      if (c) { a.href = c.url; a.setAttribute("aria-label", c.name); a.classList.add("mag"); }
    });

    // About
    const a = DATA.about;
    $("about-text").innerHTML =
      `<p class="lead">${tx(a.lead)}</p>` +
      `<div class="prose">${a.paragraphs.map(p => `<p>${tx(p)}</p>`).join("")}</div>` +
      `<div class="pills">${a.pillars.map(x => `<span>${tx(x)}</span>`).join("")}</div>`;
    $("nums").innerHTML = DATA.numbers.map(n =>
      `<div><b><span class="count" data-to="${esc(n.value)}">${countedDone || reduced ? esc(n.value) : "0"}</span>${n.accent ? `<em>${esc(n.accent)}</em>` : ""}</b><span>${tx(n.label)}</span></div>`
    ).join("");

    // Route
    $("stops").innerHTML = DATA.route.map(s =>
      `<li class="stop rv${s.now ? " now" : ""}"><small>${tx(s.label)}</small><h3>${tx(s.title)}</h3><p>${tx(s.text)}</p><ul class="dash">${list(s.items)}</ul></li>`
    ).join("");

    // Projects
    $("proj").innerHTML = DATA.projects.map(p =>
      `<article class="card rv${p.highlight ? " hl" : ""}"><span class="st">${tx(p.status)}</span><h3>${tx(p.title)}</h3><ul class="dash">${list(p.items)}</ul></article>`
    ).join("");

    // Skills + languages
    $("sk").innerHTML = DATA.skills.map(s => `<div class="rv"><h3>${tx(s.name)}</h3><p>${tx(s.text)}</p></div>`).join("");
    $("langs").querySelectorAll(".lg").forEach(el => el.remove());
    $("langs").insertAdjacentHTML("beforeend", DATA.languages.map(l =>
      `<div class="lg rv"><span>${tx(l.name)}</span><div class="bar"><i style="--w:${clamp(Number(l.level) || 0, 0, 100) / 100}"></i></div><span class="note">${tx(l.note)}</span></div>`
    ).join(""));

    // Next stop
    $("goals").innerHTML = DATA.goals.map(g => `<li class="rv">${tx(g)}</li>`).join("");

    // Contact, footer, phone dock
    const [tg, ig] = DATA.contacts;
    $("contact-cta").innerHTML =
      `<a class="btn solid mag" href="${esc(tg.url)}">${esc(tg.name)}</a><a class="btn mag" href="${esc(ig.url)}">${esc(ig.name)}</a>`;
    $("handles").textContent = DATA.contacts.map(c => `${c.name}: ${c.handle}`).join(" · ");
    $("copyright").textContent = `© ${DATA.site.year} ${fullName} · ${DATA.site.brand}`;
    $("dock").innerHTML =
      `<a class="btn solid" href="${esc(tg.url)}">${esc(tg.name)}</a><a class="btn" href="${esc(ig.url)}">${esc(ig.name)}</a>`;

    bindMagnets();
    measure();
    current = null; // force nav/theme refresh
    update();
  }

  // ---------- scroll: page colour, active menu item, metro line ----------
  const sections = [...document.querySelectorAll("main section[data-theme]")];
  let current = null;
  let geo = null; // route geometry (station centres, px inside #route-wrap)

  function measure() {
    const stops = [...$("stops").children];
    if (!stops.length) { geo = null; return; }
    const ys = stops.map(li => li.offsetTop + 14); // 14 = centre of the station dot
    geo = { ys, y0: ys[0], y1: ys[ys.length - 1] };
    const d = `M16 ${geo.y0} V${geo.y1}`;
    $("rail-base").setAttribute("d", d);
    $("rail-prog").setAttribute("d", d);
  }

  function update() {
    ticking = false;
    const vh = innerHeight;

    // Which section is under the 40% line of the screen?
    let idx = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= vh * 0.4) idx = i; });
    const sec = sections[idx];
    if (sec !== current) {
      const prevBg = current && !reduced && smallScreen.matches ? getComputedStyle(root).getPropertyValue("--bg") : null;
      current = sec;
      root.dataset.theme = sec.dataset.theme;
      if (prevBg) fadeFrom(prevBg);
      const links = [...$("nav-links").querySelectorAll("a")];
      links.forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + sec.id)));
      // Phone menu: keep the active item in view (horizontal scroll only)
      const active = links.find(a => a.getAttribute("aria-current") === "true");
      const ul = $("nav-links");
      if (active && ul.scrollWidth > ul.clientWidth) {
        ul.scrollTo({ left: active.parentElement.offsetLeft - 16, behavior: reduced ? "auto" : "smooth" });
      }
    }

    // Metro line: drawn as you scroll, the train follows, stations light up
    if (!geo) return;
    let p = 1;
    if (!reduced) {
      const top = $("route-wrap").getBoundingClientRect().top;
      p = clamp((vh * 0.55 - top - geo.y0) / (geo.y1 - geo.y0 || 1), 0, 1);
    }
    const y = geo.y0 + p * (geo.y1 - geo.y0);
    $("rail-prog").style.strokeDashoffset = String(1 - p);
    $("train").style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    const stops = $("stops").children;
    geo.ys.forEach((sy, i) => stops[i] && stops[i].classList.toggle("lit", sy <= y + 1));
  }

  // Phones/tablets: fade the old colour out on a GPU layer (see .bgfade in style.css)
  const smallScreen = matchMedia("(max-width: 1023px)");
  function fadeFrom(color) {
    const f = $("bgfade");
    f.style.transition = "none";
    f.style.background = color;
    f.style.opacity = "1";
    f.getBoundingClientRect(); // apply before fading
    f.style.transition = "";
    f.style.opacity = "0";
  }

  let ticking = false;
  const requestUpdate = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  // ---------- reveal on scroll (headings, blocks, counters) ----------
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
    if (e.target.id === "nums") countUp();
  }), { threshold: .15, rootMargin: "0px 0px -8% 0px" });
  const observeAll = () => document.querySelectorAll(".rv:not(.in), .rvh:not(.in)").forEach(el => io.observe(el));

  // Numbers count up from 0 (once)
  function countUp() {
    if (countedDone || reduced) return;
    countedDone = true;
    const els = [...document.querySelectorAll("#nums .count")];
    const start = performance.now(), dur = 1400;
    const step = now => {
      const k = clamp((now - start) / dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      els.forEach(el => {
        const to = parseFloat(el.dataset.to);
        el.textContent = isNaN(to) ? el.dataset.to : (k < 1 ? String(Math.round(to * e)) : el.dataset.to);
      });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ---------- magnetic buttons (mouse only) ----------
  function bindMagnets() {
    if (!finePointer || reduced) return;
    document.querySelectorAll(".mag").forEach(el => {
      if (el.dataset.magBound) return;
      el.dataset.magBound = "1";
      let r = null;
      el.addEventListener("pointerenter", () => { r = el.getBoundingClientRect(); });
      el.addEventListener("pointermove", e => {
        if (!r) r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate3d(${(dx * .25).toFixed(1)}px, ${(dy * .35).toFixed(1)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => { r = null; el.style.transform = ""; });
    });
  }

  // ---------- cursor spotlight (mouse only) ----------
  if (finePointer && !reduced) {
    const spot = $("spot");
    let tx0 = innerWidth / 2, ty0 = innerHeight / 2, x = tx0, y = ty0, raf = 0;
    const loop = () => {
      x += (tx0 - x) * .14; y += (ty0 - y) * .14;
      spot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = (Math.abs(tx0 - x) + Math.abs(ty0 - y) > .5) ? requestAnimationFrame(loop) : 0;
    };
    addEventListener("pointermove", e => {
      tx0 = e.clientX; ty0 = e.clientY;
      spot.classList.add("on");
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("pointerleave", () => spot.classList.remove("on"));
  }

  // ---------- start ----------
  render();
  observeAll();
  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", () => { measure(); requestUpdate(); }, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); requestUpdate(); });
  first = false;

  // Language switch: re-render without replaying the entrance animations
  document.querySelectorAll(".lang").forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button[data-lang]");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (err) { /* ignore */ }
    io.disconnect();
    countedDone = true; // show final numbers, don't count again
    render();
    document.querySelectorAll(".rv, .rvh").forEach(el => el.classList.add("in"));
  }));
})();
