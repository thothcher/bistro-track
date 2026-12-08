# L40 · Masterclass: sprint 1 of Le Bistro Admin in one prompt

**Where:** slides 46–48, right after Classwork 2 (8 minutes). **What it builds:** sprint 1 of the back office, the same result as [`../code/after-L40`](../code/after-L40), from one prompt: the backlog, the frame, the doors, the quiet refresh, the overview and the dishes table.

The prompt has five parts, **CRAFT**: **C**ontext (what exists and what we use), **R**ole (who answers), **A**ction (the seven stories), **F**ormat (what the answer looks like) and **T**arget (who reads it, when it's done). On the first slide the parts open one by one; on the last slide the same prompt is one paragraph, and the parts light up in their colours.

The Context is long on purpose. The three surprises of this API (no role in the login answer, tokens that live 120 seconds, refresh tokens that rotate) are exactly what an AI cannot guess, and every one of them breaks the app if it is missing.

## Before class (10 minutes)

- Run the prompt once in the AI tool you'll use in class (Claude, ChatGPT, Copilot Chat, …). If it asks for files, give it `src/auth/authStore.ts`, `src/lib/api.ts` and `vercel.json` from `code/after-L39`, and the API's Swagger page.
- Keep the answer open in a tab. Answers take a few minutes and differ every time, so the Masterclass never waits for one.
- Better still: apply the answer on a branch (`git switch -c sprint-1`) and run `npm test`, `npm run build`, `npm run lint`, `npm run size`. Note which of the six checks it passes: that is the story you tell in class. **Do not run it against the shared API with anything that writes**: sprint 1 only reads.
- Look at the table's imports first. If the answer says `useReactTable`, you already have the best moment of slide 47.

## How to run it (8 minutes)

1. **The prompt, part by part** (slide 46, 2′). Press next five times. For each part, one sentence: what would the AI do without it? (No Context: a v8 table, and the role read from the login answer, so `undefined` and nobody gets in, or everybody. No Role: code without explanations. No Action: "here is a dashboard template" with fake charts. No Format: no backlog and no tests. No Target: `useReactTable`, and a pager that receives `table` and never moves.)
2. **Run it, then check it** (slide 47, 4′). Show the answer and go through the six checks in its code, one per press. End with the attack: sign in, edit the role in sessionStorage, open the Overview. Then open `code/after-L40` next to it.
3. **The short version** (slide 48, 2′). Read it aloud, then press next: each part lights up in its colour. Ask: if we delete "its API sends no role at login", which part is poorer? (The Context. The AI reads `role` from the login answer and gets `undefined`.)

## The prompt

The Copy button on slide 46 copies exactly this:

```text
CONTEXT
Le Bistro Admin, a new back office next to the Le Bistro shop: Vite 8 + React 19 + TypeScript + Tailwind 4 + shadcn/ui,
React Router 8, TanStack Query 5, TanStack Table 9.3 (useTable + tableFeatures), Zustand 5 (session in sessionStorage),
React Hook Form 7 + Zod 4, Vitest 5 + Testing Library + MSW 3, oxlint, GitHub Actions, Vercel, React Compiler on.
The API is reached through /api: POST /api/v1/auth/login → { accessToken, refreshToken, expiresIn: 120 } (no role);
GET /auth/me → role; POST /auth/refresh rotates the refresh token (reusing an old one revokes the chain);
GET /enterprise/dishes (28, public); GET /enterprise/categories; GET /enterprise/admin/dashboard (Admin only:
401 + X-Token-Expired when expired, 403 for other roles). The API is shared: never call POST /admin/seed/reset.

ROLE
You are a senior front-end developer who leads two junior developers and explains every decision.

ACTION
Build sprint 1 as seven stories, in this order:
1. BACKLOG.md: stories (As a … I want … so that …), points, Done-when lists, the sprint, a stand-up template.
2. An AppShell layout route: sidebar (NavLink, aria-current), header with the page name and an account menu,
   the same sidebar in a Sheet on phones, an error boundary and Suspense around the Outlet.
3. A login (React Hook Form + Zod) that asks /auth/me for the role and returns to state.from.
4. RequireAuth with roles; /forbidden outside the frame. 5. authApi(): refresh only on 401 + X-Token-Expired,
   one shared refresh at a time. 6. The overview from the dashboard; a 403 shows "Managers only".
7. A dishes table, TanStack Table v9: sort, search, filters by category and status, 10/20/50 per page,
   selection by dish id, CSV export of the ticked rows with formulas written as text, aria-sort, a live count.

FORMAT
BACKLOG.md first. Then every file in full with its path, then the tests, then a table: story → files → tests.

TARGET
Beginners will read it. v9 only: no useReactTable, no getCoreRowModel. Children get plain values, not the table
object (React Compiler). npm test, npm run build, npm run lint and npm run size (150 kB) pass, and the CSP in
vercel.json shows no violation.
```

## The short version

The Copy button on slide 48 copies exactly this:

```text
You're a senior front-end developer who leads two juniors and explains every decision. Le Bistro Admin is a new Vite 8 + React 19 + TypeScript app with React Router 8, TanStack Query 5, TanStack Table 9.3, a Zustand session in sessionStorage, React Hook Form + Zod, Vitest and the React Compiler; its API sends no role at login (ask /auth/me), access tokens live 120 seconds and refresh tokens rotate. Build sprint 1: a BACKLOG.md, an app shell with a sidebar that becomes a sheet on phones, a login that returns to the page you wanted, guards with roles, one shared quiet refresh, an overview that shows a 403 as "Managers only", and a dishes table that sorts, searches, filters, pages, selects by dish id and exports a safe CSV. Start with the backlog, then every file in full, then the tests. Use v9 only (useTable, tableFeatures), pass plain values to children, never call the seed reset, and make sure test, build, lint and the 150 kB size check pass.
```

## Check the answer with today's knowledge

- [ ] The table imports **`useTable`** and **`tableFeatures`**; no `useReactTable`, no `getCoreRowModel` (`npm run build` is the detector)
- [ ] **`getRowId`** uses the dish's id
- [ ] The role comes from **`/auth/me`**, not from the login answer, and "Admin" is compared in one place (`toRole()` or similar)
- [ ] **One shared refresh**, and only on 401 with `X-Token-Expired: true`; a 403 never refreshes
- [ ] The pager gets **numbers**, not the `table` object
- [ ] **Attack it:** sign in as a waiter (an account from the Swagger page), change `"role"` in sessionStorage to `"admin"`, reload, open the Overview: the frame opens (the guard believed it), and the Overview shows the API's 403 as "Managers only": no numbers, no crash

**What AIs often get wrong here:** v8 code (`useReactTable`, `getCoreRowModel`, `getSortedRowModel`) even after "v9" in the prompt; the role read from the login answer; `roles.includes("Admin")` against a lower-case role; a refresh on every 401 **and** every 403; one refresh per request (two widgets load together, the API sees the same refresh token twice and revokes the chain); the sidebar copied into each page instead of a layout route; `/login` inside the frame; a `useState` copy of the filtered dishes; selection by index; a CSV that does not guard formulas; `aria-selected` on table rows; a "seed" or "reset" call to make the data look nicer.

## When the AI goes off track

- **v8 code:** paste the `tsc` error word for word ("has no exported member named 'useReactTable'. Did you mean 'ReactTable'?") and say: "This is TanStack Table 9.3. Use `useTable` and register each feature in `tableFeatures`."
- **The role from the login answer:** show it the login answer from slide 14 (no role) and ask for `/auth/me`.
- **A refresh per request, or a refresh on 403:** ask what happens when two requests expire at the same moment and the refresh token works only once. Then ask for one shared promise.
- **A pager that never moves** (`<TablePager table={table} />`): "The React Compiler is on. Pass plain values to children."
- **It offers to reset or seed the database "to get clean data":** stop it. The API is shared by every group of the school; the Target forbids it.
- **An old or half answer** (no backlog, no tests): ask for the missing item by name, one at a time.
- **No internet:** the answer you saved in a tab is the Masterclass; the slides show the parts and the short version.
