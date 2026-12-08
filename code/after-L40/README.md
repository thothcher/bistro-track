# Le Bistro Admin · after L40 (sprint 1)

The back office of Le Bistro: a **new app** next to the shop, for the managers. It reads the same
Le Bistro API (`srmsapi.stepacademy.ge`) and adds what only an Admin may see. Built in the first
sprint of the Admin Dashboard (syllabus L42); sprint 2 (L43) adds editing, charts and polish.

| | |
|---|---|
| Version | 0.1.0 · sprint 1 |
| Pages | Login · Overview · Dishes · Orders (sprint 2) · Managers only · Not found |
| Tests | 29 in 5 files (Vitest, Testing Library, MSW 3) |
| First-load JavaScript | 143.2 kB gzip (budget 150 kB; the login and dishes pages are lazy) |
| `npm audit --omit=dev` | 0 vulnerabilities |
| Content-Security-Policy | 0 violations on 7 steps, served locally with the `vercel.json` headers |

## What is inside

- **The plan:** [`BACKLOG.md`](BACKLOG.md): stories with points and "Done when", the sprint 1 board, sprint 2, stand-up notes.
- **The frame (app shell):** `src/layouts/` (a sidebar, a header with the page name and the account menu, a sheet on phones). `App.tsx` nests the routes: the guard, then the frame, then the page. Only `<Outlet />` changes when you click in the sidebar.
- **The doors:** `src/routes/RequireAuth.tsx` (signed in? the right role?) and `src/pages/LoginPage.tsx` (React Hook Form + Zod; back to the page you asked for). The guard is a sign: the API answers 403 to any role but Admin.
- **The session:** `src/auth/` (Zustand in sessionStorage, as in the shop since L39). The access token lives 2 minutes, so `authApi()` refreshes it quietly, **one refresh at a time** (refresh tokens rotate, and the API cancels the chain when an old one is used again).
- **The data:** `src/queries/admin.ts`, all of it in one place: the dishes and categories (public) and the dashboard (Admin only).
- **The table:** `src/dishes/`, TanStack Table **9** (`useTable`, features registered in `tableFeatures`): sorting, search, filters, 10 rows per page, row selection by the dish's id, a CSV export that writes formulas as text.
- **Security from day one:** [`SECURITY.md`](SECURITY.md), the CSP and headers in `vercel.json`, the lint rules, `npm run audit` and `npm run scan` in CI.

## Run it

```bash
npm ci
npm run dev          # http://localhost:5173, /api is forwarded to the real API
```

Sign in with the seeded Admin account. Its e-mail and password are at the top of the
[Swagger page](https://srmsapi.stepacademy.ge/swagger) (the waiter and kitchen accounts show the
"Managers only" page). **The API is shared by the whole class:** never call `POST /admin/seed/reset`.

```bash
npm test             # 29 tests, no internet needed (a fake API answers)
npm run build        # type-check, then build to dist/
npm run size         # first-load JavaScript against the 150 kB budget
npm run scan         # no key, token or .env value in dist/
npm run audit        # known holes in the packages the managers download
npm run lint         # oxlint
```

## Deploy

Push to GitHub and import the repository in Vercel. `vercel.json` forwards `/api/*` to the API,
sends every other address to `index.html`, and adds the Content-Security-Policy and three
security headers.

## How it was checked (2026-12-06)

- `npm ci` (Node 24), `tsc -b`, `oxlint` (0 warnings), `vite build` (Vite 8.3.5), size 143.2 kB, scan clean, audit 0, **29 tests pass**.
- Versions: React 19, React Router 8.5, TanStack Query 5.104, **TanStack Table 9.3.1**, Zustand 5, React Hook Form 7 + Zod 4, Tailwind 4, Radix (shadcn), MSW 3, Vitest 5.
- Broken on purpose, one change at a time, and caught by a test: no single refresh (the "refreshes ONCE" test fails), a refresh on 403, a guard without the role, row ids by position or by default (the selection test after a new fetch fails), a CSV without the formula guard, and a pager that receives the whole `table` object (with the React Compiler it stays on "Page 1 of 3"; without the compiler it works). Removing a table feature or writing v8 code (`useReactTable`, `getCoreRowModel`) fails `tsc`.
- The built app was served locally with the `vercel.json` headers and the API answers recorded on 2026-12-06, and driven in headless Chrome (login, dishes, sort, select, filter, overview, phone menu): 0 CSP violations, 0 script errors.
- **Not checked:** a real Vercel deploy, the CI workflow on GitHub, and the refresh flow against the real API after a real two-minute wait (it was checked against the fake API; one real refresh was tried by hand and the refresh token changed, as documented).
