# WordPress deployment options for the real Josie Stargazer site

Three possible routes. **These are options, not actions** — nothing here has been executed, and no migration, purchase or DNS change is forced or recommended by default. Choose together with the owner.

Current situation: the site lives on hosted WordPress.com (source: josiestargazer.wordpress.com, Maywood/Varia theme, Jetpack forms). Free WordPress.com plans do not allow arbitrary plugins or custom code, so the options below depend on the actual plan.

## Route A — Stay on the current WordPress.com site

Rebuild the core sections of the existing site with native WordPress blocks and the existing (Jetpack) form:

- Hero, session formats, process, about, FAQ and contact as native blocks, so the content stays editable by the owner without code.
- Use the existing Jetpack contact form for real requests (name, e-mail, preferred date/time, short note); configure its notification e-mail and spam protection in Jetpack settings.
- Keep the "concept demo" behaviour out of production: the demo wizard and demo disclaimers belong to this repo only.
- Plain pasted HTML is **not** automatically fully editable in the block editor — rebuild sections with native blocks so Josie can edit text and images herself.
- Do not promise arbitrary JS/plugin installation on a free plan; if a feature is needed that the current plan does not allow, that points to route B.

## Route B — Paid WordPress.com plan

First verify the **actual plan** and admin permissions, and check the **current** WordPress.com feature documentation before selecting anything (plans and features change; no price assumptions are made here).

- Official WordPress.com docs (checked November 2026) state that plugins and custom code (including the Code Editor / custom CSS on themes that support it) are now available on **all paid plans**, not only Business. The Business plan additionally offers tools such as staging, SFTP access and advanced developer tools.
- With a paid plan you could embed this static demo as a page (custom HTML block or a small custom plugin), but the recommended approach is still native blocks plus Jetpack forms, so the owner keeps editing without a developer.
- A custom domain can be connected on paid plans; verify domain ownership, DNS settings, SSL and mail continuity before switching anything.
- Verify in the current docs whether the specific code/plugin features you want are available on the exact plan before buying anything.

## Route C — Optional migration to self-hosted WordPress (e.g. Hostinger)

Only if the owner wants full control. Before anything else:

1. **Back up and export**: WordPress → Tools → Export gives an XML of content (posts/pages/media references) — this is **not a full site backup**. Also take a full backup via the host (files + database) and separately inventory and download any approved media (images) from the Media Library.
2. Check theme, widget and form differences: the current site uses Maywood/Varia and Jetpack forms; on a new host those may differ (block theme vs classic, Jetpack vs another form plugin).
3. Check redirect capabilities: inventory the old URLs (sitemap/crawl) and plan 301 redirects so existing links keep working.
4. Check domain and DNS ownership, e-mail continuity (mailboxes/forwarding), SSL certificates, and a rollback plan.
5. Rebuild the content with native blocks so it stays editable — do not just paste raw HTML.
6. Test on a staging environment first if the host offers one.

No migration is forced; routes A and B keep the existing site and its audience intact.

## What this demo repo maps to

- `index.html` sections map 1:1 to native blocks (hero, services grid, text, about, FAQ accordion, form, contact).
- `styles.css` design tokens map to the theme's global styles / additional CSS (paid plans) or a block theme's `theme.json`.
- The demo request wizard is **not** part of any production route; in production the Jetpack form (routes A/B) or a small form plugin (route C) handles requests, per `automation-plan.md`.
