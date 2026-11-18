# NOVAMIRA.md — conversie-instructie naar bewerkbare WordPress/CrocoBuilder-blokken

Doel: dit template foutloos vertalen naar native, visueel bewerkbare CrocoBuilder-elementen. Novamira MCP volgt deze regels bij de omzetting. De vaste volgorde staat in AGENTS.md en luidt: eerst Global Style Tools, dan assets en basisstructuur, daarna de Theme Builder, en ten slotte header, footer en secties.

## 0. Vereiste invoer

- **css/style.css is verplichte invoer.** Zonder dat bestand blijven berekende waarden onopgelost: bedenk ze niet, maar laat ze open tot de CSS er is. Reken vaste waarden altijd uit de werkelijke tokens in het aangeleverde bestand; de tabellen hieronder gelden voor de standaardtokens en wijken af zodra de klant het :root-blok aanpast.
- **Inhoud is geen onderdeel van de conversie.** Ontbrekende bedrijfsgegevens, taalkeuzes, dienstnamen, FAQ-antwoorden of formuliervelden blijven [placeholders]; de converter verzindt nooit inhoud.

## 1. Import-scope van de Global Style Tools

- Importeer **het volledige css/style.css** in de CrocoBuilder Global Style Tools: de :root-tokens worden global styles en álle component-classes blijven als CSS-classes werken.
- Elementen krijgen hun oorspronkelijke classes mee (CSS-classes-veld van het element). Builder-instellingen gebruik je alleen voor wat een class niet kan: structuur (Grid-kolommen, containerbreedte) en elementtypes.
- **Bij conflict wint de class**: vul geen inline builder-stijlen in die een geïmporteerde class dupliceren; pas de class aan, niet het element.
- Fonts in de Global Styles: alleen als /assets/fonts/ woff2-bestanden bevat; anders de system-ui-stack uit --font-family overnemen. Nooit een Google Font of ander CDN toevoegen.
- scroll-behavior: smooth en prefers-reduced-motion blijven uit de geïmporteerde CSS werken; er is geen aparte builder-instelling nodig.

## 2. Berekende CSS-waarden naar builder-instellingen

Reken alle calc()- en clamp()-waarden uit het aangeleverde css/style.css. Standaardtabel (bij --spacing-unit: 8px):

| CSS | Vaste waarde |
|---|---|
| calc(--spacing-unit × 0.5) | 4px (nav-CTA blok-padding) |
| calc(--spacing-unit × 1) | 8px |
| calc(--spacing-unit × 1.5) | 12px (notice, skip-link, site-header__inner, btn, faq__answer, review__author) |
| calc(--spacing-unit × 2) | 16px (container padding-inline, gaps) |
| calc(--spacing-unit × 3) | 24px |
| --space-section: 5rem | 80px desktop, 48px onder 640px (token-override in @media 40em) |
| .hero: calc(--space-section × 1.5) | 120px desktop, 72px mobiel |
| --container-max: 72rem | 1152px (contentbreedte van het template) |
| --radius / --radius-small | 12px / 8px |
| --shadow | 0 2px 8px rgba(0,0,0,.08) |
| clamp h1 | 32px mobiel tot 48px desktop |
| clamp h2 | 24px mobiel tot 32px desktop |
| .hero__subtitle | 18px (1.125rem), max-width 45rem (720px) |
| --line-height | 1.6 (hero-titels 1.2-1.25) |

**Breakpoints:** de CSS gebruikt 30em (480px, nav-vercompacting) en 40em (640px, token-override). Stelt de builder custom breakpoints in op 480/640px; kan dat niet, gebruik dan de dichtstbijzijnde builder-breakpoint (meestal 768px) en controleer het resultaat visueel.

**Statussen en gedrag (hover/focus):** neem de kleuren over uit de CSS, niet zelf kiezen:

| State | Waarde |
|---|---|
| .site-nav__link:hover/:focus | kleur --color-primary |
| .btn--primary:hover/:focus | achtergrond --color-primary-dark |
| nav-CTA :hover/:focus | achtergrond --color-primary-dark, tekst --color-on-primary |
| .skip-link | onzichtbaar tot :focus (top: 1rem), zit in het paginatemplate, niet per pagina |

Focusstijlen lopen op :focus; controleer na omzetting of de builder-states (normal/hover/focus/visited) niets hebben overschreven.

## 3. Grids, gaps en betweenstanden

Auto-fit en minmax() kunnen niet als waarde in de invoervelden van een visuele builder; CrocoBuilder Grid ondersteunt wél een handmatige kolomdefinitie via CSS Grid-sporen. Per sectie:

- **3 kaarten** (.cards, .reviews): 3 kolommen desktop, 2 kolommen vanaf ~640px, 1 kolom mobiel (auto-fit minmax(16rem, 1fr) geeft deze tussenstand). Kan de builder maar twee stappen: 3 desktop / 1 mobiel en het verschil expliciet accepteren.
- **2 kaarten**: 2 kolommen desktop, 1 kolom mobiel.
- **Gaps**: .cards en .reviews 16px, .faq 8px (komt uit de classes; niet opnieuw als builder-getal invullen).

## 4. Secties, container en data-section-attributen

- **.container** is geen per-element class maar de containerinstelling van het template: contentbreedte 1152px, padding-inline 16px. Stel dat één keer in; herhaal de class niet per Block.
- Elke sectie draagt een anker-id (ook de hero: id="hero") én een **data-section-attribuut** met het sectielabel. Gebruik het label als naam van het CrocoBuilder-blok. Elke sectie wordt een **Block met tag section**; het oorspronkelijke id en de classes komen mee als blokattributen. Ondersteunt de builder geen vrij data-*-veld, dan vervalt data-section zonder gevolg: het is conversiehulp, id en classes zijn de blijvende ankers.
- Kaarten binnen een sectie komen in een Grid-element, elke kaart apart als Block met tag article (of figure).
- Vaste labels: hero, services, reviews, about, faq, contact (like-for-like); page-header (paginakop-blok); text (tekstblok); team (team-grid); pricing (prijstabel/-kaarten); gallery (afbeeldingen-grid met lightbox); cta (CTA-banner); posts (blog-/berichtengrid, JetEngine-loop indien regel 7); form (JetFormBuilder, geplaatst volgens regel 5); map (kaart-blok, embed volgens de klik-om-te-laden-regel).

## 4b. Header, footer en notice-balk (Theme Builder)

De HTML-commentaarmarkers (header:start/end, footer:start/end) vervallen na omzetting; het WordPress-header/footer-template is de nieuwe bron van waarheid. Vertaaltabel:

| HTML | CrocoBuilder |
|---|---|
| header.site-header + class | Block met tag header; sticky + achtergrond + onderrand blijven uit de class |
| .site-header__inner (flex, space-between, wrap) | Flex-container |
| .site-header__brand | Link-element met class (of Heading met link erin) |
| nav.site-nav | Nav Menu-element met class site-nav |
| nav-CTA (.site-nav__link--cta.btn.btn--primary) | menu-item met extra CSS-klassen, of aparte Link naast het Nav Menu |
| footer.site-footer + p's | Block met tag footer; Flex-wrap met twee Text-elementen met classes |
| aside.notice (boven de header) | aparte boven-pagina-regio of bovenaan in de header-template, altijd vóór .site-header |

De skip-link (href="#main") en main met id="main" zitten in het paginatemplate (body-regio van de Theme Builder), niet in header- of footer-template.

## 5. Knoppen (Link), navigatie, FAQ (Collection+Accordion) en formulieren (JetFormBuilder)

- CrocoBuilder kent géén apart Button- of Form-element: elementen met classes btn en btn--primary worden **Link-elementen** met die classes; de tekstkleur komt uit --color-on-primary. Een submitknoop binnen een formulier hoort bij het formulier (JetFormBuilder).
- Navigatie-CTA: pas de btn-classes toe op het WordPress-menu-item (extra CSS-klassen), of plaats de CTA als aparte Link-element naast het Nav Menu-element; op mobiel blijft de CTA altijd zichtbaar als knop. Submenu's maximaal één niveau diep.
- FAQ-secties (details/summary) worden een **Collection-element met gedrag Accordion**; **default: alle items dicht, net als native details** (een open item is een bewuste keuze van de opdrachtgever). Heeft de builder geen Collection-Accordion, dan core Details-elementen behouden of een JetEngine-listing met accordion-gedrag.
- Reviews (figure/blockquote) worden een quote- of testimonial-blok.
- Formulieren zijn géén CrocoBuilder-element: bouw het formulier in **JetFormBuilder** en plaats het via het JetForm-blok of de JetFormBuilder-shortcode. Velden met labels, browser-validatie, honeypot als verborgen veld, privacyzin en (indien van toepassing) een niet-vooraf-aangevinkt akkoordveld. Verwerken gebeurt via de bestaande n8n-webhook of Forms-integratie, zonder capture-diensten van derden.
- **Contact-zonder-formulier:** bevat de sectie data-section="contact" alléén een mailto-Link, dan blijft dat zo, tenzij de opdrachtgever een formulier vraagt. Dan: JetFormBuilder-formulier met velden naam, e-mail, bericht (als [placeholder]-labels zolang niet aangeleverd), honeypot en privacyzin, geplaatst binnen dezelfde contact-sectie; de mailto-link blijft als val-terug-optie; het sectielabel blijft contact (form is alleen voor een zelfstandige formulierpagina).

## 6. Externe inhoud, taal en schema/head

- Embeds (YouTube, Maps, Calendly) volgens de klik-om-te-laden-regel: statische link naar de bron, de iframe laadt pas na klik, altijd met title en loading="lazy".
- Statistieken blijven cookieloos: geen cookie-consent-plugin nodig.
- **Meertaligheid:** de pluginkeuze (WPML of Polylang) maakt de beheerder vóór de omzetting vast; de converter kiest niet. De taalwissel komt in de header als tekstlinks (geen vlaggen). Het Theme Builder-header/footer-template geldt voor alle talen: vertalingen via de string-vertaling van de plugin, template níét dupliceren. De tweede taal zelf is een [placeholder] tot die is aangeleverd.
- **Head-tags en JSON-LD:** komen uit de vertaling (SEO-plugin of code-snippet in de head-regio van het template). Heeft de SEO-plugin een eigen LocalBusiness-module: precies één bron — schakel die module uit zodra de eigen snippet uit de HTML is overgenomen. De FAQPage-schema wordt uit dezelfde [placeholders] gevuld als de zichtbare FAQ-Collection en blijft daarmee in sync: geen eigen FAQ-module van de plugin ernaast.

## 7. Wanneer een JetEngine-CPT?

- Statische, eenmalige kaarten op een one-pager blijven statische CrocoBuilder-elementen.
- Maak pas een JetEngine-CPT met velden en Listing Grid als items **afzonderlijk beheerd, hergebruikt of op archiefpagina's getoond** moeten worden (bijv. blogposts, teamleden, portfolio). Verzonnen CPT's voor drie statische dienstkaarten zijn fout.

## 8. Volgorde van de omzetting

1. css/style.css volledig importeren in de Global Style Tools (tokens én classes landen dus eerst).
2. Assets uploaden naar de WordPress Media Library (beschrijvende bestandsnamen worden de mediatitel); pagina's aanmaken; JetEngine-CPT's alléén indien regel 7 dat voorschrijft.
3. In de CrocoBuilder **Theme Builder eerst het paginatemplate (of conditieknooppunt) aanmaken en de weergaveconditie instellen**; skip-link en main met id="main" horen bij dit template.
4. Header, footer en notice-balk bouwen en aan dat template toewijzen.
5. De body opbouwen: per pagina de secties (gevonden via de data-section-attributen) omzetten volgens de regels hierboven, met de containerinstelling uit regel 4 als templatebreedte.
