# L40 · The back office: lecturer guide

**Admin Dashboard, sprint 1: a team, a frame, doors and a table.** Le Bistro track, lecture 14 (syllabus v2: **L42**, React lecture 15). The fourth lecture of the third five, and the first of the back-office project (sprint 2 is syllabus L43, the review L44, Demo Day L45).
**Deck:** [`index.html`](index.html), 53 slides. **Code:** a **new app**. It starts from pieces of [`../code/after-L39`](../code/after-L39) (the session store, the API helper, the CSP, CI) and ends at [`../code/after-L40`](../code/after-L40) (Le Bistro Admin 0.1.0).
**Students' sheets:** [`classwork.md`](classwork.md), [`homework.md`](homework.md). **Masterclass script:** [`masterclass.md`](masterclass.md). **Design brief:** [`design.md`](design.md).

---

## In one minute

| | |
|---|---|
| **Students learn** | How a team plans a week: stories (As a … I want … so that …), points, a Done-when list, a sprint that fits; stand-up and pair programming (driver and navigator); a board with a limit on Doing, one branch and one pull request per story, "done means merged". Contract first: read the API's answers before the first component. An **app shell**: a layout route with `<Outlet />`, a sidebar that becomes a sheet on phones, a not-found page inside the frame. **Doors**: `RequireAuth` with roles, the role from `/auth/me`, a clean "Managers only" page, and the API's 403 as the real lock. Two-minute tokens and rotating refresh tokens: **one refresh at a time**. A headless table, **TanStack Table v9**: features registered once, the row-model pipeline (all → filtered → sorted → this page), columns, sorting, global and column filters, pages and the reset a tick later, selection by `getRowId`; v8 vs v9; client vs server paging; the React Compiler trap (a child that receives `table` never redraws); an accessible table (`<th scope>`, `aria-sort`, named checkboxes, a live count) |
| **Le Bistro Admin gets** | Everything: `BACKLOG.md` (sprint 1 with seven stories and 20 points, sprint 2 planned, stand-up template); `layouts/` (AppShell, Sidebar, UserMenu, nav.ts); `routes/RequireAuth.tsx`; `pages/` (Login, Overview, Dishes, status pages); `auth/` (Zustand session in sessionStorage, `session.ts` with the shared refresh); `queries/admin.ts`; `dishes/` (the v9 table, the pager, a safe CSV export); `vercel.json` with the CSP from L39; CI with test, build, size, audit and scan. **29 tests in 5 files.** Version 0.1.0 |
| **Students' project** | Sprint 1 of **their own back office** for their shop, in pairs: `BACKLOG.md`, the frame, a DummyJSON login with roles (`emilys` is an admin), and a users or products table in TanStack Table v9. Plus: filters, `getRowId`, CSV with the formula guard, `aria-sort`. Pro: server paging with `manualPagination`, and the shared refresh |
| **The two problems** | 1. "A back office by Friday?": two developers and no plan; both build the login, nobody builds the table, and the two-minute token turns up on Thursday. 2. 28 dishes and four questions from the manager, and a hand-made table with three bugs: the API's array sorted in place, an empty "Page 5 of 1", ticks that jump to another dish |
| **The two answers** | 1. A sprint (stories, points, Done-when, a board, pairs, pull requests), then a frame (one layout route) and doors (guards with roles as signs, the API's 403 as the lock, one quiet refresh). 2. A headless table: it keeps the rules and calculates the rows from a little state; rows know their id; we draw our own accessible markup; the browser for 28 rows, the server for thousands |
| **AI** | Classwork 2: a CRAFT prompt for a DummyJSON users table in **v9**, then six checks (the imports, `tsc`, `getRowId`, 5 admins, oldest first, a formula as text). The Masterclass builds the whole of sprint 1 from one prompt |

**Numbers** (measured on 2026-12-06 unless they say "documented"):
- **The Le Bistro API** (sent by the lecturer with the seeded Admin account from the Swagger page; read-only requests only): login answers `{ accessToken, refreshToken, expiresIn: 120 }`: an access token of 715 characters, a refresh token of 88, and **no role**. `GET /auth/me` → `"role": "Admin"`, `"displayName": "Ana Admin"`. One `POST /auth/refresh` returned a **new** refresh token (rotation). `GET /enterprise/dishes`: **28 dishes, 8,388 bytes**, including two test rows written by somebody into the shared API (`ჰჰჰ`, **$10,000**, id 28; `bvvbv`, $50, id 33); Khinkali (id 34, $2.50) is the only dish not on the menu. Five categories: starters 7, main courses 6, Bakery & Pastries 3, desserts 6, drinks 6. `GET /enterprise/admin/dashboard`: 27 orders, $2,309.50 revenue, 17 active orders, 10 active users, 22 registered users, five top dishes. `GET /enterprise/dishes/paged?page=N&size=10`: 3,198 / 3,116 / 2,257 bytes; page 4 is an empty list with `hasNext: false` (63 bytes); no sort parameter is documented.
- **Documented, not tried:** an expired token gets 401 with `X-Token-Expired: true`; another role gets 403 (the body on slide 14 is the one the API sent that day for another Admin-only refusal); using an old refresh token again revokes the whole chain. No request was sent as somebody else's account, and nothing was written to the API. **Never call `POST /api/v1/admin/seed/reset`**: it wipes the shared database for every group.
- **DummyJSON** (the students' API): `emilys` / `emilyspass` signs in; `/auth/me` says `admin`. `oliviaw` is a moderator (`/users/6`), `averyp` a user (`/users/16`). The login answer has no role either. `/users?limit=0&select=role`: **208 users: 5 admins, 10 moderators, 193 users**. `/products?limit=0`: 194 products, **306,438 bytes**; `/products?limit=10&skip=10&select=title,price&sortBy=price&order=desc`: **648 bytes**.
- **TanStack Table on npm** (api.npmjs.org, week 2026-11-28 to 12-04): 8.21.3 had **26,669,430** downloads, 9.3.1 **7,354,322**; all of v8 30.7 M, all of v9 10.6 M: three of four downloads are still v8. 9.0.0 was released on 2026-08-04.
- **The app** (`code/after-L40`, clean copy, Node 24): `tsc -b`, oxlint 0 warnings, Vite 8.3.5 build, **143.2 kB** first-load JavaScript (budget 150 kB), `npm run scan` clean, `npm audit --omit=dev` **0**, **29 tests in 5 files** (App 7, session 5, Overview 2, DishesTable 12, csv 3). Served locally with the `vercel.json` headers and the recorded API answers, driven in headless Chrome on 7 steps (login, dishes, sort, select, filter, overview, phone menu): **0 CSP violations, 0 script errors**.
- **Broken on purpose, one at a time** (the evidence on the mistakes slides): one refresh per request → "refreshes ONCE when two requests find out at the same time" fails ("Wrong e-mail or password, or the session has ended."); a refresh on 403 → "does not refresh for a plain 403" fails (`expected 1 to be +0`); a guard without roles → "lets a waiter sign in, but not into the back office" fails ("Unable to find role=heading and name /for managers/i"); no CSV guard → "turns a formula into plain text" fails; row ids by position (or no `getRowId`) → "keeps the selection on the same dish when the list itself changes" fails (`expect(element).toBeChecked()`); a pager that receives `table` → with the React Compiler `expected 'Page 1 of 3' to be 'Page 2 of 3'`, without the compiler 12 passed; a missing sorting feature → `TS2339` (`'getIsSorted' does not exist`); v8 code → `TS2724: '"@tanstack/react-table"' has no exported member named 'useReactTable'. Did you mean 'ReactTable'?` and the same for `getCoreRowModel` (`'createCoreRowModel'?`).
- **Real sites** (one cold desktop load each, 1440×900, headless Chrome). Frames: on Vite docs, react.dev and GitHub the marked sidebar or header **survived** a click (0 page loads; GitHub made 183 requests), Hacker News loaded a new page. Tables: Hacker News 30 rows, "More" is a new document; GitHub issues page 2 = three fetches and `?page=2` in the address; npm search 20 per page; Wikipedia "List of countries by population (United Nations)" 238 rows, a header click sorts with **0 requests**; the shadcn "Tasks" example 25 rows, "Page 1 of 4", sorting with 0 requests.
- **Accessibility tree** of the built app (Puppeteer snapshot): headers, sort buttons, checkboxes named "Select Coq au Vin", and the polite "28 of 28 dishes". The measurement found one of our own mistakes: `aria-selected` on the rows, which Chrome ignores in a plain table (it is for grids). The rows now use `data-selected` for the colour; the checkbox already says "checked". Tests, build and size were checked again after the fix.
- **The live table slides** (30 to 36) run the real `@tanstack/table-core` **9.3.1** (MIT, bundled for the browser in `vendor/table-core.iife.js`, 48,934 bytes) on the 28 recorded dishes. Every number they show is what the engine calculated.

---

## Before class

- [ ] Unzip `downloads/le-bistro-admin-after-L40.zip` (or open `code/after-L40`), `npm ci`, `npm test` (29 pass, no internet needed), `npm run dev`. Sign in with the Admin account from the top of the [Swagger page](https://srmsapi.stepacademy.ge/swagger). Click Overview, Dishes, sort by price: `ჰჰჰ` should be first. **If somebody has cleaned the database, the numbers on your screen will not be the slide's**: say the slide's date.
- [ ] **Say it twice in class: the API is shared.** We read from it; nobody presses "seed reset" in Swagger, and nobody writes test dishes into it. Sprint 2 is where the back office starts to write.
- [ ] **Try every demo once** (slides 6, 8, 10, 12 to 16, 19, 27, 28, 30 to 37, 39). They run in the deck, offline. Click once inside a demo before you type: the deck's keys are switched off inside inputs.
- [ ] **The edited role, live (slide 16):** sign in to the real back office as a waiter or kitchen account (from Swagger): "This back office is for managers". Then sign in as Admin, open DevTools → Application → Session Storage → `bistro-admin.session`, and look at the role. Students will ask what happens if a waiter writes "admin" there: the frame opens, and the Overview shows the API's 403 as "Managers only". The `OverviewPage.test.tsx` test does exactly that; run it if you do not want to switch accounts in class.
- [ ] **The two-minute token (slide 19):** with `npm run dev` open, leave the back office for three minutes, then click Overview: DevTools → Network shows one 401, **one** `refresh`, and the dashboard again. If the refresh chain is revoked, you land on the login page: that is the designed end.
- [ ] Run the Classwork 2 prompt and the Masterclass prompt once (a few minutes each) and keep the answers open. Most AI answers start in v8: that is the lesson, not a problem.
- [ ] Prepare the pairs. The classwork and the homework are done **in pairs**, and the pairs stay the same for sprint 2. Two students alone can pair with each other online.
- [ ] Fonts come from Google Fonts: with no internet the deck still works with fallback fonts. Everything else is offline, including the table engine.

---

## Learn it first (50 minutes)

### 1. A story
One thing a person can do when it is finished: *As a manager I want every dish in a table I can sort, search and filter, so that I find the one I need in seconds.* The person decides who may see it; the "so that" says when to stop polishing. Not a task ("make the table component"), not a technology ("add TanStack").

### 2. Points and the sprint
A point is a size **compared with other stories** (1, 2, 3, 5), not hours. Bigger than 5: split it. The sprint is one week; you take stories from the top of the backlog until the points reach what you finished last time (the **velocity**). The first sprint has no history: 20 points for two people is a guess, and sprint 2 corrects it.

### 3. Done when
A checklist anyone can verify: "a waiter sees *Managers only*", "a name that starts with `=` is written as text". The reviewer reads the pull request against it, the manager checks it on Friday. If you cannot write it, you do not understand the story yet.

### 4. Stand-up, pairs, the board
Stand-up: 15 minutes, standing, three questions (finished, today, blocked); problems are named, not solved. Pairs: the driver types, the navigator reads the Done-when list and thinks a step ahead; swap every 25 minutes. The board: To do, Doing (a limit: two cards), Review, Done. One branch and one pull request per story, CI green and the partner's review before merge. **Done means merged.**

### 5. Contract first
Before the first component, read the API's answers. Three surprises in ours: the login answer has **no role** (so a second request, `/auth/me`); `expiresIn: 120` (so a refresh story nobody asked for); 403 for the wrong role (so the Overview must show it). The expert order: the contract, all data in one place (`queries/admin.ts`), the unhappy paths, then the screens.

### 6. The app shell is a layout route
A route with an `element` and **no path**: `<Route element={<AppShell />}>`. It draws the sidebar and the header once; its `<Outlet />` is the hole where the matching child goes. Clicking in the sidebar swaps only the child. The `path="*"` child is a not-found page **inside** the frame; `/login` and `/forbidden` stay outside it. On phones the same `Sidebar` renders inside a shadcn `Sheet`.

### 7. Doors: the guard and the lock
`RequireAuth roles={["admin"]}`: no session → `<Navigate to="/login" state={{ from: location }} replace />`; the wrong role → `/forbidden`; otherwise `<Outlet />`. The role comes from `/auth/me`, through a small `toRole()` that turns "Admin" into "admin" and anything unknown into the weakest role. The guard reads sessionStorage, which the person at the keyboard can edit (L39): it decides what the app **shows**. The API reads the signed token: it decides what it **serves**. Both are needed.

### 8. Two-minute tokens and rotation
The access token lives 120 seconds; a 401 with `X-Token-Expired: true` means "trade your refresh token for a new pair". Refresh tokens **rotate**: each works once, and using an old one again looks like theft, so the API revokes the chain. Two requests that expire together must therefore share **one** refresh: `refreshing ??= exchange().finally(() => { refreshing = null; })`. Refresh only on that 401: a 403 means "your role is not allowed", and a new token will not change it.

### 9. A headless table
The library keeps state and rules (which rows, in which order, on which page, which ticked) and has no HTML or CSS. We write the `<table>` with our Tailwind and shadcn pieces. The rows are **calculated** from the API's data and a little state: core → filtered → sorted → paginated (`getRowModel()`). Nothing is copied and the API's array is never touched (L28's rule: calculate it, don't store it).

### 10. Version 9
In v8 every table could do everything and you switched pieces on with `getSortedRowModel()`. In v9 a table can do **nothing** until a feature is registered: `tableFeatures({ rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns: { text: sortFn_text }, … })`, once, at module scope; then `useTable({ features, columns, data })`. TypeScript knows: without the sorting feature `column.getIsSorted` does not exist. v8 code in a v9 project fails `tsc` with "has no exported member named 'useReactTable'". Migrating an old project: `useLegacyTable` from `@tanstack/react-table/legacy`.

### 11. Columns
`createColumnHelper<typeof features, Dish>()`. `col.accessor("price", …)` reads a value (it can sort and filter); `col.accessor((d) => …, { id })` reads a calculated value; `col.display({ id: "select" })` only draws (a checkbox). Per column: `header`, `cell`, `sortFn`, `filterFn`, `enableSorting`. The status column returns `"on"` / `"off"` because a `<select>` gives strings.

### 12. Sorting, filtering, pages
Sorting: the first click on a number column sorts **highest first**, on a text column A → Z; the third click removes the sort (back to the API's order). The header button calls `column.getToggleSortingHandler()`; the `<th>` gets `aria-sort`. Filtering: the global filter (the search box) reads every column `getColumnCanGlobalFilter` allows; column filters belong to one column (`setFilterValue`). Pages: `pageSize` 10/20/50, `nextPage()`, `getPageCount()`. When the filtered rows change, the engine sends the page back to 0 **a tick later** (it is queued), which fixes the empty "Page 5 of 1".

### 13. Selection and row ids
The selection is a map of row ids: `{ "9": true }`. Without `getRowId` a row's id is its **position** in the data: after a new fetch where Baguette is gone, position 9 is Crème Brûlée, and the export sends the wrong dish. `getRowId: (dish) => String(dish.id)`. Sorting and filtering never break selection (they do not change the data); a new fetch can.

### 14. The browser or the server
28 dishes are 8 kB: one request, and the browser sorts, filters and pages. A big or growing list is paged on the server (`manualPagination: true`, `rowCount: page.totalCount`, the page in the query key). Our paged endpoint has no sort parameter, which is one more reason to keep the dishes in the browser.

### 15. The React Compiler trap
The `table` object is the same object all the time; only its state changes. The compiler (on since L38) skips a child whose props did not change, so `<TablePager table={table} />` stays on "Page 1 of 3" forever. Pass plain values (`pageIndex`, `pageCount`, `onNext`), or subscribe inside the child (`table.Subscribe`). The TanStack docs: an outer subscription that ignores its value cannot refresh a stable child.

### 16. An accessible table
A real `<table>` with `<th scope="col">`; sorting with a real `<button>` inside the header and `aria-sort` on the `<th>`; a name on every checkbox ("Select Coq au Vin"); a polite live region: "3 of 28 dishes". `aria-selected` is for grids, not for a plain table.

### Check yourself
1. Why is the back office a second app and not a few pages in the shop? *(Everything in the shop's `dist/` is public, L39.)*
2. What is the difference between a story and a task? What does "done" mean in this lecture?
3. Which route has an element and no path, and what does `<Outlet />` do in it?
4. Where does the role come from, and why not from the login answer?
5. A waiter edits the role in sessionStorage. What do they see on the Overview, and why is nothing leaked?
6. Why does one refresh at a time matter with rotating tokens? Why not refresh on 403?
7. Name the four row models in order. Which one do you draw?
8. Why does a v8 example fail to compile in our project?
9. Coq au Vin is ticked; the list is fetched again without the first dish. What is ticked without `getRowId`?
10. Why does `<TablePager table={table} />` never move with the React Compiler?

---

## The 120 minutes

| Time | Part | Slides | What happens |
|---|---|---|---|
| 0:00 | Hello | 1–4 | Cover (Wednesday of the real sprint on a mini board); today's sprint (the menu); thirteen versions of the shop and **a new branch**; **today's goal**: four tabs of screenshots of the built back office |
| 0:03 | Questions | 5–6 | A parking lot of three questions from L39; **review a SECURITY.md** (approve or request changes, six lines) |
| 0:10 | Problem 1 | 7–9 | **"A back office by Friday?"** (the manager's chat); **the same week, twice** (without a plan, then the sprint); "What would we need?" |
| 0:14 | Solution 1 | 10–24 | **Fill the sprint** (15 stories, 20 points, five wishes, the two-minute trap); a story taken apart; **stand-up and pairs** (two real timers, swap); **the board** (WIP limit, PR checks, merge); **contract first** (eight answers); **the app shell, live**; **who goes where** (six people, two columns); recipes: the frame, the doors; **two minutes, two requests** (the race); recipe: the quiet refresh; real frames; mistakes; quiz; **lab check** (routing-1, auth-2) |
| 0:38 | Classwork 1 | 25 | In pairs: a backlog, a frame, a DummyJSON login with roles |
| 0:53 | Break | 26 | Coffee, then the table |
| 1:03 | Problem 2 | 27–29 | **28 dishes, four questions** (the raw list, junk rows in red); **a table by hand: find three bugs**; "What would we need?" |
| 1:07 | Solution 2 | 30–44 | **Four steps to one page** (the real engine); version 9, not 8; **columns**; **sorting**; **filtering**; **pages** (the reset a tick later); **ticks that stay on the dish**; all at once or page by page; recipe: the dishes table; **the pager that never moves**; real tables; what a screen reader hears; mistakes; quiz; **lab check** (state-3, routing-3) |
| 1:30 | Classwork 2 with AI | 45 | A users table in v9 by prompt, then six checks |
| 1:45 | Masterclass | 46–48 | Sprint 1 in one prompt (LAB-40) |
| 1:53 | Wrap-up | 49–53 | Recap, six flip cards, homework (your sprint 1), fourteen lectures and two apps, thank you and sprint 2 |

**Late?** Cut in this order: slide 21 (real frames: say the one-line result), slide 40 (real tables), slide 11 (the story taken apart: the Done-when list is also on slide 10's backlog), slide 37 (say "28 dishes are 8 kB; DummyJSON's products are 300 kB"), the third Masterclass slide. **Never cut** slides 16, 19, 28, 30, 36 and 39: they carry the lecture.

---

## Classwork 2 with AI and the Masterclass

**Classwork 2** (slide 45, 15 minutes): each pair writes a CRAFT prompt for a DummyJSON users table in TanStack Table **v9** (search, role filter, sort by name and age, 10 per page, ticks, CSV), runs it, and checks six things: the imports (`useTable`, `tableFeatures`, no `useReactTable`); `npm run build` (tsc is the v8 detector); `getRowId` with `user.id`; role "admin" shows **5** users; age sorts oldest first; a name `=1+1` opens as text in the CSV. They write in `AI.md` whether the first answer was v8 and which follow-up fixed it. The brief, a sample prompt and what AIs tend to get wrong are in [`classwork.md`](classwork.md).

**Masterclass** (slides 46–48, 8 minutes):
1. **The prompt, part by part.** Press next five times; for each part, what goes wrong without it (no Context: a v8 table and a role read from the login answer; no Target: `useReactTable` and a pager that never moves).
2. **Run it, then check it.** Show the answer you got before class; go through the six checks, ending with the attack: edit the role in sessionStorage and open the Overview.
3. **The short version.** The same five parts as one paragraph; each lights up. Ask what the Context loses without "its API sends no role at login".

**Before class:** run the Masterclass prompt once and keep the answer open. The exact texts are in [`masterclass.md`](masterclass.md).

---

## The demos

All of them run in the page, offline. **Click once inside a demo first** (the deck's keys are switched off inside inputs).

| Slide | Demo | How |
|---|---|---|
| 4 | Today's goal | Four tabs: sign in, overview, dishes (one with ticks, one filtered), phone |
| 6 | Review a SECURITY.md | The room votes thumbs up or down per line, then you click ✓ (approve) or ✗ (request changes); the reason opens under the line; the score counts agreement with the reviewer |
| 8 | The same week, twice | Press next five times (Monday to Friday without a plan), then "Replay the week with a sprint" |
| 10 | Fill the sprint | Click stories into the sprint. Over 20 points: red. The login without "Stay signed in": the two-minute warning. "Select and export" without the table: a warning. "Show our plan" = `BACKLOG.md` |
| 12 | Stand-up and pairs | Two real timers (15 and 25 minutes); "Swap" moves the keyboard |
| 13 | The board | Click a card to move it right. A third card in Doing: the column shakes. Into Review: a PR opens and the checks run for a second; then it can be merged |
| 14 | Contract first | Click the eight answers: green badge = measured 2026-12-06, yellow = documented. The line under the answer says which screen and story need it |
| 15 | The app shell | Click the sidebar: only the page flashes, the page counter goes up, the frame counter stays at 1. "Type /old-page"; "Phone" + the menu button opens the sheet |
| 16 | Who goes where | Click the six people; the last one is the waiter who edited sessionStorage |
| 19 | Two minutes, two requests | "Each request refreshes" + Play: the chain is revoked, signed out. "One refresh at a time" + Play: one refresh, two answers |
| 27 | 28 dishes | The raw list in the API's order; red rows are the junk rows |
| 28 | A table by hand | Find the three bugs: sort then "Original order"; last page then search "soup"; tick a dish then search or sort. "Start again" resets everything |
| 30 | Four steps to one page | Search, category, sort, pages: the four counters and the state follow. The real engine |
| 32 | Columns | Tick and untick the five columns: the code and the table follow |
| 33 | Sorting | Click Price three times, then Dish three times; the log shows the first row each time |
| 34 | Filtering | "soup"; then Desserts + Hidden = 0 of 28; "Clear filters"; Hidden alone = Khinkali |
| 35 | Pages | "Go to page 3", then type "soup": the log shows the page index in the same moment, then a tick later |
| 36 | Ticks that stay on the dish | "Tick Coq au Vin", then "New fetch": left (by position) jumps to Crème Brûlée, right (`getRowId`) stays |
| 37 | All at once or page by page | The bars grow on entry: response sizes in bytes |
| 39 | The pager that never moves | "Next page" in both boxes: the left pager stays on page 1 (a drawing of the measured test) |

---

## The live build, step by step

The back office is a **new app**. Do not type everything: **type** the routes in `App.tsx`, `RequireAuth`, the three lines of the shared refresh, and the `tableFeatures` block; **copy** the rest from `code/after-L40`.

Part 1 (before the break):

1. **The plan** (slides 10–11): open `BACKLOG.md` and read S1-5 with its Done-when list. Create the branch for the first story: `git switch -c s1-3-frame`.
2. **The app** (slide 3): `npm create vite@latest le-bistro-admin -- --template react-ts`, then copy from `code/after-L39` what the back office shares with the shop: `src/auth/authStore.ts` (rename the storage key), `src/lib/api.ts`, `vercel.json`, `.oxlintrc.json`, `scripts/`, `.github/workflows/ci.yml`. Or simply start from `code/after-L40` and walk through it.
3. **Contract first** (slide 14): open `src/queries/admin.ts` and `src/types.ts`: every request of the app in one file.
4. **The frame** (slide 17): `layouts/AppShell.tsx`, `Sidebar.tsx`, `nav.ts`; the routes in `App.tsx` (guard → frame → pages, `path="*"` inside). Click: the sidebar never flashes.
5. **The doors** (slide 18): `routes/RequireAuth.tsx` with `roles`, `pages/LoginPage.tsx` (asks `/auth/me`, returns to `state.from`), `pages/StatusPages.tsx` (`/forbidden`). Sign in as a waiter: "This back office is for managers".
6. **The quiet refresh** (slide 20): `auth/session.ts` (`refreshSession`, `authApi`), then `npx vitest run src/auth/session.test.ts` (5 pass). Break line 4 (`refreshing = exchange()` without `??=`) and run it again: the "refreshes ONCE" test fails. Undo.

**Checkpoint 1:** `git commit -am "S1-1 to S1-3, S1-7: frame, doors, quiet refresh"`.

Part 2 (after the break):

7. **The table** (slide 38): `npm install @tanstack/react-table` (9.3.1), then `dishes/dishTable.tsx` (`tableFeatures`, the columns) and `dishes/DishesTable.tsx` (`useTable`, `getRowId`, the toolbar, `aria-sort`, the live count). Sort by price: `ჰჰჰ` first.
8. **v8 on purpose** (slide 31): change one import to `useReactTable` and run `npx tsc -b`: the error from the slide. Undo.
9. **The pager** (slide 39): open `dishes/TablePager.tsx` (plain values). Optional: give it `table` instead and run `npx vitest run src/dishes`: one test fails with the compiler on.
10. **Selection and export** (slide 36): the select column, `csv.ts` (the formula guard), `npx vitest run src/dishes` (15 pass).
11. **Check like CI:** `npm test`, `npm run build`, `npm run size` (143 kB of 150), `npm run lint`, `npm run audit`, `npm run scan`.

**Checkpoint 2:** your app equals `code/after-L40`. `git commit -am "S1-4 to S1-6: overview and the dishes table"`.

---

## When something breaks

| You see | Cause | Fix |
|---|---|---|
| `TS2724: '"@tanstack/react-table"' has no exported member named 'useReactTable'` | v8 code (a blog, an old project, an AI answer) in a v9 project | `useTable` + `tableFeatures`; or `useLegacyTable` from `@tanstack/react-table/legacy` while migrating |
| `TS2339: Property 'getIsSorted' does not exist` | the sorting feature is not registered | add `rowSortingFeature` and `sortedRowModel: createSortedRowModel()` to `tableFeatures` |
| a `sortFn: "text"` or `filterFn: "equalsString"` is a type error | the function is not registered under `sortFns` / `filterFns` | register it in `tableFeatures` (`sortFn_text`, `filterFn_equalsString`) |
| the pager stays on "Page 1 of 3" while the rows change | the pager receives `table`, and the React Compiler skips it | pass `pageIndex`, `pageCount` and callbacks; or subscribe inside the child |
| after a refetch the ticks sit on other dishes | no `getRowId`, or `getRowId` with the index | `getRowId: (dish) => String(dish.id)` |
| the category filter shows nothing for "Desserts" | the filter compares the label with the slug | filter on `categorySlug`, show `categoryName` in the cell and the `<select>` labels |
| every user is let in, or nobody | the role was read from the login answer (`undefined`) | ask `/auth/me` after the login |
| `roles.includes("Admin")` never matches | the API (or DummyJSON) sends "Admin" / "admin" | normalise once in `toRole()` |
| signed out every two minutes | no refresh, or a refresh on every 401 without `X-Token-Expired` | `authApi()` refreshes only on 401 + `X-Token-Expired: true` |
| signed out right after two widgets load together | two refreshes with the same refresh token: the chain is revoked | one shared promise (`refreshing ??= …`) |
| the sidebar flashes on every click | the frame is inside each page | one layout route with `<Outlet />` |
| "Overview" is marked on every page | `NavLink to="/"` matches every address | `end` on the Overview link |
| a page shows the login inside the frame | `/login` was put inside the layout route | keep `/login` and `/forbidden` outside it |
| the CSV opens `=HYPERLINK(…)` as a link | no formula guard | prefix `'` to cells that start with `=`, `+`, `-`, `@` (`csv.ts`) |
| the dishes data looks different from the slides | somebody changed the shared database | expected: say the date; never reset the database |

---

## Questions students ask

- **"Why a second app? We could add `/admin` to the shop."** Everything in the shop's `dist/` goes to every guest (L39). A guard hides the page, not its code. Two apps, one API, two deploys.
- **"Do real teams really do stand-ups and points?"** Most do something like it: the names change (Scrum, Kanban, "the weekly"), the habits stay: small stories, a visible board, done means merged, someone else reviews.
- **"How many points is a story?"** Compare, don't calculate: if the table is a 5, is the login bigger or smaller? After a sprint you know how many points you finish; that is the only number that matters.
- **"Why is the role not in the token we already have?"** It is, inside the JWT, but reading the token in the browser means parsing someone else's format. `/auth/me` is the documented way, and it gives the display name too.
- **"Why not keep the user signed in for a day?"** Short access tokens limit the damage of a stolen one to two minutes; the refresh token is the long-lived part, and it rotates.
- **"Why TanStack and not a ready table component?"** Headless means our markup, our styles, our accessibility. Ready grids (AG Grid, MUI DataGrid) are fine for huge spreadsheets; they bring their own look and weight.
- **"Version 9 just came out. Is it safe?"** It was released on 2026-08-04 and is at 9.3.1. Most examples online are still v8: that is the risk, not the library. The compiler catches it in a second.
- **"When do I page on the server?"** When the list is big or grows (orders, users, products). The dishes are 28 and stay small.
- **"Can the table sort a column the API does not send?"** Yes: an accessor function (`(d) => d.isAvailable ? "on" : "off"`) calculates a value per row, and the engine sorts and filters it like any other.
- **"Will the AI write v9 if I ask for it?"** Sometimes. Classwork 2 is the answer: ask, then let `tsc` check.
