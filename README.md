# BBs Site Template

Starter-template voor alle BBs HTML-sites: semantische HTML5, één centraal CSS-bestand met design tokens en BEM-classes, en maximale omzetsnelheid richting WordPress/CrocoBuilder.

Nieuwe site of klant: klik **Use this template** bovenaan en noem de repo naar de site.

## Snelstart

1. Use this template, repo naar de klant of site vernoemen.
2. Bestaande site? Inventariseer vóór de domeinkoppeling de oude URLs en zet 301-redirects in _redirects (Cloudflare Pages) of .htaccess (eigen server).
3. Koppel de repo aan Cloudflare Pages via de GitHub Git-integratie: main is productie, elke branch of PR krijgt een eigen preview-URL. Het meegeleverde _headers-bestand voorkomt dat de *.pages.dev-host naast het klantdomein geïndexeerd wordt.
4. Domein koppelen in de Cloudflare DNS.
5. Optioneel Pages CMS: activeer klantbewerking pas nadat .pages.yml structured fields voor tekst en beelden bevat; een kale HTML-entry opent anders ook head, header en footer voor de klant.

Vlak voor livegang: doorloop de go-live-checklist in **AGENTS.md** (geen placeholders meer, JSON-LD gevalideerd, sitemap/robots.txt/llm.txt bijgewerkt, redirects getest, .pages.yml bewust aan of uit).

Voor een snelle preview van dit template zelf kan ook GitHub Pages (workflow: Static HTML). Let op: een private repo publiceert dan een openbare site; echte klantsites altijd via Cloudflare Pages uitrollen.

## Meer weten

- Volledige documentatie en werkwijze: branch **readme** (Use this template kopieert alleen main, dus deze splitsing vervuilt nieuwe sites niet)
- Code-standaard en AI-werkafspraken: **AGENTS.md** in de repo-root
- Conversie naar WordPress: **NOVAMIRA.md** in de repo-root
- Codespaces werkt meteen: devcontainer staat klaar, preview met python3 -m http.server 8000
