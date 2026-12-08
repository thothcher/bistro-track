# L32 · The pantry — lecturer guide

**Zustand and "where does this state live?"** Le Bistro track, lecture 6 of 10 (syllabus v2: **L34**, React lecture 7).
**Deck:** [`index.html`](index.html), 54 slides. **Code:** starts from [`../code/after-L31`](../code/after-L31), ends at [`../code/after-L32`](../code/after-L32). The cover and Classwork 1 have a download button for the starting code; slide 11 has one for [`../code/L32-extras`](../code/L32-extras).

> **Changed on 2026-11-28.** L31 now moves only the cart into a context (with its reducer); the session stays in `App` as props. So L32 starts from one provider, not two, and the session store replaces App's session state and props. L32 also starts with **two small extras** that L31 no longer adds ("Order all three", "Empty the order", an FAQ page from a compound `Accordion`): the later lectures build on them.
> **Changed on 2026-12-05.** Six slides added: a hooks warm-up game (slide 2), "Zustand: what is in the name?" with the library shelf and the real code inside (3), the restaurant picture "A loudspeaker, or a buzzer?" (15), "One task, two ways" (18), "Three tools, three jobs" (useState, context, Zustand: 36) and "Where Zustand is used, and why" (41). The agenda keeps 120 minutes: Hello 9, Questions 8, Problem 1 4, Solution 1 28, Part 2 24, Classwork 2 13, Masterclass 6, Wrap-up 3.
**Students' sheets:** [`classwork.md`](classwork.md), [`homework.md`](homework.md). **Masterclass script:** [`masterclass.md`](masterclass.md).

---

## In one minute

| | |
|---|---|
| **Students learn** | Which hook does which job (a warm-up), what the word Zustand means and what is inside the library (a variable and a list of listeners), the restaurant picture (a loudspeaker for context, a buzzer for a selector), what a store is, `create`, selectors (a selector is a question), why no selector means everybody re-renders, `useShallow`, `persist` with `partialize`, `getState()` and `subscribe()` outside components, the five homes of state (local, URL, form, store, server) and the four questions that pick one, client state vs server state, where useState, context and Zustand each shine, where Zustand is used in real projects and why, Redux Toolkit in one slide |
| **Le Bistro gets** | First two small extras: "Order all three", "Empty the order" and an FAQ page from a compound `Accordion` (`code/L32-extras`). Then `cartStore` (Zustand + `persist`, the same `cartReducer` inside) and `authStore`: no provider, and no session props (the session leaves `App`); `api.ts` signs the guest out when the token expires. `main.tsx` goes from 1 wrapper to 0 |
| **Students' project** | v0.6: stores for the cart and the session, selectors everywhere, a "where does it live?" table in the README |
| **The two problems** | 1. One click on "Add to cart" re-renders every card (25 on the real menu), and a context needs a provider. 2. Server data copied into a client store goes stale |
| **The two answers** | 1. A store with selectors. 2. The state map: ask whose state it is first |
| **AI** | Classwork 2 is done with an AI: a CRAFT prompt (Context, Role, Action, Format, Target), then the students check the code. The Masterclass rebuilds Le Bistro after L32 with one prompt |

**Numbers:** the L31 app re-renders 25 `DishCard`s for one click; the L32 app re-renders 1 (measured on the production build with a render counter). The slides show 12 cards and say "25 on the real menu".

---

## Before class

- [ ] Your Le Bistro from L31 runs (or download it with the button on the cover: `code/after-L31` without `node_modules`, then `npm install`).
- [ ] Download the extras (the button on slide 11) and add them once at home, following their README: about 10 minutes.
- [ ] Do the measurement once: in `code/after-L31`, open the menu, switch on React DevTools → Components → ⚙ → **Highlight updates when components render**, and add one dish. Every card flashes. That is the problem you will show.
- [ ] `code/after-L32` open in a second VS Code window.
- [ ] The API's test accounts at hand (listed on https://srmsapi.stepacademy.ge/swagger): you sign in once in the second half, and the token lives 2 minutes.
- [ ] Try the demos on slides 2, 3, 13, 15, 18, 21, 24, 31, 36, 37, 40 and 41 once. They run in the deck, no internet needed.
- [ ] Put the link to [`../student-project.md`](../student-project.md) in the class chat again: v0.6 has a new table to write.

---

## Learn it first (40 minutes)

### 0. The warm-up, the word, and what is inside

- **The warm-up (slide 2)** is retrieval practice: five hooks from earlier lectures (useState, useEffect, useNavigate, useContext, useReducer) and five Le Bistro jobs, plus one job that none of them does well ("only the card whose number changed draws again, and `api.ts` can sign the guest out"). Leave that one open: the gap is what makes the store make sense later. Solution 1 closes it (slides 15 and 16).
- **The word:** Zustand is German for "state" (*der Zustand*, the condition something is in), said "TSOO-shtahnt". It comes from pmndrs, a group of open-source developers: Paul Henschel started it in April 2019 and Daishi Kato maintains it today (GitHub: repository created 2019-04-09; dai-shi and drcmda are the top two contributors). Jotai's docs: "Jotai means 'state' in Japanese. Zustand means 'state' in German." Its npm description: "Bear necessities for state management in React", hence the bear.
- **What is inside** (`node_modules/zustand/esm/vanilla.mjs`, 24 lines, and `react.mjs`, 22 lines, version 5.1.0): a variable `state`, a `Set` of listeners, `setState` (if the new state is not the same by `Object.is`, merge it with `Object.assign` and call every listener), `getState`, and `subscribe` (add a listener, return the function that removes it). `create` turns that into a hook that calls React's `useSyncExternalStore(api.subscribe, () => selector(api.getState()))`, and copies `getState`, `setState` and `subscribe` onto the hook with `Object.assign`: that is why `useCartStore.getState()` works in `api.ts`. The slide shows both files simplified (the `replace` flag and `getInitialState` are left out).
- **Size:** `import { create } from "zustand"` bundled with Rolldown, minified and gzipped: 395 bytes, React not counted (measured 2026-12-05).
- **Real projects (slide 41, checked 2026-12-05):** npm downloads in the week 28 Nov – 4 Dec 2026: zustand 98,704,190, react-redux 65,680,248, @reduxjs/toolkit 53,504,197, jotai 11,408,202 (react 280,898,137). GitHub: 59,198 stars. React Flow (`@xyflow/react` 13.0.3) builds five stores with `createStore` from `zustand/vanilla` (viewport, connection, nodes, edges, selection); React Three Fiber (9.8.2) creates its root store with `createWithEqualityFn` from `zustand/traditional`, and `useThree(selector)` reads it; Dify lists zustand in `web/package.json`, and a GitHub code search finds 48 TypeScript files in it that use Zustand (its file uploader makes one store per uploader and passes it down with a context).

> **Say it like this:** "A store is a variable plus a list of who listens. A context is a loudspeaker: every guest hears every call. A store with a selector is a buzzer: only the guest whose order is ready looks up."

### 1. The cost of a context

A context re-renders **every component that reads it** when its value changes. In L31, `DishCard` calls `useCart()` to ask "how many of me?", so adding one dish wakes all of them. For twelve cards it is unnoticeable. For a long list, or a value that changes many times a second (a timer, a text field), it matters. Splitting contexts (as L31 did) helps; a store with selectors fixes it at the root.

### 2. A store

```ts
export const useCartStore = create<CartState>()((set) => ({
  items: [],
  add: (dish) => set((s) => ({ items: cartReducer(s.items, { type: "added", dish }) })),
}));
```

- `create` builds a **store**: one object holding the state and the actions. It lives in a module, **outside React**. No provider.
- `set` merges what you return into the state (shallowly). `set((s) => ({ … }))` reads the old state `s`.
- `create<CartState>()(…)` has two pairs of parentheses on purpose: it is how TypeScript infers the state type once you add middleware.
- `create` returns a **hook**: `useCartStore(selector)`.
- Our rules did not change: the actions call the same pure `cartReducer` from L31. Only where they live changed. (This is what L31's homework said: "keep your reducer".)

> **Say it like this:** "The pass handed finished plates from person to person. The pantry is a room: any cook walks in and takes exactly the one thing they need."

### 3. Selectors

```ts
const qty = useCartStore((s) => s.items.find((i) => i.dish.id === dish.id)?.qty ?? 0);
```

A **selector** is a function from the whole state to the piece you need. After every change Zustand runs every selector again and compares the result with the previous one using `Object.is`. Only components whose result **changed** re-render.

- Return **primitives** (numbers, strings, booleans) or an existing object (`s.items`, `s.add`). A selector may calculate (`s.items.reduce(…)`): the number is what counts.
- **Actions** never change, so `useCartStore((s) => s.add)` never causes a render. Select them one by one.
- **No selector** (`const { items, add } = useCartStore()`) subscribes to the whole store: everybody re-renders on every change. It works, which makes it a silent bug.
- **A selector that builds a new object or array** (`(s) => ({ a: s.a, b: s.b })`) returns a new value every time. React sees "changed" on each check and loops: `The result of getSnapshot should be cached to avoid an infinite loop`, then `Maximum update depth exceeded`. Fix: one selector per value, or `useShallow` (`import { useShallow } from "zustand/react/shallow"`), which compares the pieces instead of the object.
- Name selectors `selectX` and keep them with the store (`selectCount`, `selectTotal`, `selectQtyOf(id)`).

### 4. `persist`

```ts
create<CartState>()(
  persist((set) => ({ … }), { name: "bistro.cart", partialize: (s) => ({ items: s.items }) }),
)
```

A **middleware** wraps the creator and adds a behaviour. `persist` saves the state to localStorage after every change and reads it back when the app starts. `name` is the key; `partialize` picks what to save (the data, not the functions, and not temporary flags). It writes `{ "state": { … }, "version": 0 }`, so a cart saved by L31 (a bare array under the same key) is ignored once and the cart starts empty. If you change the shape later, bump `version` and write `migrate`. This replaces `loadCart` and the saving `useEffect` of L31's provider (about 20 lines).

### 5. Outside React

The store is a plain object with a hook on top:

| Call | Use |
|---|---|
| `useCartStore(selector)` | in components: subscribes |
| `useAuthStore.getState()` | anywhere: reads once, no subscription |
| `useAuthStore.setState(…)` | anywhere: changes the state |
| `useAuthStore.subscribe((state, before) => …)` | anywhere: runs on every change (L34 uses it to empty a cache on sign-out) |

`api.ts` is not a component, yet it can call `useAuthStore.getState().logout()` when the API answers 401 with `X-Token-Expired: true`. `RequireAuth` then sees `session === null` and redirects. **Never** use `getState()` in a component body for something shown on screen: it will not update.

### 6. The state map

| Home | Tool | Le Bistro example |
|---|---|---|
| Local | `useState` | is the cart panel open? |
| URL | `useSearchParams`, route params | category, search text, dish id |
| Form | React Hook Form (L33) | the sign-up fields |
| Store | Zustand | the cart, the session |
| Server | TanStack Query (L34, L35) | the menu, the profile, the order queue |

Ask **in this order**: Does the server own it? → Must it survive F5 or be shared in a link? → Is it the draft of a form? → Do far-apart components need it? → otherwise it is local. **Client state** (ours, never old, always there) and **server state** (the server's, can get old, arrives later, can fail) need different tools. A store is a good home for the first and a bad one for the second: that is Problem 2.

### 7. Redux Toolkit

The older, bigger sibling. One store for the whole app, `createSlice` (state + reducers + actions), `configureStore`, a `<Provider>`, `useSelector` and `dispatch`. Reducers may "mutate" because Immer turns it into an immutable update. RTK Query is its answer to TanStack Query. Students meet it in job ads; the slide gives them the words, and `redux-toolkit.js.org` the tutorial for the day they need it.

### Check yourself

1. Why does adding one dish re-render 25 cards with a context and 1 with a store? → The context wakes every reader; a selector wakes only components whose answer changed.
2. What is wrong with `useCartStore((s) => ({ count: s.items.length }))`? → It builds a new object on every check: an infinite loop. Select the number, or use `useShallow`.
3. What does `partialize` do? → Chooses what `persist` saves: the data, not the functions.
4. Why can `api.ts` read the session but could not with a context? → A store is a plain object; a context exists only inside the component tree.
5. Where should the menu from the API live? → Not in a store: it is the server's. TanStack Query (L34).
6. Where should the search text live? → The URL: shareable, survives F5, Back works.

Further reading: the Zustand docs (zustand.docs.pmnd.rs → "Getting started", "Persisting store data", "Prevent rerenders with useShallow"), react.dev → *Choosing the State Structure* and *Sharing State Between Components*, and the Redux Toolkit "Essentials" tutorial (redux-toolkit.js.org).

---

## The 120 minutes

| Time | Block | Slides | What happens |
|---|---|---|---|
| 0:00 | Hello | 1–6 | Greeting; **warm-up: which hook does the job?** (five hooks, five jobs, one job left open); **the word Zustand and the library shelf** (npm install, open the book: two files, 46 lines); menu, route, the blind rolls up on `main.tsx` |
| 0:09 | Questions | 7–11 | Backup questions, two quizzes; two v0.5 demos, each ending with "Highlight updates"; **two small extras**: "Order all three", "Empty the order", the FAQ page (live, or hand out the zip) |
| 0:17 | Problem 1 | 12–14 | **Add one espresso, count the renders**, and "What would we need?" |
| 0:21 | Solution 1 | 15–27 | **A loudspeaker, or a buzzer?** (the restaurant picture), a store lives outside React, `create` in one picture, **one task, two ways**, **the cart store (live)**, **components read the store (live)**, three ways to read the cart, **remove the provider (live)**, persist, watch it save, outside React, mistakes, quiz |
| 0:49 | Classwork 1 | 28 | A cart store with persist in their shop |
| 1:04 | Break | 29 | |
| 1:14 | Problem 2 | 30–32 | **A copy of the server, going stale**; "What would we need now?" |
| 1:17 | Solution 2 | 33–45 | Five homes, four questions, client vs server state, **three tools, three jobs**, **the sorting game**, **the session store (live)**, **api.ts signs out (live)**, the token expires, **where Zustand is used, and why**, Redux Toolkit, the page at the end, mistakes, quiz |
| 1:38 | Classwork 2 with AI | 46–47 | The lab warm-up, then students prompt an AI for a cart store and a state map, and check it |
| 1:51 | Masterclass | 48–50 | One prompt rebuilds Le Bistro after L32: part by part, run and check, the short version |
| 1:57 | Wrap-up | 51–54 | Recap, flip cards, homework, next time (forms) |

Running late? Hand out the extras zip (slide 11) and let the students add them at home: nothing today depends on them. The new slides have short versions: on slide 2 press "Show the rest" after two or three jobs; on slide 3 install, open the book and read the six titles in one breath; on slide 15 one order per mode; slide 41 is one sentence per project. Skip slides 17 (anatomy: say "four ideas"), 25 (outside React: it returns on slide 39), 27 and 45 (quizzes) and 42 (Redux: one sentence). In the second half, copy `authStore.ts` instead of typing slide 38. Never skip the classworks. In the Masterclass, show the parts (slide 48) and the short version (slide 50), and skip the live run.

---

## Classwork 2 with AI and the Masterclass

**Classwork 2 with AI** (slide 47, 13 minutes, after the lab warm-up on slide 46). The task is a cart store (Base), a session store and a self-signing-out `api.ts` (Plus), and a state-map table in the README (Pro). The students write a five-part prompt (**CRAFT**), the AI writes the code, and they check it against "Done when".
- Any AI tool works: Claude, ChatGPT, Copilot Chat. Students who have none can pair up.
- Walk around and ask students to explain one line the AI wrote. Code they can't explain doesn't count.
- When the answer doesn't work, the next prompt is the exact error message.
- The template, a sample prompt (blurred on the slide until clicked) and the follow-up prompts for the AI's usual mistakes are in [`classwork.md`](classwork.md).

**Masterclass** (slides 48–50, 6 minutes). One prompt rebuilds Le Bistro as it is after today:
1. **The prompt, part by part.** Each press opens one part. For each, one sentence: what would the AI do without it?
2. **Run it, then check it.** Show the answer and go through the checks: each one is something from today.
3. **The short version.** The same five parts as one paragraph; press next and each part lights up.

**Before class:** run the Masterclass prompt once and keep the answer open (a minute or two, and it varies). The exact texts are in [`masterclass.md`](masterclass.md).

---

## The demos

| Slide | Demo | How |
|---|---|---|
| 2 | Warm-up: which hook does the job? | Drag a hook onto its job, or click the hook and then the job. A wrong match shakes and says what that hook really does; two wrong tries connect it by themselves (grey tag). "Show the rest" finishes. The striped job has no hook (useContext gets "Close!"). Press next: it gets "Zustand · today" |
| 3 | The library shelf | "npm install zustand" (or next): the book drops onto the `package.json` shelf. "Open the book": six ideas on the left page, the simplified real code on the right; "Next idea" or the clicker walks it (the page turns to the React half at idea 5). "Close the book" goes back |
| 11 | The two small extras | "Order all three" twice: three lines with 2 each (the L31 reducer). "Empty the order", F5: still empty. `/faq`: opening a question closes the open one |
| 13 | Add one espresso, count the renders | Click any card's button: the header and all 12 cards flash and their counters go up. The big number is the total. Reset |
| 15 | A loudspeaker, or a buzzer? | Pick "Pass the plate", "Loudspeaker" or "Buzzer", then send the order: the plate walks from table to table, all twelve guests look up, or one buzzer goes off. The counter adds the guests who looked up; switching resets it. Next ×4: the translation |
| 18 | One task, two ways | "Click Add on the Espresso": all 25 boxes flash on the context side, 1 on the store side. Next ×4: the four pairs of facts |
| 21 | Three ways to read the cart | "Store + selector": click → 2 renders. "Context (L31)": 13. "Store, no selector": 13. Switching resets |
| 24 | Watch it save | Add a dish: the JSON under `bistro.cart` changes. **Press F5**: the page empties, then the order is rebuilt from the JSON. **Clear storage**, then F5: empty |
| 31 | A copy of the server, going stale | `loadDishes()` fills the store (flags flip by hand). "Kitchen: switch it off": the store's card turns **stale**. "A second page loads it too": a second request |
| 36 | Three tools, three jobs | Click a situation: the winning tool lifts, the others fade, the line below says why. Ask for hands before each click |
| 37 | Where does it live? | Click a card, then a home. A wrong home shows the question to ask; after two wrong tries the card places itself. The first-try score counts at the end |
| 40 | The token expires | Sign in → fast-forward → `GET /profile`: 401, `api.ts` signs out, the Header and the guard follow. The console lists the steps |
| 41 | Where Zustand is used | One press per project. "Their code" shows the real line from their build or repository; hover a bar for the exact download number |
| 47 | The sample prompt | Click the blurred box on the Classwork 2 slide: a complete CRAFT prompt for one shop theme |
| 48 | The prompt, part by part | Press next five times; **Copy** copies the whole prompt with its five labels |
| 50 | The short version | Press next: each part lights up in its colour; **Copy** copies the paragraph |

---

## The live build, step by step

Part 0 (before Problem 1, about 10 minutes): the two small extras (slide 11). Follow `code/L32-extras/README.md` (the download button on the slide):

- Copy `components/Accordion.tsx`, `pages/FaqPage.tsx` and `data/faq.ts`; add `<Route path="faq" element={<FaqPage />} />` in `App.tsx`, an FAQ `NavLink` in the Header, and the CSS block.
- `Favourites`: `const { add } = useCart();` and an "Order all three" button (`favourites.forEach((dish) => add(dish))`). `CartPanel`: take `clear` from `useCart()` and add "Empty the order".
- **Test:** "Order all three" twice → three lines with 2 each. "Empty the order", F5 → still empty. `/faq` works.

**Checkpoint 0:** `git commit -am "L32: the extras"`.

Part 1 (before the break): the cart.

1. **Install:** `npm install zustand`.
2. **`src/cart/cartStore.ts`** (slide 15): type it with the room: imports, `CartState`, `create`, the four actions calling `cartReducer`. Copy the three selectors (`selectCount`, `selectTotal`, `selectQtyOf`) from `code/after-L32/src/cart/cartStore.ts`.
3. **Readers** (slide 16): replace `useCart()` in `DishCard` (selector for the quantity, two action selectors), `Header` (the count), `CartPanel` (`items`, `selectTotal`, `useShallow` for the actions) and `Favourites` (`add`). In `DishPage` the hook must run before the early `return`s: read the id with `useParams()` first and call `useCartStore(selectQtyOf(Number(id)))` at the top. Follow TypeScript's red lines.
4. **Remove the provider** (slide 18): delete `cartContext.ts` and `CartProvider.tsx`; remove `<CartProvider>` from `main.tsx`, which now has only `<StrictMode>` and `<BrowserRouter>`.
5. **persist** (slide 19): wrap the creator, give it `name: "bistro.cart"` and `partialize`. Delete nothing else: the cart panel and cards are unchanged.
6. **Test:** add two dishes, F5 (still there), "Empty the order". With "Highlight updates" on, add a dish: one card flashes.

**Checkpoint 1:** `git commit -am "L32: the cart in a store"`.

Part 2 (after the break): the session.

7. **`src/auth/authStore.ts`** (slide 33).
8. **Readers:** `Header` (`session`, `logout`), `LoginPage` (`login`), `RequireAuth` (`session`), `AccountPage` and `KitchenPage` (`token` from `useAuthStore((s) => s.session?.token)`).
9. **App lets go of the session:** delete the session state and `logout` from `App.tsx`, and every `session`, `onLogin`, `onLogout` and `onExpired` prop (SiteLayout, Header, LoginPage, RequireAuth, AccountPage, KitchenPage). TypeScript's red lines show each one. `App.tsx` now only lists routes.
10. **`src/lib/api.ts`** (slide 34): `import { useAuthStore } from "../auth/authStore";` and `if (expired) useAuthStore.getState().logout();`. In `AccountPage` and `KitchenPage` delete the "sign in again" notice and keep the generic error line.
11. **Test:** sign in, F5 (still signed in), wait two minutes, click "My account": you land on `/login`.

**Checkpoint 2:** your app equals `code/after-L32`. `git commit -am "L32: stores, no providers"`. This is where L33 starts.

---

## When something breaks

| You see | Cause | Fix |
|---|---|---|
| `The result of getSnapshot should be cached to avoid an infinite loop`, then `Maximum update depth exceeded` | A selector returns a new object or array every time | One selector per value, or `useShallow(...)` |
| Every card flashes in "Highlight updates" | `useCartStore()` with no selector, or the whole store destructured | `useCartStore((s) => s.add)`, `useCartStore(selectQtyOf(id))` |
| The header count never changes | `useCartStore.getState()` read in a component body | Use the hook with a selector |
| Add to cart does nothing, no error | The action changed the old array in place and returned it | Return a new array (the reducer does) |
| `React has detected a change in the order of Hooks` in `DishPage` | The selector hook was placed after an early `return` | Read the id from `useParams()` at the top, then call the hook |
| `Expected 0-1 arguments, but got 2` (and `'items' is of type 'unknown'`) on `useCartStore(selector, shallow)` | Zustand 4's second argument, an equality function. Zustand 5 removed it | Wrap the selector: `useCartStore(useShallow(selector))`, with `import { useShallow } from "zustand/react/shallow"` |
| The cart is empty after moving from L31 | The saved shape is now `{ state, version }`; the old array is ignored once | Expected. Add dishes again |
| Signed in, F5 sends you to /login | The token lives 2 minutes (an API trap) | Sign in again, right before you show it |
| `Property 'session' is missing in type '{}'` | A component still declares a `session` prop that App no longer passes | Read it with `useAuthStore((s) => s.session)` and delete the prop from its type |
| `Cannot find module '../cart/cartContext'` | A file still imports the deleted context | Replace `useCart()` with `useCartStore(…)` and follow the red lines |

---

## Questions students ask

- **"Zustand or Context?"** Context for a few values that rarely change and belong to a part of the tree (a theme, a language). A store for app data that is used far apart or changes often. Both are fine for the session; this course uses a store.
- **"Why no provider?"** The store is a module, not part of the tree. The hook subscribes to it directly (React's `useSyncExternalStore`).
- **"Do I have to write selectors?"** Always pass one, even a one-liner. A bare `useCartStore()` is a context with extra steps.
- **"Is the reducer needed? I can write `set` directly."** Yes, you can. We keep the reducer because it is pure, testable (L39) and already written; `set` is just the doorway.
- **"Where do the selectors live?"** Next to the store, named `selectX`, so a component imports them and never repeats the logic.
- **"Can one store read another?"** `useOtherStore.getState()` inside an action, sparingly. Prefer two independent stores.
- **"Does Zustand have devtools?"** The `devtools` middleware plugs into the Redux DevTools browser extension. Optional (Pro task).
- **"Is a token in localStorage safe?"** No: any script on the page can read it. We keep it there in this course; Security Day I (L41) shows the risk, and the Next.js module moves the session into an httpOnly cookie.
- **"Redux, then?"** Same ideas, more ceremony. Know the words; learn it when a project needs it.
