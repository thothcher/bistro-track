# L31 · From a data file to the real API: the build plan

**For:** the lecturer who builds Le Bistro live, and for students who follow the steps.
**Starts from:** `code/after-L28` (v0.2: the menu is a file). **Ends at:** `code/after-S31` (v0.3: the menu comes from the API): Steps 2 to 8, exactly what the deck teaches (built and checked in a browser on 2026-11-28). `code/after-L29` is the longer version that also has the cut Steps 9 to 12.
**The deck:** `S31-data-from-api/index.html` (syllabus L31). **The API:** https://srmsapi.stepacademy.ge/swagger/index.html

> **How this was checked (29 Oct 2026).** Every step below is a real folder. Each one passed `tsc -b`, `oxlint` and `vite build`, and ran in a real browser against the live API through the Vite proxy (27 checks: CORS block, StrictMode double request, the four endings, the race condition and its fix, request counts, the saved cart). The code in this document is copied from those folders, not typed by hand.

---

## In one minute

| | |
|---|---|
| **The change** | The menu stops being a file we typed and becomes data we ask for. Nothing else in the app changes shape. |
| **The order** | An expert does **not** start with one section (the favourites). An expert gets **all the data** first, in **one place**, makes the page work, and only then adds the unhappy paths, the second request, and the clever parts. |
| **Why that order** | After each step the app **runs**. A student can stop at any step and still have a working page. Every new tool is introduced by a pain the student just saw. |
| **The two checkpoints** | **A** (before the break): the whole menu and the categories come from the API, no data file is left. **B** (end of the lecture): `code/after-L29`. |
| **What does not change** | The filter chips, the search box and the "favourites" still work on an array in memory. That code is from L28 and we leave it alone until Step 7. |

---

## The rules an expert follows

1. **Read the contract before writing code.** Open Swagger. Decide which endpoint answers which question. Look at the real answer (shape, size, speed, errors).
2. **Make the request work outside the app first.** A browser tab, then the DevTools console. Problems with the network or CORS are found in minutes, not after an hour of code.
3. **One source of truth.** The data lives in **one place** and flows down as props. The same list is never fetched by three components "just in case".
4. **Happy path first, then the unhappy ones.** First see the data on the screen. Then loading, error and empty.
5. **Refactor when the same code appears twice.** Not before. The `api()` helper appears because the student has just seen the repetition. (The `useApi` hook of Step 9 is cut from today's lecture.)
6. **Change little, check often.** One step, one visible result, one commit.

---

## The steps at a glance
| # | Step | New code | What the student sees | Slide in the deck |
|---|---|---|---|---|
| 0 | Read the contract | none | Which 2 of 41 endpoints we need | *Ask the kitchen: GET*, *Choose the endpoints* |
| 1 | Try the request outside React | none | JSON in a tab, then a CORS error in the console | *Ask the kitchen: GET*, *CORS and the proxy* |
| 2 | The proxy | `vite.config.ts` | The same request works from the app's own address | *CORS and the proxy* |
| 3 | The whole menu, in App | `App.tsx`, `MenuSection.tsx` | The real dishes, in the same cards | *Recipe: the whole menu comes from the API* |
| 4 | Loading, error, empty | `App.tsx`, `DishGrid.tsx`, CSS | Grey cards, a message when it fails | *Every request has four endings* |
| 5 | The categories too | `types.ts`, `App.tsx`, delete `data/` | Chips from the API. **No data file left.** | *Recipe: the categories too, and the file is gone* |
| 6 | One `api()` helper | `lib/api.ts` | The two effects shrink to three lines each | *Recipe: the categories too, and the file is gone* |
| | **Checkpoint A** (v0.3a) | | The whole menu from the API | *Classwork 1* |
| | *Break* | | | |
| 7 | The menu grows: ask the server per category | `MenuSection.tsx` | **The race condition** | *The menu grew*, *The race condition* |
| 8 | Call back the old request | `MenuSection.tsx` | The race is gone | *Recipe: call back the old courier* |
| 9 to 12 | *Cut from this lecture:* our own hook `useApi`, search with debounce, a cart saved in localStorage, the "/" shortcut | | Not covered in class, so no slides. The sections stay below as a reference. | none: the lecture teaches useEffect only, so no useRef slides |
| | **Checkpoint B** = `code/after-L29` | | | *The page at the end of today* |
| 13 | *Optional:* one place for the addresses | `hooks/useMenu.ts`, `Favourites.tsx`, `MenuSection.tsx` | The page looks and behaves the same. Components never see a URL. | not in the deck (it builds on Step 9, which is cut) |

---

## The 120 minutes, and what to cut when you are late

The deck has more slides than a calm lecture can show. That is on purpose: the extra slides carry the notes and the demos. **Must** = the build plan does not work without it. **Good** = it makes the room understand. **Optional** = show it only if there is time, or give it as reading.

| Block | Minutes | Steps | Must | Good | Optional |
|---|---|---|---|---|---|
| Hello, questions | 11 | | Cover, road, homework check | Questions | |
| Entrée: Problem 1 | 10 | 0, 1 | *Two sites, one kitchen*, *Ask the kitchen: GET*, *Choose the endpoints*, *React draws first*, *Where does the fetch go?* | *Fetch in the component body* (the loop) | *Our menu is a photocopy* (cover) |
| Plat: Solution 1 | 22 | 2 to 6 | *useEffect in one picture*, *CORS and the proxy*, *Recipe: the whole menu*, *Every request has four endings*, *Recipe: the categories too* | *The dependency array decides*, *The life of an effect*, *Why two requests?* | *When effects go wrong*, *Which dependencies?*, *A click or an appearance?* |
| Classwork | 15 | Checkpoint A | *Classwork 1* | | |
| Break | 10 | | | | |
| Part 2 | 12 | 7 to 8 | *The menu grew*, *The race condition*, *Recipe: call back the old courier* (+ *Same clicks, new result*) | — | *You might not need an effect* |
| Classwork 2 with AI | 15 | | | | |
| Masterclass | 8 | | | | |
| Dessert | 3 | | | | |

The blocks now add up to 106 minutes. The 14 that are left over are slack for questions and the HTTP lab (slide 7).

*Cut from the deck:* the bad-data problem (*One bad dish breaks the page*) and its Zod recipe (*Recipe: check what arrives*). Nothing in the project used the schema, and Zod only enters the track in L33 (forms). The corrupted-menu endpoint stays documented in `swagger-review.md`.

---

## Step 0 · Read the contract (5 minutes, no code)

Open https://srmsapi.stepacademy.ge/swagger/index.html. It has 41 operations in 16 groups. **We need 2 of them today.** An expert asks five questions for every piece of data:

| Question | Answer for the menu |
|---|---|
| What do I need? | All the dishes, and the list of categories |
| Which endpoint gives it? | `GET /api/v1/enterprise/dishes` and `GET /api/v1/enterprise/categories` |
| What does the answer look like? | An array of `DishResponse` (28 dishes today, about 8 KB) and an array of `CategoryResponse` (5 items) |
| How fast, and what can fail? | Dishes about 0.6 to 0.7 s, categories about 0.1 s. Public: no token. Errors come as `{ status, error, message, details, traceId }` |
| Who may call it? | Anyone. But the browser blocks it from `localhost:5173` (CORS, Step 1) |

**Other endpoints we saw and did not choose today**

| Endpoint | Why not now |
|---|---|
| `GET /learning/menu` | Exactly the same dishes (28 of 28 identical objects). A practice endpoint with a 1.5 s delay on purpose, and a different order. |
| `GET /enterprise/dishes?category=drinks` | Asks the server to filter. We use it **after the break** (Step 7). Main courses take 3 s on purpose. |
| `GET /enterprise/search?q=` | Search on the server, limited to 10 requests a minute. Not used in this lecture. |
| `GET /enterprise/dishes/paged` | Pages. Later, with TanStack Query. |
| `GET /enterprise/dishes/{id}` | **Does not exist.** It answers `405` with `Allow: DELETE, PUT`. In L32 the dish page finds the dish in the list. |

**Check the type.** Our `Dish` type already matches `DishResponse` for the 8 fields we use. The API also sends `imageFileName` and `slowImageUrl`; we ignore them. The `Category` type is too small: it gets its missing fields in Step 5.

> **Say it like this:** "Before I write a line, I look at what the server promises. Two endpoints. One array each."

---

## Step 1 · Try the request outside React (3 minutes)

1. Open `https://srmsapi.stepacademy.ge/api/v1/enterprise/dishes` in a new tab. You see the JSON.
2. In Swagger: *GET /api/v1/enterprise/dishes* → **Try it out** → **Execute**.
3. In your running app (`localhost:5173`), open DevTools → Console and run:

```js
fetch("https://srmsapi.stepacademy.ge/api/v1/enterprise/categories")
```

The console says the request was **blocked by CORS policy**. Nothing is wrong with our code. In our check the API answered with `Access-Control-Allow-Origin` for `http://localhost:4200` (Angular's port) and did not for `5173` (Vite's port). The browser protects the user, so it refuses to hand over the answer.

> **Why do this first?** An expert wants to meet this wall in the console, in 30 seconds, not inside a component with 40 lines around it.

---

## Step 2 · The proxy

The page will ask **its own address** for `/api/...`. Vite forwards the request to the real API. The browser never makes a cross-origin request, so there is no CORS.

```diff
// vite.config.ts
@@ import { defineConfig } from "vite";
 export default defineConfig({
   plugins: [react(), tailwindcss()],
+  server: {
+    // The app asks for /api/... on its own address. Vite forwards those requests to the real API,
+    // so the browser never makes a cross-origin request and CORS never blocks it.
+    proxy: {
+      "/api": {
+        target: "https://srmsapi.stepacademy.ge",
+        changeOrigin: true,
+        secure: true,
+      },
+    },
+  },
 });
```

**Restart `npm run dev`.** (Vite reads the config only at start. This is the most common "it doesn't work" in the room.)

**Check** in the console of the app:

```js
fetch("/api/v1/enterprise/categories").then((r) => r.json())
```

You get the five categories. In production, `vercel.json` does the same job (L32).

---

## Step 3 · The whole menu, in `App` (the heart of the lecture)

### Where does the request live?

In `App`. Look at after-L28: the data file was imported in **two** places, `App` (for the favourites) and `MenuSection` (for the menu). One file fed the whole page. So one request, in the closest common parent, feeds the whole page. This is "lift state up" from L28, now for data.

The first version is the **smallest** thing that shows real data. No error handling yet. We want to see dishes first.

```diff
// src/App.tsx
@@ ...
-import { useState } from "react";
+import { useEffect, useState } from "react";
 import { DishGrid } from "./components/DishGrid";
 import { Footer } from "./components/Footer";
@@ import { Hero } from "./components/Hero";
 import { MenuSection } from "./components/MenuSection";
 import { Section } from "./components/Section";
-import { dishes } from "./data/dishes";
 import type { CartItem, Dish } from "./types";
 
@@ export default function App() {
   // The cart lives here: App is the closest common parent of the Header and every DishCard.
   const [cart, setCart] = useState<CartItem[]>([]);
+  // The menu from the kitchen. null means "no answer yet".
+  const [dishes, setDishes] = useState<Dish[] | null>(null);
+
+  // After the first render: ask the kitchen for the whole menu, once.
+  useEffect(() => {
+    fetch("/api/v1/enterprise/dishes")
+      .then((res) => res.json())
+      .then((data: Dish[]) => setDishes(data));
+  }, []);
 
   function addToCart(dish: Dish) {
@@ export default function App() {
   }
 
-  const favourites = dishes.filter((dish) => favouriteIds.includes(dish.id));
+  // Derived, like in L28: calculated on every render, never stored.
+  const favourites = (dishes ?? []).filter((dish) => favouriteIds.includes(dish.id));
 
   return (
@@ export default function App() {
           />
         </Section>
-        <MenuSection cart={cart} onAdd={addToCart} onChangeQty={changeQty} />
+        <MenuSection
+          dishes={dishes ?? []}
+          cart={cart}
+          onAdd={addToCart}
+          onChangeQty={changeQty}
+        />
       </main>
       <Footer />
```

`MenuSection` stops importing the file. It receives the dishes as a prop:

```diff
// src/components/MenuSection.tsx
@@ import { useState } from "react";
 import { categories } from "../data/categories";
-import { dishes } from "../data/dishes";
 import type { CartItem, Dish } from "../types";
@@ import { Section } from "./Section";
 type MenuSectionProps = {
+  dishes: Dish[];
   cart: CartItem[];
@@ type MenuSectionProps = {
 
-export function MenuSection({ cart, onAdd, onChangeQty }: MenuSectionProps) {
+export function MenuSection({ dishes, cart, onAdd, onChangeQty }: MenuSectionProps) {
   // MenuSection is the closest common parent of the chips, the search box and the grid.
```

### What happens (say it out loud)

1. React draws `App` once with `dishes = null`. The grids are empty.
2. **After** that first draw, the effect runs and asks the kitchen.
3. The answer arrives, `setDishes(data)` runs, React draws again. Now the cards are there.

### Check

- **Network tab:** a request to `/api/v1/enterprise/dishes`. In development you see it **twice**: `<StrictMode>` runs every effect twice on purpose. In production it is one request.
- The page shows **all** the live dishes, and the favourites section shows 3 cards (ids 5, 15 and 21 exist today).
- Khinkali shows "Off the menu today": the API says `isAvailable: false`, and `DishCard` already knows what to do. A free lesson: the API and the component agree on one type.
- Look at the order. The API sends the dishes **A to Z**, not by course. The file had them by course. It is not a bug in our code (see "Decisions", number 4).
- Notice: for a moment the grid is empty. That is the next step.

**Commit:** `git commit -am "L31: the whole menu from the API"`

---

## Step 4 · Four endings: loading, error, empty, data

A request has more endings than the happy one. The server can be slow, down, or answer with an empty list. We design all four.

```diff
// src/App.tsx
@@ ...
 import { useEffect, useState } from "react";
-import { DishGrid } from "./components/DishGrid";
+import { DishGrid, DishGridSkeleton } from "./components/DishGrid";
 import { Footer } from "./components/Footer";
 import { Header } from "./components/Header";
@@ export default function App() {
   // The menu from the kitchen. null means "no answer yet".
   const [dishes, setDishes] = useState<Dish[] | null>(null);
+  const [failed, setFailed] = useState(false);
 
   // After the first render: ask the kitchen for the whole menu, once.
   useEffect(() => {
     fetch("/api/v1/enterprise/dishes")
-      .then((res) => res.json())
-      .then((data: Dish[]) => setDishes(data));
+      .then((res) => {
+        if (!res.ok) throw new Error(`HTTP ${res.status}`); // fetch does not fail on 404 or 500
+        return res.json();
+      })
+      .then((data: Dish[]) => setDishes(data))
+      .catch(() => setFailed(true));
   }, []);
 
@@ export default function App() {
       <main>
         <Hero />
-        <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
-          <DishGrid
-            dishes={favourites}
-            cart={cart}
-            onAdd={addToCart}
-            onChangeQty={changeQty}
-          />
-        </Section>
-        <MenuSection
-          dishes={dishes ?? []}
-          cart={cart}
-          onAdd={addToCart}
-          onChangeQty={changeQty}
-        />
+        {/* The four endings of one request: loading, error, empty, data */}
+        {dishes === null && (
+          <Section id="menu" eyebrow="All dishes" title="The menu">
+            {failed ? (
+              <p className="error">We couldn't load the menu — please try again.</p>
+            ) : (
+              <DishGridSkeleton />
+            )}
+          </Section>
+        )}
+        {dishes?.length === 0 && (
+          <Section id="menu" eyebrow="All dishes" title="The menu">
+            <p className="note">The kitchen has no dishes today.</p>
+          </Section>
+        )}
+        {dishes && dishes.length > 0 && (
+          <>
+            <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
+              <DishGrid
+                dishes={favourites}
+                cart={cart}
+                onAdd={addToCart}
+                onChangeQty={changeQty}
+              />
+            </Section>
+            <MenuSection
+              dishes={dishes}
+              cart={cart}
+              onAdd={addToCart}
+              onChangeQty={changeQty}
+            />
+          </>
+        )}
       </main>
       <Footer />
```

The grey cards come from the component that `after-L29` already has. Add it to `DishGrid.tsx`, and add the two small CSS classes to `index.css`:

```diff
// src/components/DishGrid.tsx
@@ export function DishGrid({ dishes, cart, onAdd, onChangeQty }: DishGridProps) {
   );
 }
+
+// Grey placeholder cards while the dishes are loading
+export function DishGridSkeleton({ count = 6 }: { count?: number }) {
+  return (
+    <div className="grid-3" aria-busy="true" aria-label="Loading dishes">
+      {Array.from({ length: count }, (_, i) => (
+        <div key={i} className="skeleton" />
+      ))}
+    </div>
+  );
+}
```

```diff
// src/index.css
@@ ...
     @apply flex-1;
   }
+
+  /* Loading, errors and search results (data from the API) */
+  .skeleton {
+    @apply h-96 animate-pulse rounded-md border border-line bg-paper-deep;
+  }
+  .error {
+    @apply text-center text-tomato;
+  }
+  .results {
+    @apply font-display text-2xl;
+  }
+  .results__count {
+    @apply text-base text-ink-soft;
+  }
 }
```

`fetch` only fails when the **network** fails. A `404` or a `500` is still an "answer", so `res.ok` is checked and we throw ourselves. (The students know this from L20.)

### Check (all four endings, live)

| Ending | How to see it |
|---|---|
| Loading | DevTools → Network → throttling **Slow 4G**, reload |
| Error | DevTools → Network → **Offline**, reload |
| Empty | Temporarily change the URL to `/api/v1/enterprise/dishes?category=nope`. The server answers `200` with `[]`. An empty list is **not** an error. |
| Data | Normal |

**Commit:** `git commit -am "L31: loading, error and empty states"`

---

## Step 5 · The categories too, and the data file is gone

The chips still come from `data/categories.ts`. Same idea, a second request. First the type gets the fields the API really sends (`CategoryResponse`):

```diff
// src/types.ts
@@ ...
-// One dish, with the same fields as the Le Bistro API (srmsapi.stepacademy.ge/swagger, DishResponse)
+// Shapes from the Le Bistro API (srmsapi.stepacademy.ge/swagger)
 export type Dish = {
   id: number;
@@ export type Dish = {
 };
 
+// GET /api/v1/enterprise/categories
 export type Category = {
+  id: number;
   slug: string;
   nameEn: string;
+  nameKa: string;
+  sortOrder: number;
+  dishCount: number;
 };
```

`App` asks for the categories. **Copy the first effect.** Students see the same lines twice:

```diff
// src/App.tsx
@@ import { Hero } from "./components/Hero";
 import { MenuSection } from "./components/MenuSection";
 import { Section } from "./components/Section";
-import type { CartItem, Dish } from "./types";
+import type { CartItem, Category, Dish } from "./types";
 
 const favouriteIds = [5, 15, 21];
@@ export default function App() {
   // The menu from the kitchen. null means "no answer yet".
   const [dishes, setDishes] = useState<Dish[] | null>(null);
+  const [categories, setCategories] = useState<Category[]>([]);
   const [failed, setFailed] = useState(false);
 
@@ export default function App() {
   }, []);
 
+  // The same five lines again, for the category chips.
+  useEffect(() => {
+    fetch("/api/v1/enterprise/categories")
+      .then((res) => {
+        if (!res.ok) throw new Error(`HTTP ${res.status}`);
+        return res.json();
+      })
+      .then((data: Category[]) => setCategories(data))
+      .catch(() => setFailed(true));
+  }, []);
+
   function addToCart(dish: Dish) {
     setCart((current) => [...current, { dish, qty: 1 }]);
@@ export default function App() {
             <MenuSection
               dishes={dishes}
+              categories={categories}
               cart={cart}
               onAdd={addToCart}
```

`MenuSection` receives the categories as a prop too:

```diff
// src/components/MenuSection.tsx
@@ ...
 import { useState } from "react";
-import { categories } from "../data/categories";
-import type { CartItem, Dish } from "../types";
+import type { CartItem, Category, Dish } from "../types";
 import { CategoryChips } from "./CategoryChips";
 import { DishGrid } from "./DishGrid";
@@ import { Section } from "./Section";
 type MenuSectionProps = {
   dishes: Dish[];
+  categories: Category[];
   cart: CartItem[];
   onAdd: (dish: Dish) => void;
@@ type MenuSectionProps = {
 };
 
-export function MenuSection({ dishes, cart, onAdd, onChangeQty }: MenuSectionProps) {
+export function MenuSection({
+  dishes,
+  categories,
+  cart,
+  onAdd,
+  onChangeQty,
+}: MenuSectionProps) {
   // MenuSection is the closest common parent of the chips, the search box and the grid.
   const [category, setCategory] = useState("all");
```

Now delete the `src/data` folder. **No data file is left.**

**Check:** the chips show "Everything" and five categories. Click "Desserts": the filter from L28 works, because it filters an array in memory. The API's `dishCount` field is also available if you want "Desserts (6)" on the chips.

> **Notice the repetition.** Two effects, each with the same five lines. An expert refactors when the same code appears twice. That is the next step.

---

## Step 6 · One `api()` helper

The helper knows how to ask, how to check `res.ok`, and how to turn a failure into one kind of error (`ApiError`). Add `src/lib/api.ts` (copy it from `code/after-L29`):

```tsx
// src/lib/api.ts
export class ApiError extends Error {
  status: number;
  retryAfter: number | null; // seconds, sent with 429 Too Many Requests

  constructor(status: number, message: string, retryAfter: number | null = null) {
    super(message);
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

// GET a relative /api/... path. Vite (vite.config.ts) forwards it to the real API.
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, init);

  if (!res.ok) {
    const retryAfter = Number(res.headers.get("Retry-After")) || null;
    throw new ApiError(res.status, `Request failed (HTTP ${res.status})`, retryAfter);
  }
  return (await res.json()) as T;
}
```

Both effects shrink:

```diff
// src/App.tsx
@@ import { Hero } from "./components/Hero";
 import { MenuSection } from "./components/MenuSection";
 import { Section } from "./components/Section";
+import { api } from "./lib/api";
 import type { CartItem, Category, Dish } from "./types";
 
@@ export default function App() {
   // After the first render: ask the kitchen for the whole menu, once.
   useEffect(() => {
-    fetch("/api/v1/enterprise/dishes")
-      .then((res) => {
-        if (!res.ok) throw new Error(`HTTP ${res.status}`); // fetch does not fail on 404 or 500
-        return res.json();
-      })
-      .then((data: Dish[]) => setDishes(data))
-      .catch(() => setFailed(true));
+    api<Dish[]>("/api/v1/enterprise/dishes").then(setDishes).catch(() => setFailed(true));
   }, []);
 
-  // The same five lines again, for the category chips.
   useEffect(() => {
-    fetch("/api/v1/enterprise/categories")
-      .then((res) => {
-        if (!res.ok) throw new Error(`HTTP ${res.status}`);
-        return res.json();
-      })
-      .then((data: Category[]) => setCategories(data))
+    api<Category[]>("/api/v1/enterprise/categories")
+      .then(setCategories)
       .catch(() => setFailed(true));
   }, []);
```

**Why a file, not "just fetch" in every component:** one place for the address rules, the error shape, and (in L32) the login token. Change it once, the whole app follows.

**Commit:** `git commit -am "L31: api() helper, no data file left"`

### Checkpoint A (v0.3a): about 45 minutes into the lecture

The app now equals "the whole menu from the API". Everything from L28 still works on that array. Students can start **Classwork 1** (their own shop on DummyJSON) with exactly this recipe: state, effect, `res.ok`, four endings.

---

*Break (10 minutes). Plant the question: "Click two categories quickly. Which one wins?"*

---

## Step 7 · The menu grows: ask the server per category

### Be honest about this step

With 28 dishes, an expert **keeps filtering in memory**. It is fast and simple, and that is exactly what Steps 3 to 6 did. We go one step further for a **reason**:

> "Imagine the restaurant has 5,000 dishes. About 300 bytes each, that is about 1.5 MB. We can't download everything for every guest. We ask the server for **one category**."
> (28 dishes are 8,388 bytes, so about 300 bytes per dish. This is a measured average, not a promise.)

The same thing happens in real work when the server decides: search over many items, pages, filters on a big table, data that belongs to one user. The skill is the same: **an effect that depends on something the guest chooses.**

`MenuSection` now owns the menu request. The effect **reads** `category`, so `category` goes into the dependency array:

```diff
// src/components/MenuSection.tsx
@@ ...
-import { useState } from "react";
+import { useEffect, useState } from "react";
+import { api } from "../lib/api";
 import type { CartItem, Category, Dish } from "../types";
 import { CategoryChips } from "./CategoryChips";
-import { DishGrid } from "./DishGrid";
+import { DishGrid, DishGridSkeleton } from "./DishGrid";
 import { SearchBox } from "./SearchBox";
 import { Section } from "./Section";
 
 type MenuSectionProps = {
-  dishes: Dish[];
   categories: Category[];
   cart: CartItem[];
@@ type MenuSectionProps = {
 };
 
-export function MenuSection({
-  dishes,
-  categories,
-  cart,
-  onAdd,
-  onChangeQty,
-}: MenuSectionProps) {
-  // MenuSection is the closest common parent of the chips, the search box and the grid.
+export function MenuSection({ categories, cart, onAdd, onChangeQty }: MenuSectionProps) {
   const [category, setCategory] = useState("all");
   const [query, setQuery] = useState("");
+  const [dishes, setDishes] = useState<Dish[] | null>(null);
+  const [failed, setFailed] = useState(false);
 
-  // Derived: calculated on every render from state and data, never stored in state.
-  const visible = dishes.filter(
-    (dish) =>
-      (category === "all" || dish.categorySlug === category) &&
-      dish.name.toLowerCase().includes(query.trim().toLowerCase()),
+  // The effect reads `category`, so `category` goes into the dependency array.
+  useEffect(() => {
+    const path =
+      category === "all"
+        ? "/api/v1/enterprise/dishes"
+        : `/api/v1/enterprise/dishes?category=${category}`;
+    api<Dish[]>(path)
+      .then(setDishes)
+      .catch(() => setFailed(true));
+  }, [category]);
+
+  const visible = (dishes ?? []).filter((dish) =>
+    dish.name.toLowerCase().includes(query.trim().toLowerCase()),
   );
 
@@ export function MenuSection({
         <SearchBox value={query} onChange={setQuery} />
       </div>
-      {visible.length === 0 ? (
+      {failed && <p className="error">We couldn't load the menu — please try again.</p>}
+      {!failed && dishes === null && <DishGridSkeleton />}
+      {dishes && visible.length === 0 && (
         <p className="note">Nothing on the menu matches “{query}”.</p>
-      ) : (
+      )}
+      {dishes && visible.length > 0 && (
         <DishGrid dishes={visible} cart={cart} onAdd={onAdd} onChangeQty={onChangeQty} />
       )}
```

`App` keeps only what the favourites need:

```diff
// src/App.tsx
@@ export default function App() {
   const [failed, setFailed] = useState(false);
 
-  // After the first render: ask the kitchen for the whole menu, once.
   useEffect(() => {
     api<Dish[]>("/api/v1/enterprise/dishes").then(setDishes).catch(() => setFailed(true));
@@ export default function App() {
       <main>
         <Hero />
-        {/* The four endings of one request: loading, error, empty, data */}
-        {dishes === null && (
-          <Section id="menu" eyebrow="All dishes" title="The menu">
-            {failed ? (
-              <p className="error">We couldn't load the menu — please try again.</p>
-            ) : (
-              <DishGridSkeleton />
-            )}
-          </Section>
-        )}
-        {dishes?.length === 0 && (
-          <Section id="menu" eyebrow="All dishes" title="The menu">
-            <p className="note">The kitchen has no dishes today.</p>
-          </Section>
-        )}
-        {dishes && dishes.length > 0 && (
-          <>
-            <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
-              <DishGrid
-                dishes={favourites}
-                cart={cart}
-                onAdd={addToCart}
-                onChangeQty={changeQty}
-              />
-            </Section>
-            <MenuSection
-              dishes={dishes}
-              categories={categories}
+        <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
+          {failed && <p className="error">We couldn't load the menu — please try again.</p>}
+          {!failed && dishes === null && <DishGridSkeleton count={3} />}
+          {dishes && (
+            <DishGrid
+              dishes={favourites}
               cart={cart}
               onAdd={addToCart}
               onChangeQty={changeQty}
             />
-          </>
-        )}
+          )}
+        </Section>
+        <MenuSection
+          categories={categories}
+          cart={cart}
+          onAdd={addToCart}
+          onChangeQty={changeQty}
+        />
       </main>
       <Footer />
```

### The race condition (live, 3 minutes)

Click **Main Courses**, then **Drinks** straight away. The API answers drinks in about 0.3 s and main courses in about 3 s (on purpose). Drinks arrive and are shown. Three seconds later the main courses arrive **and replace them**. The chip says "Drinks", the grid shows main courses. No error. No warning. That is why it is dangerous.

*(Verified in the browser: the chip is on "Drinks" and the grid shows main courses.)*

---

## Step 8 · Call back the old request

The effect's **cleanup** runs before the next effect. We use it to cancel the old request:

```diff
// src/components/MenuSection.tsx
@@ export function MenuSection({ categories, cart, onAdd, onChangeQty }: MenuSectio
   // The effect reads `category`, so `category` goes into the dependency array.
   useEffect(() => {
+    const controller = new AbortController();
     const path =
       category === "all"
         ? "/api/v1/enterprise/dishes"
         : `/api/v1/enterprise/dishes?category=${category}`;
-    api<Dish[]>(path)
+    api<Dish[]>(path, { signal: controller.signal })
       .then(setDishes)
-      .catch(() => setFailed(true));
+      .catch(() => {
+        if (controller.signal.aborted) return; // we cancelled it ourselves
+        setFailed(true);
+      });
+    return () => controller.abort(); // runs before the next effect
   }, [category]);
```

Repeat the experiment. Now the old request is cancelled (it shows as `(canceled)` in the Network tab), and the chip and the grid always agree.

*(Abort stops the waiting, not the work on the server. The kitchen still cooks the stew; we just stop caring about the answer.)*

---

## Step 9 · Our own hook: `useApi` (cut from the lecture)

> Not covered in class and no slides for it (the slides *A custom hook*, *Recipe: the useApi hook*, *The rules of hooks* and the hook quiz are gone). Kept only as a reference if you want it back.

Count the places that now have "state + effect + abort": `App` (dishes), `App` (categories), `MenuSection`. The same lines again. A function whose name starts with `use` can hold them. Copy `src/hooks/useApi.ts` from `code/after-L29`:

```tsx
// src/hooks/useApi.ts
import { useEffect, useState } from "react";
import { api, ApiError } from "../lib/api";

type Result<T> = { path: string; data: T | null; error: ApiError | null };

// Loads a path from the API. Pass null to load nothing.
// Every answer remembers which path it belongs to, so a slow old answer
// can never show up under a newer request (the race condition from lecture L29).
export function useApi<T>(path: string | null) {
  const [result, setResult] = useState<Result<T> | null>(null);

  useEffect(() => {
    if (path === null) return;
    const controller = new AbortController();

    api<T>(path, { signal: controller.signal })
      .then((data) => setResult({ path, data, error: null }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return; // we cancelled it ourselves
        const apiError =
          error instanceof ApiError ? error : new ApiError(0, "No connection");
        setResult({ path, data: null, error: apiError });
      });

    // Cleanup: runs when path changes or the component disappears
    return () => controller.abort();
  }, [path]);

  const current = result !== null && result.path === path ? result : null;

  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    loading: path !== null && current === null, // derived, never stored
  };
}
```

Two things in it are worth a minute:
- Every answer is **tagged with its path**. A late answer for "main-courses" can never show up under "drinks".
- `loading` is **derived** (no answer for the current path yet). It is not a `useState`. This is L28's rule about derived values, used again.

`App` no longer fetches anything. The favourites become their own component (copy `Favourites.tsx` from `code/after-L29`), and `MenuSection` uses the hook:

```tsx
// src/components/Favourites.tsx
import { useApi } from "../hooks/useApi";
import type { CartItem, Dish } from "../types";
import { DishGrid, DishGridSkeleton } from "./DishGrid";
import { Section } from "./Section";

const favouriteIds = [5, 15, 21];

type FavouritesProps = {
  cart: CartItem[];
  onAdd: (dish: Dish) => void;
  onChangeQty: (dishId: number, delta: number) => void;
};

export function Favourites({ cart, onAdd, onChangeQty }: FavouritesProps) {
  const { data, error, loading } = useApi<Dish[]>("/api/v1/enterprise/dishes");
  const favourites = (data ?? []).filter((dish) => favouriteIds.includes(dish.id));

  return (
    <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
      {loading && <DishGridSkeleton count={3} />}
      {error && <p className="error">We couldn't load the menu — please try again.</p>}
      {data && (
        <DishGrid
          dishes={favourites}
          cart={cart}
          onAdd={onAdd}
          onChangeQty={onChangeQty}
        />
      )}
    </Section>
  );
}
```

```diff
// src/App.tsx
@@ ...
-import { useEffect, useState } from "react";
-import { DishGrid, DishGridSkeleton } from "./components/DishGrid";
+import { useState } from "react";
+import { Favourites } from "./components/Favourites";
 import { Footer } from "./components/Footer";
 import { Header } from "./components/Header";
 import { Hero } from "./components/Hero";
 import { MenuSection } from "./components/MenuSection";
-import { Section } from "./components/Section";
-import { api } from "./lib/api";
-import type { CartItem, Category, Dish } from "./types";
-
-const favouriteIds = [5, 15, 21];
+import type { CartItem, Dish } from "./types";
 
 export default function App() {
   // The cart lives here: App is the closest common parent of the Header and every DishCard.
   const [cart, setCart] = useState<CartItem[]>([]);
-  // The menu from the kitchen. null means "no answer yet".
-  const [dishes, setDishes] = useState<Dish[] | null>(null);
-  const [categories, setCategories] = useState<Category[]>([]);
-  const [failed, setFailed] = useState(false);
-
-  useEffect(() => {
-    api<Dish[]>("/api/v1/enterprise/dishes").then(setDishes).catch(() => setFailed(true));
-  }, []);
-
-  useEffect(() => {
-    api<Category[]>("/api/v1/enterprise/categories")
-      .then(setCategories)
-      .catch(() => setFailed(true));
-  }, []);
 
   function addToCart(dish: Dish) {
@@ export default function App() {
   }
 
-  // Derived, like in L28: calculated on every render, never stored.
-  const favourites = (dishes ?? []).filter((dish) => favouriteIds.includes(dish.id));
-
   return (
     <>
@@ export default function App() {
       <main>
         <Hero />
-        <Section id="favourites" eyebrow="From the kitchen" title="Today's favourites">
-          {failed && <p className="error">We couldn't load the menu — please try again.</p>}
-          {!failed && dishes === null && <DishGridSkeleton count={3} />}
-          {dishes && (
-            <DishGrid
-              dishes={favourites}
-              cart={cart}
-              onAdd={addToCart}
-              onChangeQty={changeQty}
-            />
-          )}
-        </Section>
-        <MenuSection
-          categories={categories}
-          cart={cart}
-          onAdd={addToCart}
-          onChangeQty={changeQty}
-        />
+        <Favourites cart={cart} onAdd={addToCart} onChangeQty={changeQty} />
+        <MenuSection cart={cart} onAdd={addToCart} onChangeQty={changeQty} />
       </main>
       <Footer />
```

```diff
// src/components/MenuSection.tsx
@@ ...
-import { useEffect, useState } from "react";
-import { api } from "../lib/api";
+import { useState } from "react";
+import { useApi } from "../hooks/useApi";
 import type { CartItem, Category, Dish } from "../types";
 import { CategoryChips } from "./CategoryChips";
@@ import { Section } from "./Section";
 
 type MenuSectionProps = {
-  categories: Category[];
   cart: CartItem[];
   onAdd: (dish: Dish) => void;
@@ type MenuSectionProps = {
 };
 
-export function MenuSection({ categories, cart, onAdd, onChangeQty }: MenuSectionProps) {
+export function MenuSection({ cart, onAdd, onChangeQty }: MenuSectionProps) {
   const [category, setCategory] = useState("all");
   const [query, setQuery] = useState("");
-  const [dishes, setDishes] = useState<Dish[] | null>(null);
-  const [failed, setFailed] = useState(false);
 
-  // The effect reads `category`, so `category` goes into the dependency array.
-  useEffect(() => {
-    const controller = new AbortController();
-    const path =
-      category === "all"
-        ? "/api/v1/enterprise/dishes"
-        : `/api/v1/enterprise/dishes?category=${category}`;
-    api<Dish[]>(path, { signal: controller.signal })
-      .then(setDishes)
-      .catch(() => {
-        if (controller.signal.aborted) return; // we cancelled it ourselves
-        setFailed(true);
-      });
-    return () => controller.abort(); // runs before the next effect
-  }, [category]);
+  const categories = useApi<Category[]>("/api/v1/enterprise/categories");
+  const menu = useApi<Dish[]>(
+    category === "all"
+      ? "/api/v1/enterprise/dishes"
+      : `/api/v1/enterprise/dishes?category=${category}`,
+  );
 
-  const visible = (dishes ?? []).filter((dish) =>
+  const visible = (menu.data ?? []).filter((dish) =>
     dish.name.toLowerCase().includes(query.trim().toLowerCase()),
   );
@@ export function MenuSection({ categories, cart, onAdd, onChangeQty }: MenuSectio
       <div className="toolbar">
         <CategoryChips
-          categories={categories}
+          categories={categories.data ?? []}
           selected={category}
           onSelect={setCategory}
@@ export function MenuSection({ categories, cart, onAdd, onChangeQty }: MenuSectio
         <SearchBox value={query} onChange={setQuery} />
       </div>
-      {failed && <p className="error">We couldn't load the menu — please try again.</p>}
-      {!failed && dishes === null && <DishGridSkeleton />}
-      {dishes && visible.length === 0 && (
+      {menu.loading && <DishGridSkeleton />}
+      {menu.error && <p className="error">We couldn't load the menu — please try again.</p>}
+      {menu.data && visible.length === 0 && (
         <p className="note">Nothing on the menu matches “{query}”.</p>
       )}
-      {dishes && visible.length > 0 && (
+      {menu.data && visible.length > 0 && (
         <DishGrid dishes={visible} cart={cart} onAdd={onAdd} onChangeQty={onChangeQty} />
       )}
```

### Check, and plant L36

Open the Network tab and reload. You see **two requests for the same dishes** (the favourites, and the menu with "Everything"). In development each effect also runs twice, so: 4 dishes requests and 2 categories requests. In a production build (`npm run build`, `npm run preview`): 2 and 1. (Both measured.)

Two components asked for the same data, so two requests left. A cache would answer once. That is a job for TanStack Query (L36). We say it now, and we do not fix it today.

**Commit:** `git commit -am "L31: useApi hook"`

---

## Step 10 · Search that waits (cut from the lecture)

> Not covered in class and no slides for it. Kept only as a reference if you want it back.

Every letter would send a request, and the search endpoint allows only 10 a minute, then answers `429`. Two small pieces: `src/hooks/useDebounce.ts` (copy it), and the final `MenuSection` (copy it from `code/after-L29` and walk through it):

```diff
// src/components/MenuSection.tsx
@@ ...
 import { useState } from "react";
 import { useApi } from "../hooks/useApi";
-import type { CartItem, Category, Dish } from "../types";
+import { useDebounce } from "../hooks/useDebounce";
+import type { CartItem, Category, Dish, SearchResponse } from "../types";
 import { CategoryChips } from "./CategoryChips";
 import { DishGrid, DishGridSkeleton } from "./DishGrid";
@@ export function MenuSection({ cart, onAdd, onChangeQty }: MenuSectionProps) {
   const [category, setCategory] = useState("all");
   const [query, setQuery] = useState("");
+  const search = useDebounce(query.trim(), 400); // waits until typing stops
+  const searching = search !== "" && query.trim() !== "";
 
-  const categories = useApi<Category[]>("/api/v1/enterprise/categories");
-  const menu = useApi<Dish[]>(
+  const menuPath =
     category === "all"
       ? "/api/v1/enterprise/dishes"
-      : `/api/v1/enterprise/dishes?category=${category}`,
-  );
+      : `/api/v1/enterprise/dishes?category=${category}`;
+  const searchPath = `/api/v1/enterprise/search?q=${encodeURIComponent(search)}`;
 
-  const visible = (menu.data ?? []).filter((dish) =>
-    dish.name.toLowerCase().includes(query.trim().toLowerCase()),
-  );
+  const categories = useApi<Category[]>("/api/v1/enterprise/categories");
+  const menu = useApi<Dish[]>(searching ? null : menuPath);
+  const results = useApi<SearchResponse>(searching ? searchPath : null);
+
+  const dishes = searching ? (results.data?.items ?? null) : menu.data;
+  const error = searching ? results.error : menu.error;
+  const loading = searching ? results.loading : menu.loading;
+
+  function selectCategory(slug: string) {
+    setQuery("");
+    setCategory(slug);
+  }
 
   return (
@@ export function MenuSection({ cart, onAdd, onChangeQty }: MenuSectionProps) {
         <CategoryChips
           categories={categories.data ?? []}
-          selected={category}
-          onSelect={setCategory}
+          selected={searching ? "" : category}
+          onSelect={selectCategory}
         />
         <SearchBox value={query} onChange={setQuery} />
       </div>
-      {menu.loading && <DishGridSkeleton />}
-      {menu.error && <p className="error">We couldn't load the menu — please try again.</p>}
-      {menu.data && visible.length === 0 && (
-        <p className="note">Nothing on the menu matches “{query}”.</p>
+
+      {searching && results.data && (
+        <p className="results">
+          Results for “{search}”{" "}
+          <span className="results__count">· {results.data.count} found</span>
+        </p>
+      )}
+      {loading && <DishGridSkeleton />}
+      {error?.status === 429 && (
+        <p className="error">
+          One moment — you can search again in {error.retryAfter ?? 60} s.
+        </p>
+      )}
+      {error && error.status !== 429 && (
+        <p className="error">We couldn't load the menu — please try again.</p>
+      )}
+      {dishes?.length === 0 && (
+        <p className="note">Nothing on the menu matches “{search}”.</p>
       )}
-      {menu.data && visible.length > 0 && (
-        <DishGrid dishes={visible} cart={cart} onAdd={onAdd} onChangeQty={onChangeQty} />
+      {dishes && dishes.length > 0 && (
+        <DishGrid dishes={dishes} cart={cart} onAdd={onAdd} onChangeQty={onChangeQty} />
       )}
     </Section>
```

- `useDebounce(query, 400)` gives a value that follows the text **400 ms after the last key**. Its cleanup cancels the old timer, the same idea as the abort.
- `useApi(null)` means "load nothing". That is how the hook is switched off while the guest is not searching.
- A `429` gets a friendly message with the `Retry-After` seconds.

`types.ts` gets `SearchResponse` (copy from `code/after-L29`).

---

## Step 11 · A cart that survives F5 (cut from the lecture)

> Not covered in class and no slides for it. Kept only as a reference if you want it back.

State lives in the page's memory, and F5 throws the memory away. `useLocalStorage` is `useState` that also writes to the browser's storage (copy `src/hooks/useLocalStorage.ts`). In `App`:

```diff
// src/App.tsx
@@ ...
-import { useState } from "react";
 import { Favourites } from "./components/Favourites";
 import { Footer } from "./components/Footer";
@@ import { Header } from "./components/Header";
 import { Hero } from "./components/Hero";
 import { MenuSection } from "./components/MenuSection";
+import { useLocalStorage } from "./hooks/useLocalStorage";
 import type { CartItem, Dish } from "./types";
 
 export default function App() {
-  // The cart lives here: App is the closest common parent of the Header and every DishCard.
-  const [cart, setCart] = useState<CartItem[]>([]);
+  // Same as useState, but saved in localStorage: the order survives a refresh.
+  const [cart, setCart] = useLocalStorage<CartItem[]>("bistro.cart", []);
 
   function addToCart(dish: Dish) {
```

**Check:** add two dishes, press F5. The cart is still there. (Open DevTools → Application → Local Storage → `bistro.cart`.)

---

## Step 12 · The "/" shortcut: `useRef` and a cleanup (cut from the lecture)

> Not covered in class and no slides for it. The lecture teaches useEffect only, so this step, which uses `useRef`, is not in the deck. Kept only as a reference.

```diff
// src/components/SearchBox.tsx
@@ ...
+import { useEffect, useRef } from "react";
+
 type SearchBoxProps = {
   value: string;
@@ type SearchBoxProps = {
 };
 
-// A controlled input: React state holds the text, the input only shows it.
 export function SearchBox({ value, onChange }: SearchBoxProps) {
+  // A ref points at the real <input> in the page, so we can call .focus() on it
+  const inputRef = useRef<HTMLInputElement>(null);
+
+  // Press "/" anywhere on the page to jump into the search box
+  useEffect(() => {
+    function handleKeyDown(e: KeyboardEvent) {
+      if (e.key === "/" && document.activeElement !== inputRef.current) {
+        e.preventDefault();
+        inputRef.current?.focus();
+      }
+    }
+    window.addEventListener("keydown", handleKeyDown);
+    return () => window.removeEventListener("keydown", handleKeyDown); // cleanup
+  }, []);
+
   return (
     <input
+      ref={inputRef}
       type="search"
       value={value}
       onChange={(e) => onChange(e.target.value)}
-      placeholder="Search the menu…"
+      placeholder="Search the menu…  ( / )"
       aria-label="Search the menu"
       className="search"
```

- The **ref** is a reference to the real `<input>`, so we can call `.focus()`.
- The effect adds a listener to `window`. Its **cleanup removes it**: the outside world again.

### Checkpoint B

Your project equals `code/after-L29`, **minus the cut Steps 9 to 12** (that folder still contains the `useApi` hook, the search, the saved cart and the shortcut; in class the requests stay inside `App` and `MenuSection`). Commit: `git commit -am "L31: real API, cancelled requests"`.

---

## Where should the fetch code live?

> Step 9 is cut from the lecture, so this section describes the finished reference project (`code/after-L29`), not what the slides build today.

**Short answer.** Writing `fetch` inside `App.tsx` works, and it is the right *first draft* (Steps 3 to 5): the smallest change, and it shows "lift the data up". It is **not** where a professional leaves it. `App` is the **composition root**: layout, providers, routes. It should put the page together, not know server addresses or how an error is turned into a message. By Step 9 `App` no longer fetches anything.

| Place | Verdict |
|---|---|
| Inline in a component or in `App` (Steps 3 to 5) | Fine as a learning draft and for a tiny app. It is where students *meet* the effect. |
| In `App` at the end of the lecture | **No.** `App` grows (it already holds the cart), and the addresses get copied around. |
| `lib/api.ts` (Step 6) and `hooks/useApi.ts` (Step 9) | **Yes.** One place for *how* to ask, and one for *when* to ask. |
| `hooks/useMenu.ts` (Step 13) | **Best for this course.** One place for *what* to ask. The only file that knows the addresses. |
| TanStack Query (L36), Server Components (Next.js) | What professionals use today. Same layers, less code. |

**The layers, each with one job**

| Layer | File | Its one job |
|---|---|---|
| Talk to the server | `lib/api.ts` | `fetch`, `res.ok`, one kind of error |
| Ask, wait, cancel | `hooks/useApi.ts` | loading, error, abort, a late answer can't win |
| **Say what we need** | `hooks/useMenu.ts` | `useDishes(category)`, `useCategories()`, `useSearch(query)`: the addresses and the answer types, tied together |
| Show | components | They call a hook and draw. They never see a URL. |

**Why it pays off**

- **Today's code repeats the address.** In `after-L29` the address strings sit in two components, five times, and each call writes its answer type by hand (`useApi<Dish[]>(path)`). A wrong pair compiles fine.
- **L36 touches one file.** When we move to TanStack Query, only `useMenu.ts` changes (`useQuery` instead of `useApi`). The components stay as they are.
- **L39 (testing) mocks one place.** Replace `useMenu` in a test, and no component needs a network.
- **L32's dish page** calls `useDishes("all")`. It does not need to know the address.
- **Validation (L27: parse, don't trust)** has a home: next to the request, not inside JSX.

> Why not go further today? A separate `api/menu.ts` with `getDishes()` functions is what TanStack Query will want (`queryFn`). With our own hook it adds a "key and loader" pair that must stay in sync, which is exactly what `queryKey` solves in L36. So we stop at hooks, and let L36 take the next step.

---

## Step 13 (optional) · One place for the addresses

> Builds on Step 9, which is cut from the lecture. Reference only.

**Verified** like the other steps: it builds and lints, and in a real browser against the live API it behaves exactly like `after-L29`: the same requests at load (4 dishes and 2 categories in development), the category switch, the debounced search (1 request), the saved cart, and the race fix.

New file:

```tsx
// src/hooks/useMenu.ts
import type { Category, Dish, SearchResponse } from "../types";
import { useApi } from "./useApi";

// The only file that knows the addresses of the menu endpoints.
// A component asks for "the dishes of a category". It never sees a URL,
// and the type of the answer is tied to the address in one place.
const MENU = "/api/v1/enterprise";

function dishesPath(category: string) {
  return category === "all"
    ? `${MENU}/dishes`
    : `${MENU}/dishes?category=${encodeURIComponent(category)}`;
}

export function useCategories() {
  return useApi<Category[]>(`${MENU}/categories`);
}

// category: "all", a category slug, or null to load nothing for now
export function useDishes(category: string | null) {
  return useApi<Dish[]>(category === null ? null : dishesPath(category));
}

// query: the text to look for, or null to load nothing for now
export function useSearch(query: string | null) {
  const path = query === null ? null : `${MENU}/search?q=${encodeURIComponent(query)}`;
  return useApi<SearchResponse>(path);
}
```

The two components stop knowing addresses:

```diff
// src/components/MenuSection.tsx
@@ ...
 import { useState } from "react";
-import { useApi } from "../hooks/useApi";
 import { useDebounce } from "../hooks/useDebounce";
-import type { CartItem, Category, Dish, SearchResponse } from "../types";
+import { useCategories, useDishes, useSearch } from "../hooks/useMenu";
+import type { CartItem, Dish } from "../types";
 import { CategoryChips } from "./CategoryChips";
@@ export function MenuSection({ cart, onAdd, onChangeQty }: MenuSectionProps) {
 
-  const menuPath =
-    category === "all"
-      ? "/api/v1/enterprise/dishes"
-      : `/api/v1/enterprise/dishes?category=${category}`;
-  const searchPath = `/api/v1/enterprise/search?q=${encodeURIComponent(search)}`;
-
-  const categories = useApi<Category[]>("/api/v1/enterprise/categories");
-  const menu = useApi<Dish[]>(searching ? null : menuPath);
-  const results = useApi<SearchResponse>(searching ? searchPath : null);
+  const categories = useCategories();
+  const menu = useDishes(searching ? null : category);
+  const results = useSearch(searching ? search : null);
```

```diff
// src/components/Favourites.tsx
@@ ...
-import { useApi } from "../hooks/useApi";
+import { useDishes } from "../hooks/useMenu";
 import type { CartItem, Dish } from "../types";
@@ type FavouritesProps = {
 export function Favourites({ cart, onAdd, onChangeQty }: FavouritesProps) {
-  const { data, error, loading } = useApi<Dish[]>("/api/v1/enterprise/dishes");
+  const { data, error, loading } = useDishes("all");
   const favourites = (data ?? []).filter((dish) => favouriteIds.includes(dish.id));
```

**Check:** search the project for `/api/v1`. It appears only in `useMenu.ts` (and in the comments of `types.ts`).

**Commit:** `git commit -am "L31: menu hooks, one place for the addresses"`

**When to teach it.** Five minutes at the end of the lecture, or as the homework refactor ("move every address into one file"). It is not needed to reach `after-L29`. If you want it in the main flow, the natural place is right after Step 9, when students see the same `useApi<Dish[]>(...)` written in three places.

---

## Decisions the lecturer must know

1. **Filter in memory or on the server?** Steps 3 to 6 filter in memory (right for 28 dishes). Step 7 asks the server (right for big data, and needed to teach effects that depend on the guest's choice). Say it openly: "Today the server filter is a lesson. With 28 dishes, keep it in memory." If a student asks, they are right.
2. **Where does the data live?** First in `App` (one source, props down). In Step 9 each component owns what it needs, and the same dishes are asked for twice. That is on purpose: it creates the need for a cache (L36).
3. **The favourites are hard-coded ids** (5, 15, 21). Today they exist. The catalog is shared and editable, so if someone deletes a dish the section shows fewer cards. A real API would send a `featured` flag. Say: "Ids are fragile. A flag from the server is better."
4. **The order.** `GET /enterprise/dishes` is sorted A to Z by name (accents and lowercase last), not by course. After Step 5 you can sort by the categories' `sortOrder` and then by name, or live with it. `GET /learning/menu` is already grouped by course.
5. **The data is shared and editable.** The Admin password is public, so students can change the catalog. Today it contains a test dish "ჰჰჰ" at $10000 (starters, id 28) and one named "bvvbv". Before class, look at the page. The recorded snapshot in `_shared/bistro-data.js` is the safe fallback for slides. (`POST /admin/seed/reset` restores the seed data; it is an Admin action, use it on purpose.)
6. **StrictMode** doubles requests in development. It is not a bug. Never remove StrictMode to hide it.
7. **Photos are heavy.** The 28 photos together are about 3.9 MB (four of them over 200 KB). The API caches them for 4 hours, so the first load on a slow Wi-Fi is the slow one. Open the app once before class.
8. **The API limit is per IP.** 10 requests a minute on some endpoints. A classroom behind one router shares it, so show the endless-loop demo from the slides, not live on the real API; students use DummyJSON.
9. **Where the fetch code lives.** In `App` only as a first draft. See "Where should the fetch code live?" above. Step 13 is the professional finish.

---

## Before class (10 minutes)

- [ ] `https://srmsapi.stepacademy.ge/api/v1/health` answers `{"status":"healthy"…}`
- [ ] Open the live menu once (photos cached). Look for test dishes and odd prices.
- [ ] Favourite ids 5, 15 and 21 still exist (the guide's slides assume it).
- [ ] Start from a clean `after-L28` copy. `npm install`, `npm run dev`. The page works.
- [ ] DevTools open on the Network tab, throttling menu visible.
- [ ] A second terminal tab ready to restart `npm run dev` after the proxy step.
- [ ] Slide 7 (the HTTP lab, after the homework check: a drum with GET, POST, PUT, DELETE) opens and plays. Roll the drum by dragging it or with the mouse wheel. The Bistro Swagger is built in, so it works offline; the Connect box needs the internet only for other Swagger links. It is a simulation: nothing is sent to a server.

---

## When something breaks

| You see | Cause | Fix |
|---|---|---|
| `blocked by CORS policy` | An absolute `https://srmsapi…` address from `localhost:5173` | Use the relative `/api/...` path and the proxy |
| `404` on `/api/...` right after the proxy step | The dev server was not restarted | Stop it, run `npm run dev` again |
| `Unexpected token '<' … is not valid JSON` | The path is wrong and the server answered an HTML page | Check the path in the Network tab |
| Hundreds of requests | `fetch` in the component body, or an effect without a dependency array | Move it into `useEffect(…, [])` |
| Two requests for one | StrictMode in development | Expected |
| The grid shows the wrong category | The race condition | Cleanup with `AbortController` (Step 8) |
| `429 Too Many Requests` | Too many requests from one IP (an endless fetch loop does it) | Fix the loop; wait the `Retry-After` seconds |
| A dish shows "Off the menu today" | `isAvailable: false` from the API | Expected |

---

## Questions students ask

- **"Why not just `await` in the component?"** A component function must return JSX right away. It cannot wait. The first draw happens without data.
- **"Why `[]`?"** The effect reads nothing from the component, so it needs to run only once.
- **"Why do we see the error only in the console, not on the page?"** Because Step 3 has no error handling yet. Step 4 adds it.
- **"Why is the order different from the file?"** The file was sorted by us. The API sends A to Z.
- **"Can we skip the proxy and ask the API directly?"** Not from `localhost:5173`: the API did not allow that address when we checked.
- **"Why two requests for the same dishes in Step 9?"** (Only if you teach the cut Step 9.) Each component asks on its own. A cache fixes it. Coming in L36.
