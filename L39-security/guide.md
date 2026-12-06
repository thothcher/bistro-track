# L39 · The back door: lecturer guide

**Security Day I: frontend security through the attacker's eyes.** Le Bistro track, lecture 13 (syllabus v2: **L41**, React lecture 14). The third lecture of the third five.
**Deck:** [`index.html`](index.html), 51 slides. **Code:** starts from [`../code/after-L38`](../code/after-L38), ends at [`../code/after-L39`](../code/after-L39).
**Students' sheets:** [`classwork.md`](classwork.md), [`homework.md`](homework.md). **Masterclass script:** [`masterclass.md`](masterclass.md). **Design brief:** [`design.md`](design.md).

---

## In one minute

| | |
|---|---|
| **Students learn** | How an attack goes (look around, get in, search, take) and the one rule of the day (attack only your own code); a route guard is a sign, not a lock; what a JWT is (readable, sealed, not secret); the trust boundary (what the browser may decide, what only the server may); `VITE_` means public, and what to do when a key reaches git (rotate first); XSS: what React escapes, what `dangerouslySetInnerHTML` and `innerHTML` do, what React 19 blocks (`javascript:`) and does not (`data:`), allow-listing URLs; where a token can live and what each place costs; reading `npm audit` (does it reach the guest? who brought it?); the lock file, `npm ci`, install scripts; typosquatting; third-party scripts and SRI; what CORS does and does not; security headers and a Content-Security-Policy built from the console; the OWASP Top 10 2025 as a map |
| **Le Bistro gets** | `SECURITY.md`; `.env` ignored and `.env.example`; `scripts/scan-dist.mjs` (`npm run scan`); `npm run audit` (`--omit=dev --audit-level=high`); both in CI; four lint rules (`react/no-danger`, `react/jsx-no-script-url`, `react/jsx-no-target-blank`, `no-eval`); the session in `sessionStorage` (the old `localStorage` copy removed); `shadcn` in `devDependencies`, `react-router` 8.5.3, `npm audit fix`; a CSP and three more headers in `vercel.json`; `src/schemas/zod.ts` (`jitless`); `src/security.test.tsx` (4 tests). **27 test files, 155 tests.** Version 1.3.0 |
| **Students' project** | v1.3: `SECURITY.md` (checked, found, fixed, left) with at least three findings fixed, one commit each; Plus: a CSP in `vercel.json` with a clean console on the deployed site, a test that user text stays text; Pro: `npm run audit` and `npm run scan` in CI, and a pull request that proves the scan turns red |
| **The two problems** | 1. The kitchen door has no lock: a guard in the browser, a token that lived for weeks, a key one build away from every guest, HTML from strangers. 2. A delivery at the back door: 587 packages from strangers, a critical in the audit, look-alike names, scripts from other sites, and a CORS rule that locks nothing |
| **The two answers** | 1. Draw the line, then check what crosses it: the server says no, the page only helps; nothing secret behind `VITE_`; text stays text; the token dies with the tab. 2. Read, pin, limit: two questions per finding, the lock file and `npm ci`, copied names; a CSP so that only our scripts run, even after something got in |
| **AI** | Classwork 2: a CRAFT prompt for a safe review form, then the students **attack the AI's code** with five inputs from the lecture. The Masterclass rebuilds the whole audit of Le Bistro v1.3 with one prompt |

**Numbers** (all measured on the real code, on the lecturer's laptop, 2026-12-05, unless they say "documented"):
- **`npm audit` on v1.2 (code/after-L38):** 9 findings (6 moderate, 2 high, 1 critical). 8 come through the `shadcn` CLI 4.22.1, which the generator had put in `dependencies`: `cross-spawn` (critical, GHSA-ghv9-86vm-4v8m, "command injection on Windows when spawning batch files"), `body-parser` (high), `hono` and `@hono/node-server` (moderate), `minimatch`, `@ts-morph/common`, `ts-morph`, `shadcn` itself. The 9th is direct: `react-router` 8.5.0, two high advisories about server rendering and its data format (GHSA-2rq8-3rm6-2w8f, GHSA-qhgm-jj2j-75wj; fixed in 8.5.1). Move shadcn to dev: `--omit=dev` drops from 9 to 1. `react-router@^8.5.3`: 0. `npm audit fix` (no `--force`): shadcn 4.24.1, 80 packages removed, **0 in total**. (On 2026-10-22 the same project had 7 high findings and `--force` offered `shadcn@1.0.0`: audits change weekly.)
- **Packages:** 39 names in package.json (20 + 19). `npm ci` on Windows: **587** installed. Walking the lock file from each name: 147 reached from what the app uses, 157 only by dev tools, **244 only by the shadcn CLI**. After the fix: 510 installed, 167 for shadcn, all dev-only. Lock file: 651 entries → 574. Install scripts: one entry (`fsevents`, macOS only, not installed on Windows).
- **`VITE_` in the build:** a made-up `VITE_MAPS_KEY=demo-maps-key-7f3a91` appears letter for letter in `dist/assets/index-5mDOf78B.js`; `DB_PASSWORD` becomes `undefined`. The Vite template's `.gitignore` ignores `*.local` only: a plain `.env` is **not** ignored.
- **React 19.3.1 with hostile text** (`renderToStaticMarkup` and `createRoot` in jsdom): `{text}` is escaped; `dangerouslySetInnerHTML` is raw; `javascript:alert(1)` and `" JavaScript:alert(1)"` become `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`; `data:text/html,…` is **not** changed.
- **The student token** of the Le Bistro API: a JWT, HS256, 727 characters, role claim `Student`, issuer `LearningApiEngine`, 120 seconds between `nbf` and `exp`.
- **CSP, 9 pages in headless Chrome** (local server with the `vercel.json` headers): the strictest policy gave **20 violations** (18 `style-src-elem`, two per page, from `sonner` and Radix's scroll lock; 2 `eval` from Zod's `Function("")` test on the two pages with a schema form). With `'unsafe-inline'` for styles and Zod's `jitless`: **0 violations, 0 console errors, 0 failed requests**. After sign-in: `localStorage` empty, `sessionStorage` has `bistro.session`.
- **Headers of real sites** (one GET each, 2026-12-05): GitHub CSP 4,398 characters, no inline script, `frame-ancestors 'none'`; Stripe 1,824, no inline script; Hacker News 310 and Vercel 3,586, inline script allowed; a Wikipedia article 4,541, inline script and `'unsafe-eval'`; google.com report-only; react.dev, vite.dev, www.wikipedia.org, BBC News: no CSP; srms.stepacademy.ge and its API: no CSP, no HSTS, no nosniff. Almost everyone with a CSP allows inline styles. Our `vercel.json` CSP: 289 characters.
- **CORS on the real API** (`GET /api/v1/enterprise/categories` with an `Origin` header): srms.stepacademy.ge and localhost:4200 get their own name back in `Access-Control-Allow-Origin` with credentials; localhost:5173 and evil.example get **200** with no CORS header; curl gets the same 516 bytes.
- **npm** (`npm view` and the downloads API, week 2026-11-28 to 12-04): `crossenv` is a "security holding package" with 2,522 downloads a week (the real `cross-env`: 38,369,957); `zod-js`, `lodahs` and `flatmap-stream` are holding packages; `dom-purify` does not exist (404); `zod` 466 million a week, `dompurify` 111 million, `react` 281 million.
- **Documented, not tried** (the API's Swagger page): register is "ALWAYS a Student"; an order "snapshots DB prices"; another user's order is a 404; the admin dashboard answers 401 for a missing or expired token (with `X-Token-Expired`) and 403 for a valid token with the wrong role. **Measured:** the admin account on the staff queue gets 403 with `"Your token is valid, but your role is not allowed to access this endpoint."`.
- **Not done, on purpose:** no forged token, no tampered price and no student request to staff endpoints were sent to the shared API. A request to do that was refused during the preparation, and that refusal is the lesson of slide 12. The resend demo (slide 9) is a simulation that says, answer by answer, which part was measured and which is documented.

---

## Before class

- [ ] Your Le Bistro from L38 runs (or copy `code/after-L38`, `npm install`). **No new packages** today: everything is configuration, two scripts and one test file.
- [ ] **Run `npm audit` on your copy of `code/after-L38` the day before.** Advisories are published every week: your numbers will not be the slide's 9. Write yours on the board and use them; the triage demo (slide 31) shows the slide's numbers and says the date.
- [ ] **Try every demo once** (slides 4, 8, 9, 11, 13 to 21, 29, 31, 34 to 38, 40). They run in the deck with no internet. Click once inside a demo before you type: the deck's keys are switched off there.
- [ ] **Road 2 of slide 13, live:** sign in as `student@itstep.ge` in `code/after-L39` (`npm run dev`), open DevTools → Application → Session Storage → `bistro.session`, change `"role":"student"` to `"kitchen"`, reload, open `/kitchen`. You see the page frame and an error where the orders should be: the guard believed the edit, the server did not. Try it once before class: it takes a minute and it is the strongest moment of the first half.
- [ ] **The CSP live (optional):** `npx vercel` on `code/after-L39` gives a preview URL with the real headers. Open it with the Console visible; then, in a branch, remove `'unsafe-inline'` from `style-src` and deploy again: the red lines of slide 38 appear. `npm run dev` and `npm run preview` do **not** send the headers.
- [ ] **The rule of the day:** the Le Bistro API is shared by every group of the school. Say it twice: we test only our own code. If a student wants to try something on the API, the answer is "on your own server, or not at all".
- [ ] Fonts come from Google Fonts: with no internet the deck still works with fallback fonts. Everything else in the deck is offline.
- [ ] Run the Masterclass prompt once (a few minutes) and keep the answer open.
- [ ] `code/after-L39` open in a second VS Code window, with `SECURITY.md` showing.
- [ ] Remind the students: their shop uses DummyJSON, and their L32 login stores DummyJSON's token in `localStorage`. That is their first finding.

---

## Learn it first (50 minutes)

### 1. The attacker's habit
Every attack has four moves: **look around** (read what the site sends: the JavaScript, the requests, the storage), **get in** (a stolen token, a guessed password, a key left in the code, an endpoint that never asks), **search** (change ids, call what the page never calls), **take** (copy data out, often through the page itself). Move 1 is free and legal: everything a site sends is public. That is why the first half is about what we send.

### 2. Permission
White hats test with written permission (their own code, an employer's, a bug bounty with published rules). Grey hats test without asking and tell the owner afterwards: still illegal in most countries. Black hats break in for money. Our rule: **only our own code**. The school API is not ours.

### 3. A guard is a sign, not a lock
`RequireAuth` reads the session from the browser's storage. The guest can edit that storage, or skip React entirely with "Copy as fetch". The guard decides **what the guest sees**; the server decides **what the guest gets**. Keep the guard (it is good UX), never call it security.

### 4. A JWT is a postcard with a wax seal
Three Base64 parts: header, payload, signature. The payload is readable by anyone (jwt.io): no secrets in it. The signature is computed with a key that only the server has; change one letter of the payload and the seal no longer matches, so the server refuses the token. **Readable is not secret; sealed is not encrypted.**

### 5. The trust boundary
Everything in the browser helps the guest: a hidden link, a redirect, a Zod message, a disabled button, a price on a card. Everything that protects data happens on the server: the price charged, the roles, the account type, the token's age. The same Zod schema can run on both sides (the Next.js module); in a Vite app, the server part belongs to the API.

### 6. `VITE_` means public
Vite pastes the value of every `import.meta.env.VITE_*` into the JavaScript at build time. Names without the prefix are not exposed (they become `undefined`). So the prefix is a promise: "I agree that every guest reads this". Fine for a publishable key with a domain limit, never for a payment or database key. (Next.js: `NEXT_PUBLIC_`; Create React App: `REACT_APP_`.)

### 7. A key in git: rotate first
A pushed key is public from the moment of the push: clones, forks and bots have it. Order: **rotate** at the provider (the old key dies), stop tracking `.env`, ignore it and add `.env.example`, read the provider's logs, add a scan to CI. Rewriting history is optional and last. GitHub's push protection blocks known key formats in pushes to public repositories by default (since 2024); do not click "allow".

### 8. XSS and React
Cross-site scripting: a stranger's text becomes code in another guest's browser. React escapes everything in `{}`. Three ways out: `dangerouslySetInnerHTML`, `el.innerHTML = …` (plain DOM, as in L15), and user-controlled URLs. If you need HTML, sanitize it (DOMPurify) or render Markdown with a library that escapes by default. Lint rule: `react/no-danger`.

### 9. URLs from users
React 19 replaces `javascript:` URLs with a line that throws. It does not touch `data:` or other schemes. For any address a user typed: `new URL(value)` (throws for non-addresses) and allow only `http:` and `https:`. **Allow a list, do not block a list.**

### 10. Where a token can live
| | survives F5 | other tabs | next week | script can read | script can use |
|---|---|---|---|---|---|
| a variable | no | no | no | yes | yes, while open |
| sessionStorage | yes | no | no | yes | yes, while open |
| localStorage | yes | yes | yes | yes | yes |
| httpOnly cookie | yes | yes | until expiry | **no** | yes (the browser sends it) |

No place is safe from XSS: a script on the page can at least act as the guest while the page is open. Storage decides how long a stolen token lives. The defence against XSS is no raw HTML and a CSP.

### 11. Reading `npm audit`
Two questions per line: **does this code reach the guest?** (look at `dist/`, or ask `npm audit --omit=dev`) and **who brought it?** (the "via" chain). Then the smallest action: move a CLI to `devDependencies`, take a patch version, or a plain `npm audit fix`. Never `--force` blind: it installs major versions. In CI, check what guests download, on "high" or worse, or the robot is always red and ignored.

### 12. The lock file and install scripts
`package.json` has ranges; `package-lock.json` has one exact version and its hash for every package. `npm ci` installs exactly the lock and fails if it disagrees: use it in CI and on Vercel. Install scripts (`postinstall`) run as you, on your laptop, before you read anything: Shai-Hulud (2025) spread that way. npm: `--ignore-scripts`; pnpm 10: off by default, approve one by one.

### 13. Typosquatting
A package one typo away from a famous one (`crossenv` for `cross-env`). npm replaces the ones it catches with "security holding packages", which still get downloads. Copy install commands from the official docs; look at the npm page (downloads, repository, last publish) before you install; question every new name in a pull request. AIs sometimes suggest names that do not exist, and attackers register them.

### 14. Third-party scripts
Every script on a page can read every field and send it anywhere. British Airways (2018): 22 changed lines in a library on their own server copied card data for about two weeks (about 380,000 payments; a £20 million fine in 2020). Defences: fewer scripts (fewest on checkout), pin CDN files with `integrity="sha384-…"` (SRI), and a CSP.

### 15. CORS
CORS is the browser's rule about **reading** answers from another origin in a guest's browser. It never stops anyone from **asking**: curl, Postman and servers ignore it. `Access-Control-Allow-Origin: *` to "fix a CORS error" does not make an API safer or less safe; it lets every website's JavaScript read the answers. Le Bistro avoids CORS completely: the Vite proxy (dev) and the `vercel.json` rewrite (prod) keep everything on one origin.

### 16. Security headers and a CSP
`Content-Security-Policy` tells the browser what may run and load on the page; `X-Content-Type-Options: nosniff`; `Referrer-Policy`; `Permissions-Policy`; HSTS (Vercel adds it). Build a CSP from the console: start strict, deploy (or serve the headers locally), read every red "Refused to…" line, allow the smallest thing that fixes it, **never** `'unsafe-inline'` or `'unsafe-eval'` for scripts. A CSP is the only defence on today's list that still works after something got in.

### 17. The OWASP Top 10, 2025
A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures (new, bigger), A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Logging and Alerting Failures, A10 Mishandling of Exceptional Conditions (new). Today touches A01, A02, A03, A05, A07 and a little A08. The full tour, with a server, is Security Day II (syllabus L60).

### Check yourself
1. A student hides the "Delete" button for guests. Is the dish safe? *(Only if the server checks the role on DELETE.)*
2. `VITE_STRIPE_SECRET` is in `.env`, `.env` is ignored by git. Leak? *(Yes: the build pastes it into dist/.)*
3. A key was pushed last week. First step? *(Rotate it at the provider.)*
4. Which of `{text}`, `dangerouslySetInnerHTML`, `href={url}` needs your own check in React 19? *(The second always; the third for anything except `javascript:`.)*
5. The token is in an httpOnly cookie. Can an XSS still hurt? *(Yes: it can send requests as the guest while the page is open. It cannot take the cookie away.)*
6. `npm audit` says critical in `cross-spawn` via `shadcn`. Does it reach the guest? *(No: a CLI. Move it to devDependencies, then update.)*
7. The API answers 200 to evil.example with no CORS header. Is the data protected? *(The data was sent; the browser hides it from evil.example's JavaScript. The API is protected by the token, not by CORS.)*
8. Which CSP directive stops an injected `<script>`? *(`script-src 'self'`, without `'unsafe-inline'`.)*

---

## The 120 minutes

| Time | Block | Slides | What happens |
|---|---|---|---|
| 0:00 | Hello | 1–4 | Greeting (the audit report card); the contents; the route; **today's goal unveiled** (real terminal: audit 9 → 0, scan, CSP 0, 155 tests) |
| 0:03 | Questions | 5–6 | Backup questions from L38 (a lazy default export, `RootCrash`, the chart and the budget); the v1.2 homework check |
| 0:11 | Problem 1 | 7–10 | **The kitchen door has no lock?** (Copy as fetch); **four case files** (Optus, Uber, British Airways, Shai-Hulud: black bars lift one by one); **edit and resend** (the simulated DevTools); "What would we need?" |
| 0:16 | Solution 1 | 11–25 | Four moves; three hats and **the rule**; **a guard is a sign** (three roads, the real `RequireAuth`); **the JWT postcard** (change the role); **the trust boundary sorter**; `VITE_` means public; **find the key in dist/**; **rotate first** (order game); **the XSS lab** (four ways, a sandboxed page); escaped / raw / blocked / not blocked + `safeUrl`; **where should the token live?**; recipe: sessionStorage; mistakes; quiz; **lab check** (auth-4, auth-3) |
| 0:40 | Classwork 1 | 26 | Audit your own shop: look around, write SECURITY.md |
| 0:55 | Break | 27 | Doors closed (lock your laptop) |
| 1:05 | Problem 2 | 28–30 | **A delivery at the back door** (the real audit); **39 names, 587 packages** (the dots); "What would we need?" |
| 1:10 | Solution 2 | 31–42 | **The audit triage** (real 9 findings, three actions); recipe: package.json and CI; the lock file and install scripts; **spot the fake name**; British Airways redrawn; **the CORS lab** (five origins, measured); **headers of real sites**; **build a CSP** (three switches, the real runs); recipe: `vercel.json`; **OWASP 2025**; mistakes; quiz |
| 1:32 | Classwork 2 with AI | 43 | A safe review form by prompt, then five attacks on the AI's code |
| 1:47 | Masterclass | 44–46 | One prompt for the whole audit |
| 1:55 | Wrap-up | 47–51 | Recap, flip cards, homework v1.3, thirteen lectures, next time (the admin dashboard) |

**The first half is dense: 15 slides in 24 minutes. Running late?** Cut in this order: 24 (quiz), 23 (mistakes: read one), 22 (the recipe: read the two lines), 20 (the URL slide: say "React blocks `javascript:`, not `data:`; allow `http` and `https`"), 18 (rotate: say the answer), 16 (`VITE_`: one sentence, then slide 17 shows it). Second half: 42 (quiz), 41 (mistakes: read one), 40 (OWASP: point at the five gold tiles), 33 (lock file: one sentence each), 35 (British Airways: one sentence), 37 (headers: point at GitHub, react.dev and our row). **Never skip** 9 (resend), 12 (the rule), 13 (the guard), 14 (the JWT), 17 (find the key), 19 (the XSS lab), 21 (the token's home), 25 (lab check), 31 (triage), 36 (CORS), 38 (CSP) or the classworks. In the Masterclass, show the parts (44) and the short version (46), and skip the live run.

---

## Classwork 2 with AI and the Masterclass

**Classwork 2 with AI** (slide 43, 15 minutes). Students prompt an AI for a review form (name, rating, text, optional website) that treats every field as hostile, then **attack the result** with five inputs from the lecture: `<img src=x onerror=alert(1)>` as text, `javascript:alert(1)` and `data:text/html,hi` as the website, a `target="_blank"` without `rel`, a 5,000-character text and a rating of 9, and `npm run lint` with `react/no-danger` on. They write in `AI.md` what held, what broke and the follow-up prompt that fixed it.
- The check is **not** "it renders". It is: **which of the five attacks did you try, and what happened?**
- The AI's usual mistakes (raw HTML "for line breaks", `startsWith("http")`, no `rel`, no `.max()`, tests of the happy path only, a new sanitizer package for a field that needs none) and the follow-up prompts are in [`classwork.md`](classwork.md).

**Masterclass** (slides 44–46, 8 minutes). One prompt describes the whole audit of Le Bistro v1.3:
1. **The prompt, part by part.** Each press opens one part; for each, one sentence: what would the AI do without it?
2. **Run it, then check it.** Show the answer and go through the six checks, ending with "paste `<img src=x onerror=alert(1)>` as your display name".
3. **The short version.** The same five parts as one paragraph; each part lights up. Ask what the Target loses without "never touch a server we do not own".

**Before class:** run the Masterclass prompt once and keep the answer open. The exact texts are in [`masterclass.md`](masterclass.md).

---

## The demos

All of them run in the page, offline. **Click once inside the demo first** (the deck's keys are switched off inside the labs).

| Slide | Demo | How |
|---|---|---|
| 4 | Today's goal | The curtain lifts on the real terminal output of the end of the lecture |
| 8 | Four case files | Press next: the black bars lift one by one (what, how, what was taken, the same mistake in our shop) |
| 9 | Edit and resend | Pick a request, change the token or the body, **Send again**. Green badge = measured answer, yellow = what the API's docs say. Try: register with `"role": "Admin"`; an order with `"total": 0.01`; another user's order |
| 11 | Four moves | Press next four times; the parts each move touches light up |
| 13 | Two roads (three) | Press next: road 2 (DevTools edit, the guard believes it, the API says 403), road 3 (Console: no React at all) |
| 14 | The JWT postcard | "Change the role to Admin": the payload changes, the seal does not match, 401. Press again to go back |
| 15 | Which side of the line? | Click a card to move it (to sort → browser → server); Check; Again |
| 17 | Find the key in dist/ | Type "key", then "password"; switch `VITE_MAPS_KEY` ↔ `MAPS_KEY`; click files in the tree |
| 18 | Rotate first | Drag the rows (or arrow keys), "Check order", "Show answer"; each row types its command in the terminal |
| 19 | The XSS lab | Four modes. The small page runs in a sandboxed frame: `steal()` only writes a red line inside it. Edit the review text too. The grey box is what real React 19.3.1 printed |
| 21 | Where should the token live? | Ask the room per column, then click the black boxes; next shows the two notes |
| 29 | 39 names, 587 packages | Press next three times: dev tools, the shadcn CLI, the 80 that today's fix removes. Every dot is one real package |
| 31 | The audit triage | Press the three actions in order; the counters and the terminal follow the real runs |
| 34 | Spot the fake name | Four rounds; click a name, both reveal with real download numbers |
| 36 | CORS | Click the five origins: the server's answer (left) is always 200; only the browser's decision (right) changes |
| 37 | Headers of real sites | A table, measured; our row at the bottom |
| 38 | Build a CSP | Three switches: inline styles, Zod `jitless`, "an XSS gets in". 20 → 2 → 0 violations, then the injected script is blocked |
| 40 | OWASP 2025 | Press next: the five tiles of today, then the five for later |

---

## The live build, step by step

You turn Le Bistro v1.2 into v1.3. Do not type everything: **type** the `.gitignore` lines, the store change and the CSP; **copy** the rest from `code/after-L39`.

Part 1 (before the break):

1. **Look around, like move 1** (slides 16, 17). In v1.2: `git grep -n -i "key\|secret\|token"`; `git check-ignore -v .env` (prints nothing: not ignored); `npm run build`; search `dist/` in VS Code (files to include: `dist`). DevTools → Application: the session in `localStorage`.
2. **`.env`** (slide 18): append `.env`, `.env.*`, `!.env.example` to `.gitignore`; copy `.env.example`.
3. **The scan** (slide 17): copy `scripts/scan-dist.mjs`, add `"scan"` to package.json, `npm run build && npm run scan`. Then the proof: a `.env` with a made-up `DB_PASSWORD`, use it in a component, build, scan: red. Remove both.
4. **Lint rules** (slides 19, 23): the four rules in `.oxlintrc.json`. Put a `dangerouslySetInnerHTML` in `OrderRow`, `npm run lint`: an error. Undo.
5. **The session** (slide 22): `createJSONStorage(() => sessionStorage)` and the clean-up line in `authStore.ts`; copy `src/security.test.tsx`; `npx vitest run src/security.test.tsx`.

**Checkpoint 1:** `git commit -am "L39: .env ignored, a dist scan, lint rules against raw HTML, the session in sessionStorage"`.

Part 2 (after the break):

6. **The audit** (slide 31): `npm audit` (write the numbers). Move `shadcn` to `devDependencies` (`npm install -D shadcn`), `npm audit --omit=dev`; `npm install react-router@^8.5.3`; `npm audit fix`; `npm audit`.
7. **The robot** (slide 32): the `audit` script; two steps in `ci.yml`.
8. **The headers** (slide 39): the `headers` block in `vercel.json`; `src/schemas/zod.ts` and the two imports in `schemas/auth.ts` and `schemas/tableNotes.ts`. `npm run build && npm run size` (Zod must stay out of the first file: about 160 kB). If you have a Vercel preview, deploy and open the Console.
9. **`SECURITY.md`**: copy it, then go through the "Found and fixed" table with the room.

**Checkpoint 2:** your app equals `code/after-L39`. `git commit -am "L39: audit, headers, SECURITY.md"`.

---

## When something breaks

| You see | Cause | Fix |
|---|---|---|
| fonts fall back to the system font on the deployed site; Console: "Refused to load the font…" | `font-src` does not list `https://fonts.gstatic.com` | add it (and `https://fonts.googleapis.com` to `style-src`) |
| dish photos missing; "Refused to load the image…" | the photos come from `https://srmsapi.stepacademy.ge` | add it to `img-src` |
| toasts appear without style; "Refused to apply inline style…" | `sonner` and Radix write `<style>` tags | `'unsafe-inline'` in `style-src` (styles only) |
| "Refused to evaluate a string as JavaScript because 'unsafe-eval'…" on the sign-in page | Zod 4 tests `new Function()` | `z.config({ jitless: true })` in `src/schemas/zod.ts`, and every schema imports `z` from there |
| `npm run size` fails after the Zod change | `jitless` was put in `main.tsx`, which pulls Zod into the first file | move it to `src/schemas/zod.ts` |
| no CSP at all on `npm run dev` / `npm run preview` | only Vercel reads `vercel.json` | test on a deploy preview |
| API calls fail on the deploy with "Refused to connect…" | `connect-src 'self'` and a call that does not go through `/api` | call `/api/...` (the rewrite), not the API's full address |
| `npm audit fix` says "fix available via `npm audit fix --force`" | the fix is a major version | read what it would install; move CLIs to `devDependencies` first; usually a plain `npm audit fix` or a patch is enough |
| `npm run scan` fails on a word that is not a secret | a `.env` value of 6 or more characters that is also an ordinary word in the bundle | use a longer, unique value, or remove the unused `.env` line |
| signed in, opened a new tab: signed out | `sessionStorage` is per tab | expected; "Duplicate tab" in Chrome copies it |
| the security tests pass even with `localStorage` | the old store module was cached | the test uses `vi.resetModules()` and a dynamic `import()`; keep that part |
| oxlint ignores a rule name | a typo in the rule, or an old oxlint | `npx oxlint --version` (we used 1.89.0); the names are `react/no-danger`, `react/jsx-no-script-url`, `react/jsx-no-target-blank`, `no-eval` |

---

## Questions students ask

- **"Is the JWT encrypted?"** No. It is signed: anyone can read it, nobody can change it without the server's key. Never put a secret in it.
- **"Then why not keep the token in a cookie?"** An httpOnly cookie is better (no script can read it), but it needs a server of our own to set it. Next.js does that (syllabus L59). Until then, `sessionStorage` and no XSS.
- **"Can I hide a key with obfuscation, or by splitting it in two?"** No. The browser has to put it back together to use it; DevTools shows it in the request. A secret in the browser is not a secret.
- **"Vercel has an Environment Variables page. Does that hide `VITE_` values?"** No. Vercel passes them to the build, and Vite pastes them into the JavaScript. Only a server function keeps a value on the server.
- **"Is HTTPS enough?"** It protects the road, not the ends. XSS, a leaked key and a guard without a server check all work over HTTPS.
- **"Is it legal to read a site's JavaScript?"** Reading what a site sends you is normal; every browser has DevTools. Using it to get in where you have no permission is not.
- **"Why does the school API accept any origin with curl?"** Every API does: CORS is a browser rule. The API is protected by tokens and roles.
- **"Our critical is in a dev tool. Can we ignore it?"** Read it. A dev tool cannot hurt guests, but it runs on your laptop and in CI, with your tokens (Shai-Hulud). Update it soon; it just does not block a release.
- **"Isn't `'unsafe-inline'` for styles a hole?"** A small one, and a common one (GitHub, Stripe and Wikipedia do it). Injected CSS can change looks, not run code. The dangerous word is `'unsafe-inline'` in `script-src`.
- **"Will the AI write secure code if I ask?"** Often almost. Classwork 2 is the answer: ask, then attack.
