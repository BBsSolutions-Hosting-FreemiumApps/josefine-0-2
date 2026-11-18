/* ==========================================================
   Josie Stargazer — concept demo configuration (EXAMPLE)
   ----------------------------------------------------------
   This file is loaded by the demo pages and contains NO secrets,
   NO credentials and NO live endpoints. Copy it to config.js for
   local experiments, or edit the values here for the demo.
   External integrations are disabled by default.
   ========================================================== */
window.JOSIE_DEMO_CONFIG = {
  /* The demo never sends anything, whatever this flag is.
     DEMO_MODE=true keeps the "Concept demo — no requests are sent"
     notices visible and blocks every network call in app.js. */
  DEMO_MODE: true,

  /* Source-listed rates (josiestargazer.wordpress.com, inspected
     8 November 2026). These are SOURCE LISTINGS, NOT verified current
     prices. They are stored separately, each with its own verification
     status, and are never rendered unless verified AND approved. */
  showUnconfirmedPrices: false,
  sourceListedRates: [
    { key: "reading-face-to-face", label: "Face-to-face reading (Netherlands), approx. 30–60 min", amount: 77, currency: "EUR", verified: false, source: "josiestargazer.wordpress.com, 8 Nov 2026" },
    { key: "ritual-addon", label: "Optional small ritual add-on for face-to-face readings", amount: 7, currency: "EUR", verified: false, source: "josiestargazer.wordpress.com, 8 Nov 2026" },
    { key: "daycard-prerecorded", label: "One-card / one-minute prerecorded daycard reading", amount: 7, currency: "EUR", verified: false, source: "josiestargazer.wordpress.com, 8 Nov 2026" },
    { key: "daycard-prerecorded-usd", label: "One-card / one-minute prerecorded daycard reading (USD listing)", amount: 7.77, currency: "USD", verified: false, source: "josiestargazer.wordpress.com, 8 Nov 2026" },
    { key: "online-from", label: "Online 1-to-1 sessions, listings start from", amount: 7, currency: "EUR", verified: false, source: "josiestargazer.wordpress.com, 8 Nov 2026" },
    { key: "meditation", label: "Custom-made meditation sessions", amount: null, currency: null, verified: false, note: "Price on request, per source listing", source: "josiestargazer.wordpress.com, 8 Nov 2026" }
  ],

  /* Contact shown on the site (public contact e-mail only). */
  contactEmail: "stargazerjosie@gmail.com",

  /* Social handles are mentioned on the source site, but the actual
     profile URLs are NOT verified (the homepage links to a WordPress
     mentions archive, and the handle is spelled both @josiestargazer
     and @josiestargzer). Links stay disabled until the owner confirms. */
  social: {
    handle: "@josiestargazer",
    instagramUrl: "[VERIFIED_INSTAGRAM_URL]",
    facebookUrl: "[VERIFIED_FACEBOOK_URL]",
    linksEnabled: false
  },

  /* External integrations: all disabled in this demo.
     A future server-side AI FAQ would be configured ONLY on the
     server (environment variables), never in client-side JS. */
  integrations: {
    serverFormEndpoint: null,   /* demo never POSTs anywhere */
    aiFaqEndpoint: null,       /* future, server-side only, disabled by default */
    analytics: false,
    newsletter: false
  }
};
