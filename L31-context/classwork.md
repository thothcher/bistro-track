# L31 · Classwork

Two classworks, 15 minutes each, on **your own shop**. The second one is done with an AI. No new packages today: `createContext`, `useContext` and `useReducer` come with React.

The lecturer can hand out Le Bistro's starting code from the deck: the **Download** button on the cover and on the Classwork 1 slide gives `code/after-L30` as a zip, without `node_modules` (`npm install`, then `npm run dev`).

---

## Classwork 1 · Your cart, everywhere (slide 22)

Your cart lines are `{ product, qty }` (DummyJSON products). If your shop keeps the cart somewhere else, move that line instead.

### Base (everyone)

1. `src/cart/cartContext.ts`: what is on the pass, the pass, and a hook to pick it up.
   ```ts
   import { createContext, useContext } from "react";
   import type { CartItem, Product } from "../types";

   export type CartContextValue = {
     items: CartItem[];
     count: number;
     add: (product: Product) => void;
     changeQty: (productId: number, delta: number) => void;
     remove: (productId: number) => void;
   };

   export const CartContext = createContext<CartContextValue | null>(null);

   export function useCart() {
     const cart = useContext(CartContext);
     if (cart === null) throw new Error("useCart() must be used inside <CartProvider>");
     return cart;
   }
   ```
2. `src/cart/CartProvider.tsx`: move your cart line out of App into here (keep the same key), and your cart functions with it.
   ```tsx
   import type { ReactNode } from "react";
   import { useLocalStorage } from "../hooks/useLocalStorage";
   import type { CartItem } from "../types";
   import { CartContext, type CartContextValue } from "./cartContext";

   export function CartProvider({ children }: { children: ReactNode }) {
     const [items, setItems] = useLocalStorage<CartItem[]>("shop.cart", []);

     const value: CartContextValue = {
       items,
       count: items.reduce((sum, item) => sum + item.qty, 0),
       add: (product) => setItems((current) => [...current, { product, qty: 1 }]),
       changeQty: (productId, delta) =>
         setItems((current) =>
           current
             .map((item) =>
               item.product.id === productId ? { ...item, qty: item.qty + delta } : item,
             )
             .filter((item) => item.qty > 0),
         ),
       remove: (productId) =>
         setItems((current) => current.filter((item) => item.product.id !== productId)),
     };

     return <CartContext value={value}>{children}</CartContext>;
   }
   ```
   No `useLocalStorage` hook in your shop? Use `useState<CartItem[]>([])` for now: the cart then forgets on F5, and Classwork 2 fixes that.
3. In `main.tsx`, inside `<BrowserRouter>`: `<CartProvider><App /></CartProvider>`.
4. The product card, the header and the cart panel call `useCart()`. Delete every `cart`, `onAdd`, `onChangeQty` and `onRemove` prop and follow TypeScript's red lines.

### Plus

A theme: `ThemeContext` with `"light" | "dark"`, a `ThemeProvider` and a toggle button in the Header. The provider adds the `dark` class to `<html>`:

```tsx
useEffect(() => {
  document.documentElement.classList.toggle("dark", theme === "dark");
}, [theme]);
```

Tailwind v4 needs one line in `index.css` so that `dark:` follows the class instead of the system setting:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

Then style with `dark:bg-neutral-900 dark:text-neutral-100`.

### Pro

The theme survives F5 (`useLocalStorage`) and, on the first visit, starts from the system setting: `window.matchMedia("(prefers-color-scheme: dark)").matches`.

### Done when

- [ ] Searching the project for `cart=` finds nothing
- [ ] Add a product on one page, open another: the header shows the same count
- [ ] F5: the cart is still there (with `useLocalStorage`)
- [ ] `npm run build` passes

### Common problems (for the lecturer)

| Problem | Fix |
|---|---|
| `useCart() must be used inside <CartProvider>` | The provider is missing in main.tsx, or placed inside App instead of around it |
| oxlint: `Fast refresh only works when a file only exports components…` | The context or hook is exported from the provider's `.tsx` file: move them to `cartContext.ts` |
| `Rendered more hooks than during the previous render` | `useCart()` called after an early `return` (a loading or "not found" check): move it to the top |
| The cart is empty after the change | A different localStorage key than before |
| `Property 'cart' does not exist on type…` | A parent still passes the old prop: delete it |
| The theme toggles but nothing changes colour | The `@custom-variant dark` line is missing |

---

## Classwork 2 · Prompt it: one cart, one reducer (with AI, slide 38)

The second classwork is done **with an AI**. You write the prompt, the AI writes the code, and you check it. Any AI tool works: Claude, ChatGPT, Copilot Chat.

### The task

- **Base:** A `cartReducer` (`added`, `qtyChanged`, `removed`, `cleared`: no duplicates, never more than `stock`, gone at 0), used in your `CartProvider` with `useReducer`.
- **Plus:** `loadCart` + an effect that saves: the cart survives F5, and nothing is saved inside the reducer.
- **Pro:** Check every rule without a screen: call `cartReducer` in the console or a test file.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| C | **Context** | Your shop and stack. Paste `CartProvider.tsx` and `types.ts`. |
| R | **Role** | "A React teacher who writes pure, simple reducers." |
| A | **Action** | The Base task with your rules, then Plus in a follow-up prompt. |
| F | **Format** | "Context and hook in a .ts file, the provider in .tsx. Only changed files." |
| T | **Target** | "Mark every rule in the reducer with a one-line comment." |

### A sample prompt (Furniture house)

```text
CONTEXT
My shop "Hearth" sells furniture. Vite + React 19 +
TypeScript + Tailwind 4. My cart is useState in
CartProvider.tsx (pasted, with types.ts).
ROLE
A React teacher who writes pure, simple reducers.
ACTION
Move the rules into cartReducer in
src/cart/cartReducer.ts and use it in the provider
with useReducer: added, qtyChanged, removed, cleared.
No duplicate lines, never more than product.stock,
gone at 0.
FORMAT
Only the files that change, complete, with their paths.
TARGET
Mark every rule in the reducer with a one-line comment.
```

### The rules

1. Read every line before it goes into your project. You must be able to explain it.
2. Run it. If something fails, the next prompt is the exact error message.
3. One step at a time: Base first, then Plus and Pro as follow-up prompts.
4. Log it in `AI.md`: your prompt, what you kept, what you changed and why.

### Done when

- [ ] The same product twice: one line, qty 2
- [ ] Never more than in stock
- [ ] No `push`, `splice` or `localStorage` in the reducer
- [ ] The components still call `useCart()` exactly as before
- [ ] AI.md: your prompt and one thing you changed

### What the AI tends to get wrong here (for the lecturer)

| The AI writes | The follow-up prompt |
|---|---|
| `localStorage.setItem` inside the reducer | "Keep the reducer pure; save in an effect in the provider." |
| `state.push(…)` or `item.qty++` | "Return new arrays and objects; never change the old state." |
| `dispatch` on the context value, and components that call it | "Keep the named actions (add, changeQty…) on the value; only the provider calls dispatch." |
| The context and the provider in one .tsx file | "Context and hook in cartContext.ts, the provider in CartProvider.tsx." |

### What a good answer looks like

The hand-written solution, to check what the AI produced.

#### Base (everyone)

`src/cart/cartReducer.ts`: every rule of your cart in one pure function. Your cart lines are `{ product, qty }` and DummyJSON tells you each product's `stock`.

```ts
import type { CartItem, Product } from "../types";

export type CartAction =
  | { type: "added"; product: Product }
  | { type: "qtyChanged"; productId: number; delta: number }
  | { type: "removed"; productId: number }
  | { type: "cleared" };

export function cartReducer(cart: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "added": {
      if (action.product.stock === 0) return cart; // sold out: nothing changes
      const inCart = cart.some((item) => item.product.id === action.product.id);
      if (!inCart) return [...cart, { product: action.product, qty: 1 }];
      return cart.map((item) =>
        item.product.id === action.product.id
          ? { ...item, qty: Math.min(item.product.stock, item.qty + 1) }
          : item,
      );
    }
    case "qtyChanged":
      return cart
        .map((item) =>
          item.product.id === action.productId
            ? { ...item, qty: Math.min(item.product.stock, item.qty + action.delta) }
            : item,
        )
        .filter((item) => item.qty > 0);
    case "removed":
      return cart.filter((item) => item.product.id !== action.productId);
    case "cleared":
      return [];
  }
}
```

In the provider, `useReducer` replaces the cart state, and each named action writes a ticket:

```tsx
const [items, dispatch] = useReducer(cartReducer, []);

const value: CartContextValue = {
  items,
  count: items.reduce((sum, item) => sum + item.qty, 0),
  add: (product) => dispatch({ type: "added", product }),
  changeQty: (productId, delta) => dispatch({ type: "qtyChanged", productId, delta }),
  remove: (productId) => dispatch({ type: "removed", productId }),
};
```

#### Plus

Like Le Bistro (`code/after-L31/src/cart/CartProvider.tsx`): `loadCart()` reads the saved cart once (`useReducer(cartReducer, [], loadCart)`), and `useEffect(() => localStorage.setItem("shop.cart", JSON.stringify(items)), [items])` saves it after every change.

#### Pro

The reducer is a plain function, so it can be checked without a screen:

```ts
const one = cartReducer([], { type: "added", product: chair });   // one line, qty 1
const two = cartReducer(one, { type: "added", product: chair });  // the same line, qty 2
cartReducer(two, { type: "qtyChanged", productId: chair.id, delta: -2 }); // []
```

#### Common problems (for the lecturer)

| Problem | Fix |
|---|---|
| Clicking "Add" does nothing on screen | The reducer pushed into the old array and returned it: return a new array |
| Removing one product empties the cart | A `case` without `return` falls into `"cleared"` |
| `Type '"add"' is not assignable to type…` | A typo in the action type |
| The cart is saved twice / weird doubles in development | localStorage inside the reducer: StrictMode runs reducers twice. Save in an effect |
| `useCart() must be used inside <CartProvider>` | The provider doesn't wrap the component (check main.tsx) |
