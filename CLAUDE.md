# The Passenger — personal portfolio of Abubakir Abdurahmonov

Bilingual (English / Uzbek) static portfolio, deployed to GitHub Pages at `https://abubakirabdurahmonov.github.io/` (repo `abubakirabdurahmonov/abubakirabdurahmonov.github.io`, branch `main`, root folder).

## Structure
```
index.html      markup: sticky left panel + sections (empty containers filled by main.js),
                meta tags + JSON-LD, and the English no-JS fallback of the intro and social links
css/style.css   all styles, one file, ordered by section
js/data.js      ALL page text and personal data, every text as { en, uz }
js/main.js      renders DATA in the current language, EN | UZ switch, active menu item, all motion
assets/         favicon.svg, apple-touch-icon.png, og-image.png (1200x630), optional photo.jpg (DATA.hero.photo)
robots.txt, sitemap.xml   SEO
google6284758edf4702b0.html   Google Search Console ownership file — never delete or edit
README.md       for the owner (in Uzbek): how to edit and deploy
```
Open `index.html` directly in a browser — there is no build step.

## Rules
1. **Static site.** Plain HTML, CSS and vanilla JavaScript only. It must work from disk and from any static host (GitHub Pages).
2. **No frameworks, no build tools.** No React/Vue/Tailwind/Bootstrap/jQuery, no npm, no bundlers, no TypeScript. No animation libraries. The only external resource is the Google Fonts stylesheet (Manrope 600–700 for headings with -0.02em tracking, Inter for text).
3. **All text lives only in `js/data.js`.** This includes nav, section headings, buttons, status labels, map labels, footer and the mobile dock. `main.js` contains no personal text. `DATA.map` and `hero.routeButton` are kept from the previous design but not shown. Simple texts use `<el data-t="path.in.DATA">`; new data-driven sections get a key in `DATA` and a renderer in `main.js`.
4. **Two languages, always.** Every visible text is `{ en: "...", uz: "..." }`. A plain string is allowed only when it is identical in both languages (names, brands, tech names). Uzbek: natural, fluent Latin script (not word-for-word), `‘` for o‘/g‘ and `’` for the tutuq belgisi. Default language is English; the choice is saved in `localStorage` (`lang`) and sets `<html lang>`.
5. **Allowed duplicates in `index.html`** (search engines read them without JavaScript):
   - `<title>`, meta description, Open Graph/Twitter tags and JSON-LD stay in `<head>`, in English.
   - `#intro` (location, age, name, role, motto) and the `#social` icon links are an English no-JS fallback; `main.js` overwrites them and warns in the console if the intro differs from `DATA.hero`. Keep them in sync.
   - Elements marked `data-js` are hidden when JavaScript is off.
   When a fact changes in `data.js`, update these places (and `assets/og-image.png` if the name changes).
6. **No invented achievements.** Never add or embellish facts: no made-up projects, certificates, scores, job titles, dates, numbers, clients or testimonials — in either language. Translations must not add claims. If something is missing or unclear, ask — leave it out rather than guess.
7. **Keep the design.** Professional, quiet, minimal. Sticky left panel (>= 1024px, ~40%) + scrolling sections; on phones/tablets the panel sits on top, the menu is a sticky horizontal row and Telegram/Instagram are a bottom dock. ONE palette for the whole site, no per-section colours, no other colours (no yellow):
   background `#0A1628`, cards `#111F38`, borders `#1E2D4A`, text `#E6E9EF`, secondary text `#8892A6`, accent `#4C8DFF`.
   The accent is only for: the current menu item, links, the metro line/train/lit stations, and the numbers. Don't change the design or wording unless asked.
8. **Contrast.** WCAG AA (>= 4.5:1) at least. Text 14.9:1, secondary 5.8:1, accent 5.7:1 on the background (5.1+ on cards). Text on an accent fill must be `#0A1628`, never white (2.6:1).
9. **Motion: little, crisp, smooth.** CSS + plain JS only, one easing `cubic-bezier(0.22, 1, 0.36, 1)`, 400–700ms. Allowed: name letters rise (~0.6s, first load only); Route line draws with scroll (stroke-dashoffset), accent train, stations light; headings and blocks fade in (opacity + 14px rise only); project cards lift 4px and their border turns accent on hover; numbers count up once (700ms). Not allowed: cursor spotlight, magnetic buttons, background colour changes, bouncing, flashing. With `prefers-reduced-motion: reduce` nothing moves and everything is visible. Animate only transform/opacity/colour.
10. **Keep it accessible and responsive.** Visible focus styles, translated `aria-label`s, the EN | UZ switch visible on every size. Check 375, 768, 1280 and 1920px (and a short laptop screen like 1366x768: the left panel must fit), both languages: nothing may overflow or be cut off.
11. **Site URL.** `https://abubakirabdurahmonov.github.io/` is written in `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD `url` and `image`), `sitemap.xml` and `robots.txt`. If the address ever changes, change all of them. Update `<lastmod>` in `sitemap.xml` when content changes.
