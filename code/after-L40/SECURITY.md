# Security · Le Bistro Admin

The back office is the part of Le Bistro an attacker wants most: it holds the revenue, and
in sprint 2 it will change the menu. Security Day (L41) wrote the checklist; this file starts
on day one of the project and is checked again at the review (syllabus L44).

This file says **what was checked**, not that the app is "secure".

## What was checked (sprint 1, 2026-12-06)

| Check | How | Result |
|---|---|---|
| Who may open which page | `src/App.test.tsx`: a guest goes to `/login`; a waiter signs in and sees "Managers only" | pass |
| The server is the lock, not the guard | `src/pages/OverviewPage.test.tsx`: a waiter who edits the role in sessionStorage gets past the guard; the API's 403 is shown and no number appears | pass |
| Where the session lives | `src/auth/session.test.ts`: both tokens in sessionStorage, nothing in localStorage | pass |
| Two-minute tokens | `session.test.ts`: an expired token is refreshed once; two requests at once lead to ONE refresh; a revoked chain signs out; a 403 never triggers a refresh | pass |
| Signing out | `App.test.tsx`: the session and the cached numbers are gone (the app also calls `POST /auth/logout`; that call is not tested) | pass |
| CSV injection | `src/dishes/csv.test.ts`: `=HYPERLINK(…)`, `+1`, `@SUM` are written as text | pass |
| Keys in the built files | `npm run scan` (`scripts/scan-dist.mjs`) | no secrets in 8 files |
| Known holes in packages | `npm run audit` (`npm audit --omit=dev --audit-level=high`) | 0 vulnerabilities |
| Raw HTML, `javascript:` links, `eval` | `oxlint` with `react/no-danger`, `react/jsx-no-script-url`, `react/jsx-no-target-blank`, `no-eval` | 0 errors |
| Content-Security-Policy | `vercel.json` headers, served locally with those headers; 7 steps (login, dishes, sort, select, filter, overview, phone menu) in headless Chrome | 0 violations, 0 script errors (the console does show the 404s of the three missing photos) |

## Known and accepted

- **Any script on the page can read the tokens** while the tab is open (sessionStorage). The defences are the CSP, no raw HTML, and a 2-minute access token. The Next.js module moves the session into an httpOnly cookie.
- **The dishes are public.** `GET /enterprise/dishes` answers anyone; the table filters on the client. That is fine for a menu. A list of customers would be filtered and paged by the server, never sent whole to the browser.
- **The API is shared by the whole class.** An Admin token can create, change and delete dishes for everyone, and `POST /admin/seed/reset` wipes the database for everybody. This app never calls the reset endpoint; sprint 2 only edits dishes after a confirmation dialog.
- **The guards are signs.** `RequireAuth` decides what the app shows. Every Admin endpoint is checked again by the API (401 without a token, 403 for another role).

## How to check again

```bash
npm ci
npm run lint && npm run audit
npm test
npm run build && npm run size && npm run scan
```

Then deploy a preview and open every page with DevTools open: no line that starts with "Refused to…".

## Reporting

Found something? Do not open a public issue: write to the lecturer.
