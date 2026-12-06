# Security of Le Bistro (v1.3.0)

Written on 2026-12-05, in L39 (Security Day I). This file says **what was checked**, what was found and fixed, and what is knowingly left. It does not say that the site is secure: nobody can prove that. It says what we looked at, so that the next person can look further.

Le Bistro is a single-page app (Vite + React 19) deployed on Vercel. It has **no server of its own**: the data, the accounts and every permission live in the Le Bistro API (https://srmsapi.stepacademy.ge), which this project does not own. So this file covers what a front end can do: what we send to the browser, what we keep there, what we let run, and the packages we install.

## What was checked

| # | Check | Command or method | Result |
|---|---|---|---|
| 1 | Secrets in the code and in the git history | `git grep -n -i "key\|secret\|token\|password"`, `git log -p -S "VITE_"` | Only test fixtures (fake tokens such as `header.payload.signature`) and form labels |
| 2 | Is `.env` ignored? | `git check-ignore -v .env` | **Was not** (the template ignores only `*.local`). Fixed: F1 |
| 3 | Secrets in what guests download | `npm run build`, then `npm run scan` | 18 files, nothing found. A test with a made-up `VITE_` value showed that Vite pastes it into `dist/` as plain text |
| 4 | Raw HTML and `javascript:` links | `git grep -n "dangerouslySetInnerHTML\|innerHTML\|javascript:"` | None in `src/`. Now a lint error: F2 |
| 5 | Where the session token lives | DevTools → Application, after signing in | `localStorage`, for weeks. Fixed: F3 |
| 6 | Known holes in packages | `npm audit` | 9 (6 moderate, 2 high, 1 critical). Fixed: F4, F5 |
| 7 | Install scripts | `hasInstallScript` in `package-lock.json` | 1 of 651 entries: `fsevents` (macOS only, not installed on Windows) |
| 8 | Third-party scripts | `index.html`, `dist/index.html` | None. One stylesheet from Google Fonts |
| 9 | Security headers | the deployed headers, then `vercel.json` in headless Chrome | None sent. Fixed: F6 |
| 10 | Route guards | `src/routes/RequireAuth.tsx` | A UI guard only; the API checks the token and the role on every request (documented in its Swagger page) |
| 11 | Query cache between users | `src/queries/*`, `src/lib/queryClient.ts` | The profile and "my orders" keys contain the user's e-mail, and signing out clears the whole cache: the next user on the same tab never sees the last one's data |

## Found and fixed

| | Finding | OWASP Top 10 2025 | Risk | Fix | Kept by |
|---|---|---|---|---|---|
| F1 | `.env` was not in `.gitignore` | A02 Security Misconfiguration | A future key would be committed and pushed | `.env`, `.env.*` ignored; `.env.example` explains `VITE_` | `npm run scan` in CI |
| F2 | Nothing stopped raw HTML or `javascript:` links | A05 Injection | One `dangerouslySetInnerHTML` with a guest's text = XSS | Lint rules `react/no-danger`, `react/jsx-no-script-url`, `react/jsx-no-target-blank`, `no-eval` | `npm run lint` in CI; `security.test.tsx` (guest name, dish description) |
| F3 | The session token lived in `localStorage` | A07 Authentication Failures | On a shared computer it stayed for weeks; any script could read it | `sessionStorage` (dies with the tab); the old copy is removed | `security.test.tsx` (2 tests) |
| F4 | The `shadcn` CLI was a runtime dependency, with 8 advisories (1 critical) in its tree | A03 Software Supply Chain Failures | On the developer's laptop and in CI only (never in `dist/`), but install-time attacks live there | Moved to `devDependencies`; `npm audit fix` (4.24.1, 80 packages fewer) | `npm run audit` in CI |
| F5 | `react-router` 8.5.0: two high advisories (GHSA-2rq8-3rm6-2w8f, GHSA-qhgm-jj2j-75wj) | A03 Software Supply Chain Failures | Both are about server rendering, which this app does not use; the patch was free | `^8.5.3` | `npm run audit` in CI |
| F6 | No security headers | A02 Security Misconfiguration | An injected script could run and send data anywhere; any site could frame ours | CSP (`script-src 'self'`, `connect-src 'self'`, `frame-ancestors 'none'`, …), nosniff, referrer and permissions policies in `vercel.json`; Zod `jitless` | 0 violations on 9 pages in headless Chrome (re-run after every new script or font) |

## Known and accepted

- **A script on the page can still read the token** while the tab is open (`sessionStorage` shortens the window, it does not close it). The real defences are F2 and F6. Moving the token into an httpOnly cookie needs a server of our own: the Next.js module (syllabus L59).
- **`style-src 'unsafe-inline'`.** Two libraries (`sonner`, Radix's scroll lock) write `<style>` tags. Injected CSS can change how the page looks, but cannot run code. A nonce would remove it, but needs a server that writes a new nonce into every page.
- **The test accounts are public** (listed in the API's Swagger page, for learning). Anyone can sign in as a student, a waiter or the kitchen. This is the school's choice for a teaching API, not a bug in this app.
- **CORS is not protection.** The API answers requests from any program; it only refuses to let other websites' JavaScript read its answers. The token and the role checks on the server are the lock.
- **The API itself was not tested.** It belongs to the school. Its security behaviour (401 for a missing or expired token, 403 for a wrong role, 404 for another user's order, prices taken from the database) is what its Swagger page documents, not something we tried to break.
- **HSTS** is added by Vercel on its domains, according to Vercel's documentation. Not measured: the site was not deployed in this lecture.
- **Dev tools have advisories from time to time.** `npm run audit` checks only what guests download, on purpose (a CI that is always red gets ignored). Run `npm audit` by hand every week or two.

## How to check again

```bash
npm ci
npm run audit          # 0 high or critical in what guests download
npm run lint           # the four security rules
npm run build && npm run scan
npx vitest run src/security.test.tsx
git check-ignore -v .env
```

After a deploy: open every page with DevTools → Console open. A red line that starts with "Refused to…" is the CSP blocking something: allow the smallest thing that fixes it, never `'unsafe-inline'` or `'unsafe-eval'` for scripts.

## Reporting a problem

Found something? Do not open a public issue: write to the course lecturer in private, with the steps to see it. Do not test the shared API to prove it.
