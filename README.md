# Josie Stargazer — concept demo website

A calm, static concept demo for **Josie Stargazer** (readings and meditation, source: josiestargazer.wordpress.com, inspected 8 November 2026). Built on the BBs template repo (see `AGENTS.md` / `NOVAMIRA.md`); the previous iteration lives in the `josefine-0-1` repo.

**This is a concept demo. No requests are sent, nothing is stored, no bookings or payments are made.** The whole site is marked `noindex`.

## Run locally

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/>. No build step, no dependencies, no external requests (fonts, CDNs, analytics, embeds are all absent on purpose). All links and assets use **relative paths**, so the site renders correctly from a domain root, from a subpath (e.g. the GitHub Pages project URL `…github.io/josefine-0-2/`), and via the local server — but not via `file://`.

## Files

| File | Purpose |
|---|---|
| `index.html` | Home: hero, session formats, request process, about, FAQ + "Session guide — demo" helper, request wizard, contact |
| `privacy.html` | Draft privacy page with owner/legal placeholders |
| `styles.css` | One central stylesheet, design tokens in `:root` (warm off-white / muted plum / restrained gold), system fonts |
| `app.js` | Vanilla JS: in-memory request wizard, deterministic local FAQ helper, dialog, timezone display, price rendering |
| `config.example.js` | Demo config: `DEMO_MODE=true`, source-listed rates with `verified:false`, social links disabled, all integrations off. No secrets, no endpoints |
| `assets/` | Local SVG placeholders: `[OWNER-APPROVED PORTRAIT]`, `[OWNER-LICENSED IMAGE]` |
| `wordpress-options.md` | Three deployment routes for the real site (options only — nothing executed) |
| `automation-plan.md` | Future server-side request pipeline and AI FAQ (plan only — nothing executed) |
| `tests.md` | Test cases with honest pass/fail/not-run results |

## What is intentionally NOT in this demo

- No sending of anything: the request form is simulated in memory only; there is no POST, no automatic mail client, no localStorage, no real calendar invitations. Refresh clears everything; there is a Reset button.
- No prices: `showUnconfirmedPrices=false`, so every format shows "Price to be confirmed". Source-listed rates (€77 face-to-face, €7 ritual add-on, €7/US$7.77 daycard, online from €7, meditation on request) are kept only in `config.example.js` with `verified:false` and are never rendered.
- No payment processing (the source mentions PayPal/Tikkie, but no verified checkout links exist).
- No invented biography, location, qualifications, testimonials, credentials, availability or business registration. `[OWNER-APPROVED BIO]`, `[OWNER-APPROVED PORTRAIT]`, `[OWNER-LICENSED IMAGE]` stay placeholders until the owner approves content.
- Social links stay disabled: the handle is `@josiestargazer` (spelled `@josiestargzer` once on the source), and the homepage links to a WordPress mentions archive, not verified profiles. `[VERIFIED_INSTAGRAM_URL]` / `[VERIFIED_FACEBOOK_URL]` remain disabled in `config.example.js`.
- The "Session guide — demo" is a deterministic local keyword helper, not an AI and not a spiritual advisor. It only answers format/availability/process/privacy/contact questions; anything else gets "Please ask Josie directly so she can confirm." It never gives readings, predictions, medical/legal/financial advice, claims about another person's feelings, or upselling. A future server-side AI FAQ is described in `automation-plan.md` only, disabled by default; any AI keys would live in server environment variables, never in client JS.
- Readings are framed as personal reflection — never as proven predictions or guaranteed outcomes; no therapeutic benefit or cures are claimed.
- No cookies, no trackers, no cookie banner (none needed). Demo pages carry `meta robots noindex` and `robots.txt` disallows everything; `_headers` keeps `*.pages.dev` previews noindex too.
- SEO: one H1, unique title/description, draft Person/Service JSON-LD with confirmed name and services only (no fabricated address, ratings, availability or credentials). Production canonical/og:url/og:image are added only after owner approval with the real domain — no domain is invented here.

## Owner verification checklist (before any real use)

1. Approve or replace every `[PLACEHOLDER]`: bio, portrait, licensed image, privacy page fields (`[CONTROLLER]`, `[CONTACT]`, `[PROCESSORS]`, `[RETENTION]`, `[LEGAL BASIS TO VERIFY]`), social URLs.
2. Confirm current prices; only then set `verified:true` and `showUnconfirmedPrices:true` in the config.
3. Confirm the real Instagram/Facebook URLs and enable the links.
4. Confirm town/address for face-to-face sessions (currently: Netherlands only, no town published) and any legal business identity for the footer.
5. Have the privacy page reviewed by someone with legal knowledge; do not claim GDPR compliance.
6. Only then choose a deployment route (`wordpress-options.md`), set the production domain, canonical and sitemap, and switch `robots.txt` from `Disallow` to `Allow`.

## Honest test results

See `tests.md`. Automated checks that were run in the sandbox are marked **pass**; interactive/browser checks that could not be run here are marked **not run** with manual steps — nothing is marked as passed without having been run.
