# The Passenger — personal portfolio of Abubakir Abdurahmonov

Bilingual (English / Uzbek) static portfolio, deployed to GitHub Pages at `https://abubakirabdurahmonov.github.io/` (repo `abubakirabdurahmonov/abubakirabdurahmonov.github.io`, branch `main`, root folder).

## Structure
```
index.html      markup: sticky left panel + sections (empty containers filled by main.js),
                meta tags + JSON-LD, and the English no-JS fallback of the intro and social links
css/style.css   all styles, one file, ordered by section
js/data.js      ALL page text and personal data, every text as { en, uz }
js/main.js      renders DATA in the current language, EN | UZ switch, section colours, all motion
assets/         favicon.svg, apple-touch-icon.png, og-image.png (1200x630), optional photo.jpg (DATA.hero.photo)
robots.txt, sitemap.xml   SEO
google6284758edf4702b0.html   Google Search Console ownership file — never delete or edit
README.md       for the owner (in Uzbek): how to edit and deploy
```
Open `index.html` directly in a browser — there is no build step.

## Rules
1. **Static site.** Plain HTML, CSS and vanilla JavaScript only. It must work from disk and from any static host (GitHub Pages).
2. **No frameworks, no build tools.** No React/Vue/Tailwind/Bootstrap/jQuery, no npm, no bundlers, no TypeScript. No animation libraries. The only external resource is the Google Fonts stylesheet (Space Grotesk for headings, Inter for text).
3. **All text lives only in `js/data.js`.** This includes nav, section headings, buttons, status labels, map labels, footer and the mobile dock. `main.js` contains no personal text. `DATA.map` and `hero.routeButton` are kept from the previous design but not shown. Simple texts use `<el data-t="path.in.DATA">`; new data-driven sections get a key in `DATA` and a renderer in `main.js`.
4. **Two languages, always.** Every visible text is `{ en: "...", uz: "..." }`. A plain string is allowed only when it is identical in both languages (names, brands, tech names). Uzbek: natural, fluent Latin script (not word-for-word), `‘` for o‘/g‘ and `’` for the tutuq belgisi. Default language is English; the choice is saved in `localStorage` (`lang`) and sets `<html lang>`.
5. **Allowed duplicates in `index.html`** (search engines read them without JavaScript):
   - `<title>`, meta description, Open Graph/Twitter tags and JSON-LD stay in `<head>`, in English.
   - `#intro` (location, age, name, role, motto) and the `#social` icon links are an English no-JS fallback; `main.js` overwrites them and warns in the console if the intro differs from `DATA.hero`. Keep them in sync.
   - Elements marked `data-js` are hidden when JavaScript is off.
   When a fact changes in `data.js`, update these places (and `assets/og-image.png` if the name changes).
6. **No invented achievements.** Never add or embellish facts: no made-up projects, certificates, scores, job titles, dates, numbers, clients or testimonials — in either language. Translations must not add claims. If something is missing or unclear, ask — leave it out rather than guess.
7. **Keep the design.** Sticky left panel (>= 1024px, ~40%) + scrolling sections; on phones/tablets the panel sits on top, the menu is a sticky horizontal row and Telegram/Instagram are a bottom dock. Every section has its own rich colour theme (`:root[data-theme=...]` in style.css: About night blue, Route emerald, Projects burgundy, Skills cobalt, Next stop plum, Contact sun yellow) and the page fades between them. Minimal: little decoration, lots of space, no purple gradients, no neon. Don't change the design or wording unless asked.
8. **Contrast.** Text, muted text and accent must stay >= 4.5:1 (WCAG AA) on their section background; re-check when changing a colour.
9. **Motion rules.** CSS + plain JS only. Name letters rise on first load; heading words reveal; Route line draws with scroll (stroke-dashoffset) with a moving train and lighting stations; project cards lift while others dim; magnetic buttons and cursor spotlight on mouse devices only; numbers count up once. With `prefers-reduced-motion: reduce` nothing moves and everything is visible. Keep it 60fps: animate only transform/opacity; on screens < 1024px the theme colours switch instantly and the `.bgfade` layer fades the old colour (animating the theme variables there is too heavy for phones).
10. **Keep it accessible and responsive.** Visible focus styles, translated `aria-label`s, the EN | UZ switch visible on every size. Check 375, 768, 1280 and 1920px (and a short laptop screen like 1366x768: the left panel must fit), both languages: nothing may overflow or be cut off.
11. **Site URL.** `https://abubakirabdurahmonov.github.io/` is written in `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD `url` and `image`), `sitemap.xml` and `robots.txt`. If the address ever changes, change all of them. Update `<lastmod>` in `sitemap.xml` when content changes.
