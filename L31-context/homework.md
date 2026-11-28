# L31 · Homework: your shop, version 0.5

**Due:** before L32. **Submit:** the GitHub link and the Vercel link.

## Base (required)

1. **Cart context:** `src/cart/cartContext.ts` (type, context, `useCart()`) and `src/cart/CartProvider.tsx`, wrapped around the app in `main.tsx`. No component receives the cart, `onAdd`, `onChangeQty` or `onRemove` as a prop.
2. **Cart reducer:** `src/cart/cartReducer.ts` with `added`, `qtyChanged`, `removed`, `cleared`, used in the provider with `useReducer`. It holds every rule: no duplicate lines, never more than the product's `stock`, nothing when sold out, the line disappears at 0.
3. **Saved:** `loadCart` reads the cart once, an effect saves it after every change. F5 keeps the cart.
4. **"Empty the cart"** in the cart panel (it calls `clear()`), and the count in the Header, both from `useCart()`.

## Plus

A theme that remembers: a `ThemeContext` (light or dark) with a toggle in the header. It survives F5 and, on the first visit, starts from the system setting (`prefers-color-scheme`).

## Pro

A wishlist: a second reducer (`added`, `removed`) in its own provider with `useWishlist()`, a heart button on every card, a `/wishlist` page, saved in localStorage.

## Before you submit

- [ ] Search the project for `cart=`: nothing
- [ ] Add the same product twice: one line, qty 2
- [ ] Press + until the stock: it stops
- [ ] The reducer has no `push`, `splice`, `localStorage` or `fetch`
- [ ] No oxlint warnings (context and hook in `.ts`, provider in `.tsx`)
- [ ] `npm run build` passes, the Vercel link works

## Grading (10 points)

| Points | Criterion |
|---|---|
| 3 | Cart context: `useCart()` everywhere, no cart props |
| 3 | Cart reducer: every rule, pure, typed actions |
| 2 | Saved after F5 (lazy `loadCart` + an effect), "Empty the cart" works |
| 1 | Clean files: contexts and hooks in `.ts`, providers in `.tsx`, no warnings |
| 1 | Deployed and working |
| +1 | Plus |
| +1 | Pro |

**Heads-up:** in L32 the cart moves into a Zustand store, without a provider, and the session gets a store too. Keep your reducer: the rules don't change, only where they live.
