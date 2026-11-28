# L31 · The pass — lecturer guide

**Context and useReducer: one cart for the whole site.** Le Bistro track, lecture 5 of 5 (syllabus v2: L33).
**Deck:** [`index.html`](index.html), 46 slides. **Code:** starts from [`../code/after-L30`](../code/after-L30), ends at [`../code/after-L31`](../code/after-L31). The deck has a download button for the starting code on the cover and on Classwork 1.
**Students' sheets:** [`classwork.md`](classwork.md), [`homework.md`](homework.md). **Masterclass script:** [`masterclass.md`](masterclass.md).

> **Changed on 2026-11-28.** L31 now moves **only the cart**: a cart context in the first half, the reducer in the second. The session stays in `App` as props (one level deep, it is not drilling), and L32 gives it a store. The FAQ page (compound components), "Order all three" and "Empty the order" moved to the start of L32.

---

## In one minute

| | |
|---|---|
| **Students learn** | Prop drilling, `createContext` / provider / `useContext`, a custom hook around a context, React 19's `<Context value>`, who re-renders when a context changes, when context is (not) the right tool, `useReducer` with typed actions, pure reducers, a lazy first state, context + reducer as one small "store" |
| **Le Bistro gets** | `cartContext.ts` + `CartProvider` + `useCart()`, then `cartReducer` inside the provider. No cart props anywhere. App.tsx goes from 87 lines to 48 |
| **Students' project** | v0.5: a cart context with a reducer, no cart props |
| **The two problems** | 1. The cart is passed hand to hand: 33 props in 8 files. 2. The cart's rules are spread over four files, and a new button breaks them |
| **The two answers** | 1. Context. 2. useReducer, inside the same provider |
| **AI** | Classwork 2 is done with an AI: a CRAFT prompt (Context, Role, Action, Format, Target), then the students check the code. The Masterclass rebuilds Le Bistro after L31 with one prompt |

---

## Before class

- [ ] Your Le Bistro from L30 runs (or download it with the button on the cover: `code/after-L30` without `node_modules`, then `npm install`).
- [ ] Count the props yourself once: in `code/after-L30/src`, search for `cart={`, `onAdd={`, `onChangeQty={`. That's the problem you will show.
- [ ] `code/after-L31` open in a second VS Code window.
- [ ] Try the four demos on slides 11, 18, 25 and 29 once. They run in the deck, no internet needed.

---

## Learn it first (30 minutes)

### 1. Prop drilling

Data flows down through props. When a component deep in the tree needs a value that lives high up, every component on the way must accept it and pass it on, even if it never uses it. In Le Bistro after L30:

- `cart`, `onAdd` and `onChangeQty` go App → HomePage → Favourites → DishGrid → DishCard, App → MenuPage → DishGrid → DishCard, App → DishPage → DishGrid → DishCard, and `cart` also App → SiteLayout → Header → CartPanel. SiteLayout, HomePage, Favourites, MenuPage and DishGrid never read it. That's 33 props in 8 files.
- `session` goes App → SiteLayout → Header, and from App straight into LoginPage, RequireAuth and the two pages. One level: that is ordinary props, and today it stays that way.

Adding one more piece of cart data means touching every component on the way. That's the cost.

### 2. Context in three parts

```tsx
// 1. build the pass (once, at module level)
const CartContext = createContext<CartContextValue | null>(null);

// 2. put a value on it (a provider component near the top of the app)
<CartContext value={{ items, count, add, … }}>{children}</CartContext>

// 3. pick it up (in any component inside the provider, at any depth)
const cart = useContext(CartContext);
```

- The provider covers **everything rendered inside it**, however deep. Outside any provider, `useContext` returns the default value (`null` here).
- React 19 renders the context itself as the provider: `<CartContext value={…}>`. Code written before 2025 uses `<CartContext.Provider value={…}>`; both work in React 19.
- `children` is whatever is written between the provider's tags. In `main.tsx` that is the whole app.

### 3. Wrap it in a hook

```ts
export function useCart() {
  const cart = useContext(CartContext);
  if (cart === null) throw new Error("useCart() must be used inside <CartProvider>");
  return cart;
}
```

Components import `useCart()`, never the context. The check turns "forgot the provider" into a clear error instead of `Cannot read properties of null`, and TypeScript then knows the value is not null.

**File layout:** the type, the context and the hook in `cart/cartContext.ts`, the provider component in `cart/CartProvider.tsx`. If one `.tsx` file exports both a component and a context, Vite's fast refresh can't hot-swap it, and oxlint warns: `Fast refresh only works when a file only exports components. Move your React context(s) to a separate file.`

**Named actions, not the setter.** The value offers `add`, `changeQty`, `remove` and `clear`, never `setItems`. That is what makes the second half easy: we can change how the cart works inside the provider without touching a single reader.

### 4. Who re-renders

When a provider's value changes, **every component that reads that context** re-renders, wherever it is. Components that don't read it are not affected. Consequences:

- Split contexts by topic: a theme switch shouldn't re-render every dish card. That's why the demo (and Classwork 1 Plus) puts the theme in its own `ThemeContext`, not in one `AppContext`.
- Keep state local when only one component uses it (`isCartOpen` stays in the Header, the search text in MenuPage).
- Re-rendering is cheap for normal pages. It matters for values that change many times a second; for those, L32's store (Zustand) lets a component subscribe to just one slice.

### 5. When to use context

1. Do components far apart need it? No → props, or lift the state to the closest common parent (L28). The session today: one level, so props.
2. Does it change many times a second? Yes → keep it local, or a store with selectors (L32).
3. Is it data from a server? Yes → TanStack Query (L34). Our menu from the API will move there.
4. Otherwise: context. Typical: the cart, the theme, the language.

### 6. useReducer

```tsx
const [items, dispatch] = useReducer(cartReducer, [], loadCart);
dispatch({ type: "added", dish });
```

- A **reducer** is a function `(state, action) => newState`. It contains every rule of how the state may change.
- An **action** describes what happened: `{ type: "added", dish }`. Components only dispatch actions; they don't know the rules.
- When an action is dispatched, React calls the reducer with the current state and re-renders with what it returns. Returning the same state object means "nothing changed", and React skips the re-render.
- The third argument is a lazy initializer: `loadCart` runs once, on the first render. `useReducer(cartReducer, loadCart())` would read localStorage on every render.

**A reducer must be pure:** the same state and action always give the same result, nothing else happens. No `fetch`, no `localStorage`, no `Date.now()`, no `Math.random()`, and never change the old state (`push`, `splice`, assigning to `item.qty`). StrictMode calls reducers twice in development to catch impure ones. Saving to localStorage is an effect in the provider.

**Typed actions** make TypeScript a safety net: a union type `CartAction` rejects `{ type: "add" }`, and the `switch` on `action.type` knows which fields each case has. With `noFallthroughCasesInSwitch` (on in Vite's template), a case that forgets its `return` is a build error.

### 7. The kitchen metaphor (use it in class)

- The **pass** is the counter where finished plates wait: one central place everyone can reach. That's the context.
- The **ticket rail** holds the orders in the order they came. The chef reads them one by one and follows the house rules. Waiters never cook. That's `dispatch` (puts a ticket on the rail) and the reducer (the chef).

### 8. Context + reducer

The provider from the first half keeps its shape; only the inside changes. `useLocalStorage` becomes `useReducer` + a saving effect, and each named action writes a ticket:

```tsx
const value: CartContextValue = {
  items,
  count: items.reduce((sum, item) => sum + item.qty, 0), // derived, never stored
  add: (dish) => dispatch({ type: "added", dish }),      // a named action, now a ticket
  // …
};
```

Components still call `useCart().add(dish)`: before the break `add` appended a line, now the reducer applies every rule. This is the pattern that Redux and Zustand formalise; it's worth understanding by hand once.

### Check yourself

1. Who can call `useCart()`? → Any component inside `CartProvider`, at any depth.
2. What does `useContext` return outside any provider? → The default value given to `createContext` (`null` here).
3. When does a component that calls `useCart()` re-render? → Whenever the cart provider's value changes.
4. Why does the session stay a prop today? → It goes one level down. Context is for values that far-apart components need.
5. What's an action? → An object describing what happened, with a `type`.
6. Why may a reducer not call `localStorage.setItem`? → It must be pure; StrictMode even calls it twice. Effects go in `useEffect`.
7. What does returning the old state from a reducer mean? → Nothing changed: no re-render.

Further reading (react.dev): *Passing Data Deeply with Context*, *Extracting State Logic into a Reducer*, *Scaling Up with Reducer and Context*, *useReducer*, *useContext*.

---

## The 120 minutes

| Time | Block | Slides | What happens |
|---|---|---|---|
| 0:00 | Hello | 1–5 | Greeting (download the starting code from the cover), menu, route, what is a hook, the blind rolls up on the new App.tsx |
| 0:03 | Questions | 6–9 | Questions, two quizzes, two v0.4 demos, each ending with "count the cart props" |
| 0:11 | Problem 1 | 10–12 | Follow the props: cart, onAdd, session |
| 0:16 | Solution 1 | 13–21 | Hand to hand vs the pass, three parts, **cartContext.ts (live)**, **CartProvider with useLocalStorage (live)**, **remove the cart props (live)**, who re-renders, the right tool, mistakes, quiz |
| 0:40 | Classwork 1 | 22 | A cart context in their shop (the download button is on this slide too) |
| 0:55 | Break | 23 |  |
| 1:05 | Problem 2 | 24–26 | "Order the usual" breaks the cart; where the rules live |
| 1:10 | Solution 2 | 27–36 | The ticket rail, a reducer in four parts, **run the tickets**, **cartReducer (live)**, **the provider switches to useReducer (live)**, mistakes, the whole picture, quiz |
| 1:32 | Classwork 2 | 37–38 | The lab warm-up, then students prompt an AI for a cart reducer in their provider, then check it |
| 1:47 | Masterclass | 39–41 | One prompt rebuilds Le Bistro after L31: part by part, run and check, the short version |
| 1:55 | Wrap-up | 42–46 | Recap, flip cards, homework, the finished track, next time |

Running late? Skip slides 19 (say: "context is for a few app-wide values"), 21 and 36 (quizzes) and the lab (37). In the Masterclass, show the parts (slide 39) and the short version (slide 41), and skip the live run.

---

## Classwork 2 with AI and the Masterclass

From this track on, the second classwork is done with an AI, and the lecture ends with a Masterclass.

**Classwork 2 with AI** (slide 38, 15 minutes). The task is a cart reducer inside the provider they built in Classwork 1, but the students don't type the code: they write a prompt in five parts (**CRAFT**: Context, Role, Action, Format, Target), the AI writes the code, and they check it against "Done when".
- Any AI tool works: Claude, ChatGPT, Copilot Chat. Students who have none can pair up.
- Walk around and ask students to explain one line the AI wrote. Code they can't explain doesn't count.
- When the answer doesn't work, the next prompt is the exact error message.
- The template, a sample prompt (blurred on the slide until clicked) and the follow-up prompts for the AI's usual mistakes are in [`classwork.md`](classwork.md).

**Masterclass** (slides 39–41, 8 minutes). One prompt rebuilds Le Bistro as it is after today:
1. **The prompt, part by part.** Each press opens one part. For each, one sentence: what would the AI do without it?
2. **Run it, then check it.** Show the answer, then go through the checks on the slide: each one is something from today.
3. **The short version.** The same five parts as one paragraph; press next and each part lights up in its colour.

**Before class:** run the Masterclass prompt once in the AI tool you'll use and keep the answer open: answers take a minute or two and vary a little. The full script, with the exact prompt texts, is [`masterclass.md`](masterclass.md).

---

## The demos

| Slide | Demo | How |
|---|---|---|
| 11 | Follow the props | Press next three times (cart, onAdd, session) or click the buttons. Green = reads it, brass = only passes it on, wine wires = the road. The session's road is one step: that's why it stays a prop |
| 18 | Who re-renders | "Two contexts": Dark theme → Header and ThemeToggle flash; Add a dish → Header and the three DishCards. Switch to "One big context" (it resets) and repeat: every reader flashes every time. Footer never |
| 25 | Order the usual | Add Coq au Vin with its card, then press "Order the usual": Coq au Vin appears twice, Bouillabaisse (off the menu) gets in. Press it again: more lines |
| 29 | Run the tickets | Each button puts a ticket on the rail; the reducer handles them one by one and the state on the right changes. Coq au Vin twice → qty 2. Bouillabaisse → refused. "Order the usual" → three tickets. +1 until 10 → it stops. −1 to 0 → the line disappears |
| 38 | The sample prompt | Click the blurred box on the Classwork 2 slide: a complete CRAFT prompt for one shop theme |
| 39 | The prompt, part by part | Press next five times; **Copy** copies the whole prompt with its five labels |
| 41 | The short version | Press next: each part lights up in its colour; **Copy** copies the paragraph |

In the demos, Bouillabaisse plays "off the menu today". In the real API it is available; the reducer's rule matters whenever the kitchen switches a dish off (`isAvailable: false`).

---

## The live build, step by step

Part 1 (before the break): the cart moves onto the pass.

1. **`src/cart/cartContext.ts`** (slide 15): the type `CartContextValue`, `createContext`, `useCart()`. Type it: it's short and it's the pattern.
2. **`src/cart/CartProvider.tsx`** (slide 16): cut the cart line out of `App.tsx` (`useLocalStorage<CartItem[]>("bistro.cart", [])`), paste it into the provider, build the value with `count`, `total`, `qtyOf`, and App's three functions as `add`, `changeQty`, `remove` (plus `clear`), render `<CartContext value={value}>{children}</CartContext>`.
3. **`main.tsx`**: `<BrowserRouter><CartProvider><App /></CartProvider></BrowserRouter>`.
4. **The readers** (slide 17): `DishCard` (props: only `dish`; `const { qtyOf, add, changeQty } = useCart()`), `Header` (`const { count } = useCart()`), `CartPanel` (only `onClose`), `DishPage` (it calls `useCart()` for its own button, **above** the early returns).
5. **Delete the cart props** from `DishGrid`, `Favourites`, `HomePage`, `MenuPage`, `DishPage`, `SiteLayout` and `App`. Delete `addToCart`, `changeQty`, `removeFromCart` and the cart state from App. The session stays. Follow TypeScript's red lines until `npm run build` is green. App ends at 48 lines.

**Checkpoint 1:** add a dish on the home page, open the menu: the same count. F5: still there (the same `bistro.cart` key). `git commit -am "L31: cart context"`.

Part 2 (after the break): the rules move into a reducer.

6. **`src/cart/cartReducer.ts`** (slides 30–31): type it with the room, case by case. In `QuantityStepper.tsx`, replace `const MAX_QTY = 10;` with `import { MAX_QTY } from "../cart/cartReducer";`.
7. **`CartProvider.tsx`** (slides 32–33): `loadCart`, `useReducer(cartReducer, [], loadCart)` instead of `useLocalStorage`, a `useEffect` that saves `items` under `bistro.cart`, and each action becomes `dispatch({ type: … })`. Nothing else in the app changes.
8. **Test:** add Coq au Vin with its card, then + until 10: it stops. Remove a line with ✕. F5: the cart is still there.

**Checkpoint 2:** your app equals `code/after-L31`. `git commit -am "L31: cart reducer"`.

---

## When something breaks

| You see | Cause | Fix |
|---|---|---|
| `useCart() must be used inside <CartProvider>` | The provider is missing, or wraps less than it should (e.g. inside App instead of around it) | Wrap `<App />` in main.tsx |
| `Cannot read properties of null (reading 'count')` | `useContext(CartContext)` used directly, outside a provider | Use the `useCart()` hook; add the provider |
| Fast refresh warning from oxlint, or the page fully reloads on every save | A `.tsx` file exports both a component and a context or hook | Context + hook in `.ts`, provider in `.tsx` |
| `Rendered more hooks than during the previous render` on the dish page | `useCart()` placed after `if (loading) return …` | Call every hook at the top, before any early `return` |
| `Property 'cart' does not exist on type 'IntrinsicAttributes & …'` | A parent still passes a prop that the child no longer declares | Delete the prop where the red line is |
| `Cannot find module './CartContext'` on Vercel, or a casing error from `tsc` | The file is `cartContext.ts` but the import says `./CartContext`. Windows file names ignore case, Linux (Vercel) doesn't | Import `./cartContext`, exactly as the file is named |
| The cart doesn't update after a click | The reducer changed the old array (`push`) and returned it | Return a new array: `[...cart, item]`, `map`, `filter` |
| Removing one dish empties the cart | A `case` without `return` falls through into `"cleared"` | `return` in every case (TypeScript: `Fallthrough case in switch`) |
| `Type '"add"' is not assignable to type '"added" \| …'` | A typo in an action type | Use the names from `CartAction` |
| `Function lacks ending return statement…` | A new action type without a case | Add the case to the reducer |
| The cart is empty after F5 | A different localStorage key, or the saving effect is missing | `"bistro.cart"` in `loadCart` and in the effect |
| Things happen twice in development | StrictMode calls reducers and initializers twice | Expected; it only shows that something isn't pure |

---

## Questions students ask

- **"Should everything go in context then?"** No. Context is for a few app-wide values. Local state stays local, server data goes to TanStack Query (L34).
- **"Why not the session too?"** It goes one level down, from App to the components that use it: that's normal props. L32 moves it into a store, together with the cart.
- **"Context vs Redux / Zustand?"** Context only *passes* a value; it isn't a state manager. Context + useReducer is a small store. Zustand (L32) does the same with less code, no provider, and lets components subscribe to one slice. Redux Toolkit is the bigger, older relative; you'll meet it in job ads.
- **"Why `.ts` for the context and `.tsx` for the provider?"** JSX only in `.tsx`, and fast refresh needs component files to export only components.
- **"Why not put `setItems` on the pass?"** Then every component can change the cart any way it likes, and the rules spread again. Named actions keep the rules in one place.
- **"Is `dispatch` stable?"** Yes, React keeps the same `dispatch` function for the life of the component, so it's safe in dependency arrays.
- **"Why does the stepper import MAX_QTY?"** So the button and the rule can't disagree: one rule, one place.
