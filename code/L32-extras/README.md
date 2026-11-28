# L32 · Before we start: two small extras

L31 put the cart on the pass (a context with a reducer). Before L32 moves it into a store, Le Bistro gets two small things that the later lectures build on (L36 puts "Empty the order" behind a dialog, L37 tests it, L38 loads the FAQ page lazily). About 10 minutes, on top of `code/after-L31`.

## 1. Two cart buttons (the reducer pays off)

`src/components/Favourites.tsx`: three tickets in a row. The reducer adds 1 to a dish that is already in the order, so pressing it twice gives three lines with 2 each, never six lines.

```tsx
import { useCart } from "../cart/cartContext";
// …
const { add } = useCart();
// …
{data && (
  <>
    <DishGrid dishes={favourites} />
    {/* Three tickets in a row. The reducer adds 1 to a dish that is already in the order */}
    <div className="section__actions">
      <button
        type="button"
        className="btn"
        onClick={() => favourites.forEach((dish) => add(dish))}
      >
        Order all three
      </button>
    </div>
  </>
)}
```

`src/components/CartPanel.tsx`: `clear` was on the pass since L31; now a button uses it.

```tsx
const { items, total, changeQty, remove, clear } = useCart();
// … after the total:
<button type="button" className="cart-panel__clear" onClick={clear}>
  Empty the order
</button>
```

## 2. An FAQ page from a compound component

Copy the three files of this folder into your project:

- `src/components/Accordion.tsx`: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionPanel`. The parent holds which item is open and shares it through a small **private** context (the same tool as L31); each item adds a second small context with its own `value`.
- `src/pages/FaqPage.tsx`: the page, built from those parts.
- `src/data/faq.ts`: the questions and answers.

Then three small edits:

```tsx
// src/App.tsx
import { FaqPage } from "./pages/FaqPage";
// … next to the menu routes:
<Route path="faq" element={<FaqPage />} />

// src/components/Header.tsx, after the Menu link
<NavLink to="/faq" className={navClass}>
  FAQ
</NavLink>
```

```css
/* src/index.css, inside @layer components */
.section__actions {
  @apply mt-8 flex justify-center;
}

/* CartPanel: empty the order */
.cart-panel__clear {
  @apply mt-3 text-sm text-ink-soft underline;
}

/* Accordion (FAQ page) */
.narrow {
  @apply mx-auto w-full max-w-3xl;
}
.accordion {
  @apply flex flex-col gap-4;
}
.accordion__item {
  @apply rounded-md border border-line bg-paper-raised;
}
.accordion__trigger {
  @apply flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-2xl;
}
.accordion__icon {
  @apply size-5 shrink-0 text-brass transition;
}
.accordion__panel {
  @apply border-t border-dotted border-line px-6 py-5 text-ink-soft;
}
```

## Check

- "Order all three" twice on the home page: three lines, each with 2
- "Empty the order" in the cart panel: the order is empty, and stays empty after F5
- `/faq`: one question open; clicking another closes the first
- `npm run build` passes
