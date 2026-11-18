# Tests — Josie Stargazer concept demo

Results are honest: **pass** = actually executed in the sandbox and passed; **not run** = could not be executed here (no browser in the sandbox) and is listed with manual steps. Nothing is marked passed without having been run. Date of run: 18 November 2026, repo branch `vibe/josie-stargazer-demo-33e7b1`.

## Executable checks (ran, all pass)

| # | Check | How | Result |
|---|---|---|---|
| 1 | JS syntax | `node --check app.js` and `node --check config.example.js` (Node v22.23.5) | pass |
| 2 | All pages/assets served with HTTP 200 | `python3 -m http.server 8080` + loopback fetch of `/`, `/index.html`, `/privacy.html`, `/404.html`, `/styles.css`, `/app.js`, `/config.example.js`, `/favicon.svg`, `/assets/portrait-placeholder.svg`, `/assets/scene-placeholder.svg`, `/robots.txt` | pass (10/10 × 200) |
| 3 | HTML well-formed (balanced tags) | Python `html.parser` over `index.html`, `privacy.html`, `404.html` | pass (3/3) |
| 4 | One H1 per page, `lang="en"`, `meta robots noindex` | parser + string checks, all three pages | pass |
| 5 | JSON-LD parses; Person + 4 Services; no address/rating/phone/hours/offers | `json.loads` of the ld+json block + keyword scan | pass |
| 6 | No broken local links/anchors | every `href`/`src` resolved to a file on disk; every `#anchor` found in the target file | pass |
| 7 | No external requests | regex scan for `http(s)://` and protocol-relative `//` in all shipped files; only `schema.org`, `w3.org` xmlns and the localhost test URL occur | pass |
| 8 | No storage/network APIs in JS | grep for `localStorage`, `sessionStorage`, `document.cookie`, `indexedDB`, `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `EventSource` in `app.js`/`config.example.js` | pass (0 hits) |
| 9 | Request form: no `action`, no `method="post"`, no `mailto:`; only allowed fields | parse `#request-form`; field names = service, format, preferred-date, preferred-time, timezone, name, email, note | pass |
| 10 | Sensitive-data warning + summary + demo strings present | string checks in form and `app.js` | pass |
| 11 | `robots.txt` disallows everything (demo) | string check | pass |
| 12 | Required placeholders exact | `[OWNER-APPROVED BIO]`, `[OWNER-APPROVED PORTRAIT]`, `[OWNER-LICENSED IMAGE]`, `[VERIFIED_INSTAGRAM_URL]`, `[VERIFIED_FACEBOOK_URL]` in `index.html`/`config.example.js`; `[CONTROLLER]`, `[CONTACT]`, `[PROCESSORS]`, `[RETENTION]`, `[LEGAL BASIS TO VERIFY]` in `privacy.html` | pass |
| 13 | Accessibility statics: skip link, `label[for]` for every input/select/textarea, `err-*` containers referenced via `aria-describedby`, `:focus-visible` and `prefers-reduced-motion` in CSS | string/CSS checks | pass |
| 14 | Demo banner prominent | “Concept demo” appears in the notice bar, hero and form note | pass |
| 15 | No compliance/certification claims | regex scan for gdpr/wcag + compliant/certified/guarantee without negation | pass |
| 16 | Images: `width`/`height` attributes, below-fold `loading="lazy"` | attribute scan of all `<img>` | pass (2/2) |
| 17 | Size budget | `styles.css` + `app.js` = 44,478 bytes uncompressed (< 100 KB); whole repo excluding `.git` = 121,450 bytes (< 500 KB) | pass |
| 18 | Colour contrast (WCAG formula computed) | text 13.69:1, muted 5.83:1, on-plum 9.39:1, on-plum-dark 12.40:1, on-gold 6.15:1, gold-ink 5.56:1 (5.01:1 on alt bg), error 6.05:1 (5.65:1 on error bg), border-strong 3.51:1, text-on-surface 14.51:1 | pass (all ≥ 4.5:1 text, ≥ 3:1 borders) |
| 19 | Session guide helper (deterministic) | Node harness loading `app.js` with DOM stubs, calling the exposed `guideAnswer`: 19 questions covering price, video call, NL-only, meditation, process, privacy, contact, tarot-as-mirror, daycard, walking, availability; blocked topics (draw a card, predictions, crypto advice, other person's feelings, medical) and 2 unknown questions → exact fallback “Please ask Josie directly so she can confirm.” | pass (19/19) |

| 20 | Relative paths work under a subpath (GitHub Pages layout) | grep `(href|src)="/` in all HTML returns nothing; repo served as `/josefine-0-2/` from a parent dir: 3/3 pages 200 and every referenced asset (css, js, config, favicon, both SVGs, privacy.html, index.html anchors) 200; same 11/11 at domain root | pass |

## Manual / browser checks (not run in this sandbox — no browser available)

Steps to run locally after `python3 -m http.server 8080`:

| # | Check | Steps | Result |
|---|---|---|---|
| 21 | Keyboard navigation | Tab from top: skip link appears and works; all nav links, card buttons, FAQ summaries, form controls, dialog reachable; visible focus ring everywhere | not run |
| 22 | Dialog keyboard operation | Open “What to expect” on a card: focus moves into dialog, Esc closes, focus returns to the opener; backdrop click closes | not run |
| 23 | Form errors | Click Next with nothing selected: error text appears, `aria-invalid` set, focus moves to first invalid field; enter a past date and an invalid email: errors appear and are announced | not run |
| 24 | Timezone display | Step 3: “Detect my timezone” fills the select; the line “Selected timezone: … current time there: …” updates on change | not run |
| 25 | Summary + simulate + reset | Complete the wizard: summary lists all values; “Simulate request” shows “Demo only — nothing has been sent or booked” + sample confirmation; Reset clears everything and returns to step 1 | not run |
| 26 | No persistence | Fill the form, refresh the page: all fields and the result are gone; check DevTools → Application: no localStorage/sessionStorage/cookies entries for the origin | not run |
| 27 | Guide widget in browser | Ask a format question and an off-topic question in the UI; “Clear conversation” empties the log; refresh clears it | not run (logic covered by check 19) |
| 28 | Mobile widths 360 / 390 / 768 / 1440 px | Resize or DevTools device emulation: no horizontal scrollbar, cards stack, nav wraps, hero art hidden below 48em | not run |
| 29 | Reduced motion | Emulate `prefers-reduced-motion: reduce`: smooth scrolling off, no transitions | not run (CSS rule verified statically in check 13) |
| 30 | Console errors | Open both pages with DevTools console open: expect zero errors | not run |
| 31 | No network calls in browser | DevTools Network tab while loading and using both pages: only same-origin requests (the site’s own files); zero third-party requests | not run (static scan covered by check 7) |

## Known limitations

- The wizard, guide and dialog need JavaScript; without JS the page is fully readable and the request form falls back to a mailto instruction (see `<noscript>`).
- Prices are never shown unless the owner sets `verified:true` and `showUnconfirmedPrices:true` in `config.example.js`.
- No payment, booking or messaging is implemented anywhere; `config.example.js` contains no endpoints or secrets.
