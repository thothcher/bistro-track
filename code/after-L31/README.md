# Le Bistro after L31 · The pass

Le Bistro at the end of **L31 · context and useReducer** (syllabus v2: L33): one cart for the whole site. Start L32 from here.

Lecture: [`../../L31-context/`](../../L31-context/guide.md).

## New in this lecture

- `cart/cartReducer.ts`: every rule of the cart in one pure function. Four named actions (`added`, `qtyChanged`, `removed`, `cleared`) and `MAX_QTY`, which `QuantityStepper` imports too
- `cart/cartContext.ts`: what the cart offers (`CartContextValue`), the context and `useCart()`, which throws when the provider is missing
- `cart/CartProvider.tsx`: `useReducer(cartReducer, [], loadCart)`, the cart saved under `bistro.cart` after every change, and `count`, `total` and `qtyOf` calculated on every render
- `main.tsx` wraps `App` in `<CartProvider>`
- No cart props anywhere: `DishCard`, `Header` and `CartPanel` call `useCart()`; `DishGrid`, `Favourites`, the pages, `SiteLayout` and `App` lost their cart props. `App.tsx`: 87 → 48 lines
- The session stays in `App` and is still passed as props (`SiteLayout`, `Header`, `LoginPage`, `RequireAuth`, `AccountPage`, `KitchenPage`). L32 moves it into a store

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # oxlint
```

The dish photos come from the Le Bistro API server, so the page needs internet, and so does the menu: `vite.config.ts` forwards `/api/...` to https://srmsapi.stepacademy.ge (the API accepts browser requests only from its own site and from localhost:4200, so the browser must not call it directly). Restart `npm run dev` after changing the config.

Test accounts are listed at the top of https://srmsapi.stepacademy.ge/swagger. Access tokens live 2 minutes.

## Deploy

Import the folder (or its git repo) in Vercel, or run `npx vercel`. `vercel.json` makes F5 work on every page and forwards `/api` to the real API.
