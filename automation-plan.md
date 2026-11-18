# Automation plan — future, not executed

This document describes how session requests **could** be automated later, server-side. **Nothing here is implemented or running.** The current demo sends and stores nothing.

## Future flow for real session requests

1. **Client** (static page or WordPress form) sends the request over HTTPS to a server-side endpoint: service type, format, preferred date/time, visitor timezone, name, e-mail, optional short practical note. Never birth dates, health details, documents, relationship histories, religious details or payment data.
2. **Server-side validation**: required fields, e-mail format, date not in the past, timezone from an allow-list (IANA names), note length cap (e.g. 500 chars), and a sensitive-data check/hint (“Please do not include sensitive personal information”).
3. **Anti-spam / rate limiting**: honeypot field, per-IP and per-e-mail rate limits, simple time-based challenge if needed — no third-party captcha by default.
4. **Private request record**: stored in a database or private queue, accessible only to the owner (role-based access), with a timestamp and the visitor timezone recorded alongside the preferred date/time so times can be interpreted correctly.
5. **Timezone handling**: store the preferred date/time plus the visitor's IANA timezone (e.g. `Europe/Amsterdam`); render/notify in the owner's timezone; never rely on the visitor's local clock alone. Manual appointment confirmation stays with Josie — the system never books automatically.
6. **Owner notification**: e-mail (or dashboard entry) to the owner with the request; **visitor acknowledgement**: automatic reply that the request was received and that Josie confirms details personally. No availability is promised automatically.
7. **Deletion / retention**: define a retention period (e.g. delete unanswered requests after N days — [RETENTION]), provide a way for visitors to ask for deletion, and document both. Review every processor (host, mail, form, database, payment if ever added — [PROCESSORS]) and the legal basis for each step — [LEGAL BASIS TO VERIFY]. Owner/legal review required; no GDPR compliance is claimed.
8. **Security**: HTTPS only, server-side validation only (never trust the client), secrets in server environment variables, access logs, regular backups.

## Future AI FAQ (optional, disabled by default)

- A server-side AI assistant could answer FAQ questions about formats, availability, process, privacy and contact.
- It would run **behind the server endpoint**, with a strict system prompt: no readings, no predictions, no medical/legal/financial advice, no claims about another person's feelings, no upselling, no invented prices or slots; unknown questions answer “Please ask Josie directly so she can confirm.”
- **API keys only in server environment variables — never in client-side JavaScript.** The client would only call the site's own endpoint; the endpoint calls the AI provider.
- Log minimally, retain briefly, and review the AI provider as a processor (data processing agreement, retention, EU/EEA handling). Disabled by default; enabling it is a separate, explicit decision by the owner.

## Out of scope

- Newsletter or reminder automation requires a separate scope and explicit, revocable permission — no unsolicited marketing.
- Payment processing is not planned (source mentions PayPal/Tikkie, but no verified checkout links exist; any future payment flow needs its own review).
- No real calendar invitations; appointment confirmation stays manual and personal with Josie.
