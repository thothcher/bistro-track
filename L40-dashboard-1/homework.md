# L40 · Homework: sprint 1 of your back office

**Due:** before the next lecture (sprint 2 starts with a 10-minute review of this sprint). **Work:** in your pair, the same pair as in class. **Submit:** the GitHub link, the Vercel link, and the list of merged pull requests.

This week you build a **new app** next to your shop: the back office for its managers, on DummyJSON. You build it the way a team does: a backlog, a board, one branch and one pull request per story, and your partner reviews every pull request. **Done means merged.**

Reference: `le-bistro-admin-after-L40.zip` (the homework slide, or `code/after-L40`): Le Bistro's back office after the same sprint, with its `BACKLOG.md`, 29 tests and a README that says how it was checked.

## Base (required)

1. **`BACKLOG.md`** in the root of the new repository:
   - six stories or more (As a … I want … so that …), each with points (1, 2, 3, 5) and a **Done-when** list;
   - **sprint 1 under 20 points**, with each story's status (To do, Doing, Review, Done);
   - **stand-up notes for three days**: date, name, finished yesterday, doing today, blocked by.
2. **The app shell:** one layout route with a sidebar, a header with the page name, and `<Outlet />`. The current page is marked (`NavLink`, `aria-current`). An unknown address shows a "no page here" page **inside** the frame.
3. **The doors:** a DummyJSON login that asks `/auth/me` for the role, `RequireAuth roles={["admin"]}` (only `emilys` and the other four DummyJSON admins get in), a clean "Admins only" page outside the frame for everyone else, and back to the page they asked for after signing in.
4. **A table in TanStack Table v9** (users or products): sort, search, 10 per page, `aria-sort` on the sorted header. Only v9 names in the imports (`useTable`, `tableFeatures`).
5. `npm test` and `npm run build` pass.

## Plus (recommended)

- A **filter** by role or category (an exact match), **row selection with `getRowId`**, and a **CSV export** of the ticked rows that writes `=`, `+`, `-`, `@` at the start of a cell as text.
- A live **"N of M"** count in a polite live region.
- A test for the selection: tick one row, give the table a new list without the first item, the same row is still ticked.

## Pro

- **The server cuts the pages:** DummyJSON products with `limit`, `skip`, `sortBy` and `order`. `manualPagination: true` and `rowCount` from `total`, the page and the sort in the TanStack Query key, the next page fetched when you press Next.
- **`authApi()` with one shared refresh** (`expiresInMins: 1` to try it: DummyJSON answers `401 {"message":"Token Expired!"}`), and a test: two requests that expire together → one refresh.

## How you work (part of the grade)

- **One branch and one pull request per story**, named after the story (`s1-3-frame`). The partner who did not type reviews it against the Done-when list, then it is merged.
- `SECURITY.md` from **day one**: copy the checks of L39 (`.env` ignored, the session in `sessionStorage`, no raw HTML, `npm audit`) and fill them in for the new app.
- Keep the board honest: at the end of the week, how many points are **Done** (merged)? That number is your **velocity**, and it sets the size of sprint 2.

## Before you submit

- [ ] Every story of sprint 1 has a merged pull request, reviewed by your partner
- [ ] `npm test` and `npm run build` pass; the Vercel link works (a `vercel.json` rewrite so that `/products` reloads)
- [ ] Only `emilys` (or another admin) gets in; `oliviaw` sees "Admins only"
- [ ] The table imports only v9 names
- [ ] `SECURITY.md` is in the repository

## Grading (10 points)

| Points | Criterion |
|---|---|
| 3 | `BACKLOG.md`: real stories with "so that", points, Done-when lists that match what the app does, a sprint under 20 points, three stand-ups |
| 2 | The frame: a layout route, the current page marked, not-found inside the frame |
| 2 | The doors: the role from `/auth/me`, only admins inside, back to the asked page |
| 2 | The v9 table: sort, search, pages, `aria-sort` |
| 1 | One pull request per story, reviewed and merged; tests and build pass; deployed |
| +1 | Plus: an exact filter, `getRowId` selection with its test, a safe CSV, the live count |
| +1 | Pro: server paging with `manualPagination`, or the shared refresh with its test |

**Heads-up:** sprint 2 (next lecture) makes the back office **write**: a dialog to add and edit items, a filtered table you can send as a link, charts, dark mode, the keyboard, and the deploy. It starts with your board: bring your velocity.
