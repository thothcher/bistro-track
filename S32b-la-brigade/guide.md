# L32b · La brigade — lecturer guide

**Architecture and custom hooks.** One lecture between routing (S32) and context (L31-context).
**Deck:** [`index.html`](index.html), 43 slides. **Project on screen:** `dishes-app` (Tasty Corner), as it is today.
**Students' sheets:** [`classwork.md`](classwork.md), [`homework.md`](homework.md). **Practice:** [React Flow Lab](https://thothcher.github.io/react-lab/), group "Architecture and custom hooks".

---

## In one minute

| | |
|---|---|
| **Why this lecture exists** | The second half of the data lecture was cut for time: custom hooks, race conditions and cleanup, a saved cart, debounce, `useRef`. And nobody has yet looked at the app as a whole. |
| **Students learn** | To describe an app as floors with one job each; to trace a click through the files; to read a custom hook line by line; cleanup for a request, a timer and a listener; `useLocalStorage`, `useDebounce`, `useRef`; "you might not need an effect" |
| **The two problems** | 1. 48 files and no map: nobody can say where a thing lives. 2. Three cracks the map shows: the same menu fetched by three pages, a cart F5 empties, a request per letter |
| **The two answers** | 1. A map and one rule (imports only go down). 2. Custom hooks and cleanups |
| **Nothing new is added to the app** | Except three small repairs at the end (slide "The better plan") |
| **Classwork** | Each has two parts: a lab task that checks itself, then work on the student's own shop. Part 1B is done **without** AI on purpose; part 2B with it |

---

## Before class (about 45 minutes)

- [ ] `dishes-app` runs (`npm run dev`) and the menu loads.
- [ ] Open these files once and keep them as tabs: `pages/MenuPage.tsx`, `hooks/useApi.ts`, `hooks/useOpenStatus.ts`, `lib/hours.ts`, `lib/api.ts`, `components/DishCard.tsx`, `components/CartDrawer.tsx`, `components/Header.tsx`, `context/CartProvider.tsx`.
- [ ] Do the walk of slide 22 in the real app with DevTools → Network open (filter: `dishes`): Home → Menu → a dish → Home. Count the requests. Add two dishes, press F5.
- [ ] Open the lab ([`react-lab/#architecture-1`](https://thothcher.github.io/react-lab/#architecture-1)) and solve the five Architecture tasks once. Decide how the students get the link (class chat).
- [ ] Run the Masterclass prompt (slide 38) on `dishes-app` with `MenuPage.tsx`, `useApi.ts` and `CartProvider.tsx` pasted. Keep the answer; mark one row that is right and one that is wrong.

## What to know about the project before you teach it

- `context/` uses two tools the students have **not** learned: context and `useReducer`. In this lecture `CartProvider` and `AuthProvider` are boxes with a label ("owns the cart", "owns the session"). Do not explain how they work: that is the next lecture, and the closed boxes are its hook.
- The dish page is addressed as `/dish?id=7`. The routing lecture taught `/menu/:id`. The deck names this as an improvement (slide "The better plan"), it is not an error.
- `useApi` protects against the race twice: it aborts the old request **and** labels every answer with its key. `loading` is not state; it is calculated.
- The app has no search and no saved cart. Both are today's repairs.

---

## The 120 minutes

| Time | Block | Slides | What happens |
|---|---|---|---|
| 0:00 | Hello | 1–4 | Why we stop and read; the goal: draw the app from memory |
| 0:03 | Quiz and questions | 5–9 | Four quiz slides (three on routing, one on effects), then real questions and two homework demos |
| 0:12 | Problem 1 | 10–12 | "48 files, no map"; **Where does it live?** (the room votes on eight lines of code) |
| 0:18 | Solution 1 | 13–17 | **The map** floor by floor and the rule; a quick check; **two traces** with VS Code next to the slides; reading `MenuPage` |
| 0:36 | Classwork 1 | 18–19 | A: the lab (8 min). B: the map of their own shop, in the README, no AI (10 min) |
| 0:54 | Break | 20 | |
| 1:04 | Problem 2 | 21–25 | The mini site: count the requests, press F5; why a hook shares no data; a request per letter |
| 1:11 | Solution 2 | 26–35 | A hook in one picture; **`useApi` line by line**; the race demo; `useLocalStorage` (live); `useDebounce` (live, then back to slide 24); `useRef`; you might not need an effect; a quick check; the better plan; mistakes |
| 1:35 | Classwork 2 | 36–37 | A: the lab (6 min). B: with AI: a saved cart and a calm search (10 min) |
| 1:51 | Masterclass | 38–39 | A review prompt; checking its claims |
| 1:56 | Wrap-up | 40–43 | Recap, flip cards, homework, the teaser for context |

**Running late?** Cut in this order: slide 39 (say it in one sentence), the quick check on slide 33, the `useRef` slide 31 (give it as reading), four of the eight lines on slide 11. Never cut the two traces (15–16) or `useApi` (27): they are the lecture.

---

## The demos

| Slide | Demo | What to do |
|---|---|---|
| 11 | Where does it live? | The room votes, you click the majority's folder. The explanation appears. "Next line" goes on; the last line (the cart's `useReducer(cartReducer, [])`) plants the F5 problem |
| 22 | Count what the app asks for | Click Home → Menu → Coq au vin → Home: one `GET /dishes` per click. "Add" on the menu, then **F5**: the cart is 0. Press next for the summary |
| 24 | Every letter is a request | Type `coq au vin` on "every letter": ten requests; the eleventh gets 429. Come back from slide 30 and switch to "wait 400 ms" |
| 28 | Two requests, one screen | "Main courses" then "Drinks" within a second. In "no cleanup" the slow answer overwrites the fast one; in "abort + label" its bar turns grey and nothing is overwritten |

All four work offline. The input on slide 24 keeps the keyboard: click outside it before you press an arrow key.

## The live build

Short, because the lecture is about reading.

1. **Slide 29, `useLocalStorage`:** type it in a scratch project or in a student's shop on the projector (the code grows with the steps; **Copy** copies the visible lines).
2. **Slide 30, `useDebounce`:** the same.
3. **Slide 34, row 1:** in `dishes-app`, create `src/hooks/useMenu.ts`:
   ```ts
   export function useCategories() {
     return useApi<DishCategory[]>("/api/v1/enterprise/categories");
   }
   export function useDishes(category: string | null = null) {
     return useApi<Dish[]>(
       category ? `/api/v1/enterprise/dishes?category=${encodeURIComponent(category)}` : "/api/v1/enterprise/dishes",
     );
   }
   ```
   Use it in `HomePage`, `MenuPage` and `DishDetailsPage`. Search the project for `/api/v1/enterprise/dishes`: one file. Say clearly: this tidies the addresses; it still sends three requests.

---

## Questions students ask

- **"Is this the only right folder structure?"** No. Projects differ (by feature, by layer). What every good one has is a rule you can say in one sentence, and files that follow it.
- **"Hook or plain function?"** Does it need `useState`, `useEffect` or another hook? Then a hook. Otherwise a function in `lib`.
- **"Why do three pages fetch the same menu? Isn't that a bug?"** It is a limit of the tool: each caller of a hook gets its own state. Sharing server data needs one owner that outlives the pages; the course has two lectures for the tool made for it.
- **"Why abort and a label, both?"** The abort saves the network and the server's work. The label guarantees a correct screen even if an old answer arrives before the abort takes effect.
- **"localStorage for the token too?"** Our app does that, and it is a trade-off: any script on the page can read it. The security day comes back to it.
