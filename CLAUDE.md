# The Passenger — personal portfolio of Abubakir Abdurahmonov

Bilingual (English / Uzbek) static portfolio, deployed to GitHub Pages at `https://abubakirabdurahmonov.github.io/` (repo `abubakirabdurahmonov/abubakirabdurahmonov.github.io`, branch `main`, root folder).

## Structure
```
index.html      markup: empty containers filled by main.js, SVG map drawing, meta tags + JSON-LD,
                and the English no-JS fallback of the hero
css/style.css   all styles, one file, ordered by section
js/data.js      ALL page text and personal data, every text as { en, uz }
js/main.js      renders DATA in the current language, EN | UZ switch, reveal-on-scroll
assets/         favicon.svg, apple-touch-icon.png, og-image.png (1200x630)
robots.txt, sitemap.xml   SEO
google6284758edf4702b0.html   Google Search Console ownership file — never delete or edit
README.md       for the owner (in Uzbek): how to edit and deploy
```
Open `index.html` directly in a browser — there is no build step.

## Rules
1. **Static site.** Plain HTML, CSS and vanilla JavaScript only. It must work from disk and from any static host (GitHub Pages).
2. **No frameworks, no build tools.** No React/Vue/Tailwind/Bootstrap/jQuery, no npm, no bundlers, no TypeScript. The only external resource is the Google Fonts stylesheet (Hanken Grotesk).
3. **All text lives only in `js/data.js`.** This includes nav, section headings, buttons, status labels, map labels, footer and the mobile dock. `main.js` contains no personal text (only layout like map label coordinates). Simple texts use `<el data-t="path.in.DATA">`; new data-driven sections get a key in `DATA` and a renderer in `main.js`.
4. **Two languages, always.** Every visible text is `{ en: "...", uz: "..." }`. A plain string is allowed only when it is identical in both languages (names, brands, tech names). Uzbek: natural, fluent Latin script (not word-for-word), `‘` for o‘/g‘ and `’` for the tutuq belgisi. Default language is English; the choice is saved in `localStorage` (`lang`) and sets `<html lang>`.
5. **Allowed duplicates in `index.html`** (search engines read them without JavaScript):
   - `<title>`, meta description, Open Graph/Twitter tags and JSON-LD stay in `<head>`, in English.
   - The hero inside `#intro` (name, location, age, role, motto, contact links) is an English no-JS fallback; `main.js` overwrites it and warns in the console if it differs from `DATA.hero`. Keep them in sync.
   - Elements marked `data-js` are hidden when JavaScript is off.
   When a fact changes in `data.js`, update these places (and `assets/og-image.png` if the name changes).
6. **No invented achievements.** Never add or embellish facts: no made-up projects, certificates, scores, job titles, dates, numbers, clients or testimonials — in either language. Translations must not add claims. If something is missing or unclear, ask — leave it out rather than guess.
7. **Keep the design.** Monochrome "transit map" look with one yellow accent (`--y: #ffe600`), light/dark via `light-dark()` (follows the system), Hanken Grotesk. Don't change the design or wording unless asked.
8. **Keep it accessible and responsive.** Respect `prefers-reduced-motion`, keep visible focus styles, meaningful `aria-label`s (translated), the EN | UZ switch visible on mobile, and the mobile dock under 720px. Check 375px and 1280px, both languages, light and dark: nothing may overflow the screen, map labels must not overlap.
9. **Site URL.** `https://abubakirabdurahmonov.github.io/` is written in `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD `url` and `image`), `sitemap.xml` and `robots.txt`. If the address ever changes, change all of them. Update `<lastmod>` in `sitemap.xml` when content changes.
