# Le Bistro after L39 · The back door

Le Bistro at the end of **L39 · Security Day I** (syllabus v2: L41): frontend security through the attacker's eyes. The site **looks the same**. What changed is what it sends, what it keeps and what it lets run: no secret can sit behind `VITE_` without a robot noticing, the session dies with the tab, text from strangers stays text (and the linter refuses raw HTML), the packages that guests download have no known holes, and the browser is told to run only our own scripts. Everything that was checked, found and left is in [`SECURITY.md`](SECURITY.md).

Lecture: [`../../L39-security/`](../../L39-security/guide.md).

## New in this lecture

- **`SECURITY.md`.** What was checked (with the commands), what was found and fixed (with the OWASP Top 10 2025 category of each finding), what is knowingly left, and how to check it again. This file is the homework of the lecture.
- **Dependencies.** `shadcn` (a command-line tool that copies components into `src/components/ui`) moved from `dependencies` to `devDependencies`; `react-router` went to `^8.5.3` (8.5.0 had two high advisories, fixed in 8.5.1); `npm audit fix` (no `--force`) updated shadcn to 4.24.1, which no longer needs 80 packages. **`npm audit`: 9 findings → 0.** Install: 587 packages → 510.
- **Two new scripts.** `npm run audit` = `npm audit --omit=dev --audit-level=high` (only what guests download; fails on high or critical). `npm run scan` = `scripts/scan-dist.mjs`: searches `dist/` for the shapes of well-known secrets (private keys, AWS, Stripe, GitHub and npm tokens, signed JWTs) and for any value of a `.env` file whose name does **not** start with `VITE_`; it lists `VITE_` values as a reminder that they are public, and fails with exit code 1 when it finds a problem.
- **CI.** `.github/workflows/ci.yml` runs `npm run audit` right after `npm ci`, and `npm run scan` after the size budget.
- **`.env` files.** `.gitignore` now ignores `.env` and `.env.*` (the Vite template ignored only `*.local`, so a plain `.env` would have been committed), except `.env.example`, which explains that `VITE_` means public.
- **Lint rules** in `.oxlintrc.json`: `react/no-danger` (no `dangerouslySetInnerHTML`), `react/jsx-no-script-url` (no `javascript:` links), `react/jsx-no-target-blank` (`target="_blank"` needs `rel="noreferrer"`), `no-eval`. All four are errors.
- **The session lives in `sessionStorage`.** `auth/authStore.ts`: `persist(..., { storage: createJSONStorage(() => sessionStorage) })`. It survives F5 and dies with the tab; other tabs do not share it. One line after the store removes the copy that L30 to L38 left in `localStorage`. The comment says what this does **not** fix: any script on the page can still read the token while the tab is open (an httpOnly cookie needs a server of our own: the Next.js module).
- **Security headers in `vercel.json`**, for every address: a `Content-Security-Policy` (scripts only from our own files, no inline script and no `eval`; inline styles allowed; fonts from Google; images from the API host; requests only to our own address, which the `/api` rewrite makes possible; no plugins; nobody may show the site in a frame), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a `Permissions-Policy` that switches off the camera, the microphone and geolocation.
- **`src/schemas/zod.ts`.** `z.config({ jitless: true })`, and the schemas import `z` from this file. Zod 4 tests whether it may use `new Function()`; under our CSP that test alone writes a violation in the console. The setting lives here and not in `main.tsx`, so that Zod stays out of the first file (L38's budget).
- **Tests: 155 in 27 files** (L38 had 151 in 26). New: `src/security.test.tsx` (4): a guest name `<img src="x" onerror="alert(1)">` in the kitchen queue shows as text and creates no image; the same for a dish description on the menu; the session goes to `sessionStorage` and never to `localStorage`; the old `localStorage` copy is removed when the store loads.
- Version `1.3.0`. No new runtime dependency.

## The numbers (measured on the lecturer's laptop, 2026-12-05)

| | L38 (v1.2) | L39 (v1.3) |
|---|---|---|
| `npm audit` | 9 (6 moderate, 2 high, 1 critical) | 0 |
| `npm audit --omit=dev` (what guests download) | 9 (shadcn was listed as a runtime dependency) | 0 |
| Packages installed by `npm ci` (Windows) | 587 | 510 |
| Packages there only for the shadcn CLI | 244 | 167, and all of them dev-only |
| Where the session lives | `localStorage`, until sign-out | `sessionStorage`, until the tab closes |
| CSP violations in Chrome, 9 pages (strict policy / final policy) | no policy | 20 / **0** |
| `npm run scan` | (did not exist) | 18 files, no secrets |
| JavaScript before the first page (gzip, `npm run size`) | 160.3 kB (2026-10-22) | 160.6 kB (budget 170) |

The 20 violations of the first, strictest policy: 18 `style-src-elem` (two per page: the toast library `sonner` and Radix's scroll lock write `<style>` tags) and 2 `script-src 'eval'` on the two pages with a schema form (Zod's `Function("")` test). Allowing inline **styles** and setting Zod's `jitless` brought it to 0. Inline **scripts** stay forbidden.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check (the tests included) + production build
npm run size      # the first-load budget: run it after the build
npm run scan      # searches dist/ for secrets: run it after the build
npm run audit     # known holes in what the guests download
npm test          # 155 tests
npm run lint      # oxlint, with the four security rules
npm run preview   # the built site, http://localhost:4173
```

**The headers are sent by Vercel only.** `npm run dev` and `npm run preview` do not read `vercel.json`, so the CSP is not active there. To see it work, deploy a preview (`npx vercel`) and open the Console: it must stay empty on every page.

The dish photos and the data come from the Le Bistro API server, so the page needs internet: `vite.config.ts` forwards `/api/...` to https://srmsapi.stepacademy.ge. Test accounts are listed at the top of https://srmsapi.stepacademy.ge/swagger (the staff queue needs `kitchen@itstep.ge` or `waiter@itstep.ge`). Access tokens live 2 minutes. The API is shared by every group of the school: do not use it for security experiments.

## Deploy

Import the folder (or its git repo) in Vercel, or run `npx vercel`. `vercel.json` makes F5 work on every page, forwards `/api` to the real API and sends the security headers. If you add a script or a font from another site, add its address to the CSP first, or the browser will refuse it (and say so in the Console).

## How it was checked

- **On a clean copy**, the way the robot starts: `npm ci` (510 packages), `npm run audit` (found 0 vulnerabilities), `npm run lint` (oxlint 1.89.0: exit 0), `npm run build` (`tsc -b`, then Vite 8.3.5), `npm run size` (160.6 kB, budget 170), `npm run scan` ("18 files in dist/, no secrets found") and `npx vitest run --maxWorkers=2`: **155 tests in 27 files pass** (76 s on a laptop that was short of memory). React 19.3.1, React Router 8.5.3, Zod 4.6.7, Zustand 5.0.15. The workflow has **not been run on GitHub**: the two new steps are checked locally only.
- **The headers** were checked in headless Chrome (puppeteer) against the built `dist/`, served by a small local server that sends the `vercel.json` headers and forwards `/api` the way Vercel does. Nine steps: home, menu, a dish, FAQ, sign in as a student, account, the cart, the table notes, the kitchen page as a student. The policy was tightened and loosened until all nine had 0 CSP violations, 0 console errors and 0 failed requests. After signing in, `localStorage` was empty and `sessionStorage` held `bistro.session`. The site was **not** deployed to Vercel.
- **The tests and rules were checked by breaking the code on purpose** (each change undone afterwards): with `localStorage` back in the store and the clean-up line removed, 2 of the 4 security tests go red; with `dangerouslySetInnerHTML` in `OrderRow`, `npm run lint` fails (`react/no-danger`) and 1 test goes red. Each of the four lint rules was tried on a small file that breaks it.
- **The scan was checked with a made-up secret**: a `.env` with `VITE_MAPS_KEY=demo-maps-key-7f3a91` and `DB_PASSWORD=demo-db-password-55`, both used in a component. The build pasted the `VITE_` value into `dist/assets/index-*.js` (as plain text) and wrote `undefined` for the other one, which is what the lecture shows. The `.env` file and the component were removed afterwards.
- **What React does with hostile text** was checked with React 19.3.1 (`renderToStaticMarkup` and `createRoot` in jsdom): text in `{}` is escaped; `dangerouslySetInnerHTML` is not; `javascript:` links (also with spaces and capitals) are replaced with a line that throws "React has blocked a javascript: URL as a security precaution."; `data:` links are not changed.
- **Not tested here, on purpose:** no request was sent to the shared Le Bistro API to test its security (a forged token, another user's order, a changed price, a student calling staff endpoints). The lecture uses what the API's Swagger page documents for those cases, and one measured answer that the app itself receives (403 for a role that is not allowed). Testing someone else's server needs their written permission.
- **Known:** see "Known and accepted" in `SECURITY.md`.
