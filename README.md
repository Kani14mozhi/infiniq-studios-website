# Infiniq Studios — unified website

Static, framework-free multi-page site merged from the individually-exported
pages (Home, Services, About, Contact, Blog, Case Studies, Privacy, Terms,
Cookie Policy, 404), with the desktop design preserved as-authored and a
responsive nav + fluid layout added on top.

## Structure

```
/                index.html        Home
/services/       index.html
/about/          index.html
/contact/        index.html
/blog/           index.html
/case-studies/   index.html
/privacy/        index.html
/terms/          index.html
/cookies/        index.html
/404.html        custom not-found page

/assets/<page>/  images & SVGs, namespaced per page
/css/            <page>.css (original per-page styles, untouched) +
                  vars.css, fonts.css, nav-responsive.css, <page>-fluid.css
/js/nav.js       mobile hamburger menu toggle
```

## Run it locally

```bash
npx serve .
```

or

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

## Notes

- **Font**: the design specifies "Gellix", which is a paid commercial font
  (Fenotype) — no font files were included in any of the source uploads, and
  it isn't licensed for redistribution here. `css/fonts.css` loads "Plus
  Jakarta Sans" from Google Fonts as a free, metrics-close fallback, matched
  weight-for-weight to each Gellix variant (Bold→700, SemiBold→600,
  Medium→500, Regular→400) to keep line-wrapping close to the original. If
  you own a Gellix license, drop the woff2 files into `/assets/fonts/` and
  uncomment the `@font-face` rules at the top of `fonts.css` — every
  stylesheet already references "Gellix-*" first in its font stack, so the
  real font takes over automatically.

- **Navigation**: every navbar link, footer link, and CTA button points to a
  real route (previously these were unlinked `<div>`s with no `<a>` tags at
  all). Below ~1024px a hamburger menu replaces the inline nav, styled to
  match the provided tablet/mobile reference frames.

- **Responsive layout**: the tablet/mobile ZIPs provided only covered the
  nav component, not full page-body designs, so the page bodies (hero
  sections, card grids, etc.) had no tablet/mobile reference to follow.
  `css/<page>-fluid.css` is auto-generated from each page's own desktop
  CSS to make the existing (originally fixed-pixel, absolutely-positioned)
  layout reflow instead of overflowing: it caps oversized fixed widths,
  wraps flex rows, collapses CSS grids, restores normal document flow for
  sections/cards that were stacked via hard-coded pixel offsets, and clamps
  oversized desktop headings. Verified with zero horizontal-overflow cases
  across all 10 pages × desktop/tablet/mobile widths.

- **404 handling**: `/404.html` is a real page. `_redirects` (Netlify) and
  `.htaccess` (Apache) are included so a bad URL actually serves it as an
  error page in production. Vercel picks up `/404.html` automatically by
  convention with no extra config.
