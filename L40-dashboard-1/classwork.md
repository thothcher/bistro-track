# L40 · Classwork

Two classworks, 15 minutes each, **in pairs**: one of you types (the driver), the other reads this sheet and the Done-when list and thinks one step ahead (the navigator). Swap at half time. The pairs stay together for the homework and for sprint 2.

You build the first pieces of **your own back office**: the managers' side of your shop. The first classwork is a plan, a frame and doors; the second is a table, written by an AI and checked by you.

**The API for your back office is DummyJSON** (`https://dummyjson.com`), a public practice API. Its test accounts are public, so they are not secrets. Le Bistro's API is shared by the whole school: today we only read from it, and nobody presses "seed reset".

---

## Classwork 1 · The plan and the doors (slide 25)

Starting code, if you want the pieces Le Bistro uses: the "Starting code" button on the slide (`le-bistro-after-L39.zip`). Copy from it what you need: `src/auth/authStore.ts`, `src/lib/api.ts`, `vercel.json`, `.github/workflows/ci.yml`. Your finished reference is `le-bistro-admin-after-L40.zip` (the homework slide).

### Base (everyone): a backlog and a frame

**1. `BACKLOG.md` (5 minutes, the navigator writes).** At least five stories for **your** back office, each with points and a Done-when list. Mark the ones for sprint 1 (20 points or less).

```md
# <Your shop> Admin · Backlog

## Sprint 1 (20 points)

| # | Story | Points | Status |
|---|---|---|---|
| S1-1 | As a **manager** I sign in with my work account, so that only staff see the back office. | 3 | To do |
| S1-2 | As the **owner** I want only admins inside, so that a customer never sees the numbers. | 2 | To do |
| S1-3 | As a **manager** I want the same frame on every page, so that I always know where I am. | 3 | To do |
| S1-4 | As a **manager** I want every product in a table I can sort and search, so that … | 5 | To do |

**Done when**
- S1-1: a wrong password says so; after signing in I land on the page I asked for.
- S1-2: a moderator or a user sees "Admins only"; a guest goes to the login page.
- …

## Stand-up notes
Date · name · finished yesterday · doing today · blocked by
```

A good story has a person, an action and a reason. "Make the table component" is a task, not a story. "Add TanStack" is a tool, not a story.

**2. The frame (10 minutes, the driver types).** A new Vite app (`npm create vite@latest my-shop-admin -- --template react-ts`, then `npm install react-router`) with one layout route:

```tsx
// App.tsx
<Routes>
  <Route path="/login" element={<LoginPage />} />
  <Route path="/forbidden" element={<ForbiddenPage />} />
  <Route element={<RequireAuth roles={["admin"]} />}>
    <Route element={<AppShell />}>
      <Route index element={<OverviewPage />} />
      <Route path="products" element={<ProductsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Route>
</Routes>
```

```tsx
// layouts/AppShell.tsx
export function AppShell() {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[16rem_1fr]">
      <aside><Sidebar /></aside>
      <div>
        <header>Back office</header>
        <main><Outlet /></main>
      </div>
    </div>
  );
}

// layouts/Sidebar.tsx: NavLink marks the current page with aria-current="page"
<nav aria-label="Back office">
  <NavLink to="/" end>Overview</NavLink>
  <NavLink to="/products">Products</NavLink>
</nav>
```

Click between the two pages: the sidebar must not flash. `end` on the Overview link, otherwise "/" is marked on every page.

### Plus (most of you): a login that knows the role

DummyJSON, checked on 2026-12-06:

```text
POST https://dummyjson.com/auth/login
{ "username": "emilys", "password": "emilyspass", "expiresInMins": 30 }
→ 200 { accessToken, refreshToken, id, username, email, firstName, lastName, gender, image }
   (no role in here)

GET https://dummyjson.com/auth/me
Authorization: Bearer <accessToken>
→ 200 { …, "role": "admin" }
```

| Account | Password | Role |
|---|---|---|
| `emilys` | `emilyspass` | admin |
| `oliviaw` | `oliviawpass` | moderator |
| `averyp` | `averyppass` | user |

1. The login asks `/auth/me` right after `/auth/login` and keeps the role in the session (in `sessionStorage`, as in L39).
2. `RequireAuth` with roles:

```tsx
type Role = "admin" | "moderator" | "user";

export function RequireAuth({ roles }: { roles: Role[] }) {
  const session = useAuthStore((s) => s.session);
  const location = useLocation();
  if (!session) return <Navigate to="/login" state={{ from: location }} replace />;
  if (!roles.includes(session.role)) return <Navigate to="/forbidden" replace />;
  return <Outlet />;
}
```

3. After signing in, go back where the person wanted to go: `navigate(location.state?.from?.pathname ?? "/", { replace: true })`.

Check with the three accounts: `emilys` gets in; `oliviaw` and `averyp` see your "Admins only" page, **outside** the frame.

### Pro (fast finishers): the quiet refresh

Sign in with `"expiresInMins": 1`. After a minute, DummyJSON answers `/auth/me` with **401 `{"message":"Token Expired!"}`** (checked on 2026-12-06; there is no `X-Token-Expired` header like Le Bistro's). `POST /auth/refresh { "refreshToken": "…", "expiresInMins": 1 }` gives a new `accessToken` **and a new `refreshToken`**.

Build `authApi()`: on a 401, refresh once and try again, with **one shared refresh** for requests that fail together:

```ts
let refreshing: Promise<string> | null = null;

export function refreshSession(): Promise<string> {
  refreshing ??= exchange().finally(() => { refreshing = null; });
  return refreshing;
}
```

A test: two requests that both get a 401 → **one** call to `/auth/refresh` (MSW counts it). Le Bistro's version is `src/auth/session.ts` and `session.test.ts` in the reference zip.

### Done when

- [ ] `BACKLOG.md` has a sprint 1 of 20 points or less, every story with a Done-when list
- [ ] Clicking in the sidebar keeps the frame; an unknown address shows a page **inside** the frame
- [ ] `emilys` gets in; `oliviaw` and `averyp` do not
- [ ] `npm run build` passes

### Common problems (for the lecturer)

| Problem | What to say |
|---|---|
| A sprint of 40 points | "Two of you, 15 minutes a day of real work this week: what really fits?" |
| Stories without "so that" | "Why does the manager want it? When is it good enough?" |
| The sidebar is copied into every page | "What happens to its scroll and its open menus when the page changes?" One layout route |
| Everybody gets in, or nobody | The role was read from the login answer: it is not there (`undefined`). Ask `/auth/me` |
| `roles.includes("Admin")` never matches | DummyJSON sends lower-case `"admin"` |
| The login page shows inside the frame | `/login` was put inside the layout route |
| "Overview" is marked on every page | `end` on the `/` link |

---

## Classwork 2 · A users table in version 9 (with AI, slide 45)

### The task

Ask an AI tool for a **users table** in your back office, with **TanStack Table v9**, and then check what it wrote. The AI is fast; you decide whether it is right. Three of four downloads of `@tanstack/react-table` last week were still version 8 (api.npmjs.org, 2026-11-28 to 12-04: 30.7 M for v8, 10.6 M for v9), so most code an AI has read is v8.

The data: `https://dummyjson.com/users?limit=0&select=firstName,lastName,email,age,role`, **208 users** on 2026-12-06: **5 admins, 10 moderators, 193 users**.

### Your prompt, in five parts (CRAFT)

| Part | What you write |
|---|---|
| **C**ontext | your back office: Vite + React 19 + TypeScript, TanStack Query, the DummyJSON URL, 208 users with roles admin, moderator, user |
| **R**ole | a senior React developer who writes TanStack Table **v9** (`useTable`, `tableFeatures`), never v8 |
| **A**ction | search by name, filter by role, sort by name and age, 10 per page, tick rows, export the ticked ones as CSV |
| **F**ormat | the files in full, then the list of table features it registered and why each one |
| **T**arget | row ids from the user id, `aria-sort`, a CSV that writes formulas as text, tests with Testing Library |

### A sample prompt

```text
You are a senior React developer who writes TanStack Table v9 (useTable and tableFeatures from
@tanstack/react-table 9.3), never the v8 API (no useReactTable, no getCoreRowModel).
My back office is Vite + React 19 + TypeScript with TanStack Query. Load the users once from
https://dummyjson.com/users?limit=0&select=firstName,lastName,email,age,role (208 users).
Build a users table: a search box for the name, a role filter (admin, moderator, user), sorting by
name and by age, 10 rows per page with a pager, a checkbox per row and one for the page, and an
"Export CSV" button for the ticked users. Use getRowId with the user's id. Put aria-sort on the
sorted header and announce "N of 208 users" in a polite live region. In the CSV, a cell that
starts with = + - or @ must be written as text. Give every file in full, then list each table
feature you registered and why. Add tests with Testing Library for sort, filter and selection.
```

### Then check it

1. **The imports:** `useTable`, `tableFeatures`, `createSortedRowModel`… and **no** `useReactTable`, no `getCoreRowModel`.
2. **`npm run build` passes.** `tsc` is the v8 detector: v8 code fails with `has no exported member named 'useReactTable'. Did you mean 'ReactTable'?`.
3. **`getRowId`** uses `user.id` (not the index, not missing).
4. **Role "admin" shows 5 users.** And "moderator" 10. If "mod" in a search box also finds moderators, the filter is a partial match: ask for `equalsString`.
5. **Age, first click: the oldest first.** (The engine sorts numbers highest first.)
6. **A name `=1+1` opens as text in the CSV.** Edit one user's name in the data, tick it, export, open the file in a spreadsheet.

Write in **`AI.md`**: was the first answer v8 or v9? What did `tsc` say? Which follow-up prompt fixed it?

### What the AI tends to get wrong here

- **v8 code, even when asked for v9.** Paste the `tsc` error back and say: "This is TanStack Table v9.3: use `useTable` and `tableFeatures`, register each feature."
- **A partial role filter** (`includesString`): "mod" finds moderators, "user" might find more than users. Ask for an exact match.
- **No `getRowId`.** The ticks remember positions; after a new fetch they sit on other people.
- **A `useState` copy of the filtered users.** The table calculates the rows; a second copy goes out of date.
- **A pager component that receives `table`.** With the React Compiler it never moves. Pass `pageIndex` and `pageCount`.
- **A CSV without the formula guard**, or one that joins with commas and breaks on a comma in a name.

### What a good answer looks like

The core of it (the full file and its 5 tests were type-checked and run in a copy of Le Bistro Admin on 2026-12-06, with the React Compiler on):

```tsx
const features = tableFeatures({
  columnFilteringFeature, globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString, equalsString: filterFn_equalsString },
  rowSortingFeature, sortedRowModel: createSortedRowModel(), sortFns: { text: sortFn_text },
  rowPaginationFeature, paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
});

const col = createColumnHelper<typeof features, User>();
const columns = col.columns([
  col.display({
    id: "select",
    cell: ({ row }) => (
      <input type="checkbox" aria-label={`Select ${row.original.firstName} ${row.original.lastName}`}
        checked={row.getIsSelected()} onChange={row.getToggleSelectedHandler()} />
    ),
  }),
  col.accessor((u) => `${u.firstName} ${u.lastName}`, { id: "name", header: "Name", sortFn: "text" }),
  col.accessor("email", { header: "E-mail", enableSorting: false }),
  col.accessor("age", { header: "Age" }),
  col.accessor("role", { header: "Role", filterFn: "equalsString", enableSorting: false }),
]);

function csvCell(value: unknown) {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

// inside the component
const table = useTable({
  features, columns, data: users,
  getRowId: (user) => String(user.id),
  globalFilterFn: "includesString",
  getColumnCanGlobalFilter: (column) => column.id === "name",
  initialState: { pagination: { pageIndex: 0, pageSize: 10 } },
});

<th scope="col" aria-sort={dir === "asc" ? "ascending" : dir === "desc" ? "descending" : undefined}>
  {header.column.getCanSort()
    ? <button type="button" onClick={header.column.getToggleSortingHandler()}><table.FlexRender header={header} /></button>
    : <table.FlexRender header={header} />}
</th>
<p aria-live="polite">{table.getFilteredRowModel().rows.length} of {users.length} users</p>
<p>Page {table.state.pagination.pageIndex + 1} of {Math.max(1, table.getPageCount())}</p>
```

The 5 tests: the role filter with an exact match; age oldest first, then youngest, with `aria-sort="descending"`; the pager moves ("Page 1 of 3" → "Page 2 of 3"); a tick stays on the same user after a new list and goes into the export; `=1+1` becomes `'=1+1`.

### Done when

- [ ] The table imports only v9 names, and `npm run build` passes
- [ ] The six checks above are ticked, each with what you saw
- [ ] `AI.md` says what the first answer got wrong and which prompt fixed it

### Common problems

| Problem | What to say |
|---|---|
| "It works, but it is v8" | It does not work in your project: run `tsc`. |
| The AI adds `@tanstack/react-table@8` to package.json | Remove it: `npm install @tanstack/react-table@9` |
| `sortFn: "text"` is a type error | `sortFns: { text: sortFn_text }` must be registered in `tableFeatures` |
| The table shows all 208 rows | the pagination feature or its row model is missing |
| The CSV opens with everything in column A | the separator: Excel in some languages expects `;`. Not a bug in the table; note it |
