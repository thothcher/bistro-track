# ლექცია 34 — Zustand და State-ის არქიტექტურა

**სრული თეორია ქართულად.** Le Bistro-ს მაგალითებზე, წინა ლექციების გაგრძელებად (სილაბუსი v2: L34; Le Bistro track: L32 „The pantry").

---

## 0. ერთ წუთში

| | |
|---|---|
| **რას ვსწავლობთ** | რა არის store, `create`, selector-ები, რატომ იწვევს selector-ის გარეშე კითხვა ყველა კომპონენტის re-render-ს, `useShallow`, `persist` და `partialize`, `getState()`/`subscribe()` React-ის გარეთ, state-ის ხუთი „სახლი", client state vs server state, Redux Toolkit მოკლედ |
| **პრობლემა 1** | კალათაში ერთი კერძის დამატება ხელახლა არენდერებს **ყველა** ბარათს (რეალურ მენიუზე 25-ს), და Context-ს Provider სჭირდება. React-ის გარეთ (`api.ts`) Context-ს ვერ წაიკითხავ |
| **პასუხი 1** | Store + selector-ები: თითოეული კომპონენტი იწერს მხოლოდ იმ ნაწილს, რომელიც სჭირდება |
| **პრობლემა 2** | სერვერის მონაცემი, რომელიც client store-ში დავაკოპირეთ, ძველდება |
| **პასუხი 2** | State-ის რუკა: ჯერ ვკითხულობთ, ვისია ეს state |

---

## 1. გავიხსენოთ: საიდან მოვედით

Zustand ახალი ინსტრუმენტი არ არის ცარიელ ადგილას. ის იმ პრობლემების ჯაჭვის შემდეგი რგოლია, რომელიც წინა ლექციებში ნაბიჯ-ნაბიჯ გავიარეთ.

### L30 — `useState`, lifting state up

კალათა ცხოვრობდა `App`-ში, `useState`-ით. რადგან კალათა `Header`-საც სჭირდებოდა (რაოდენობა), `DishCard`-საც (ღილაკი „დამატება") და `CartPanel`-საც (სია), state **ავწიეთ** (lifting state up) ყველაზე ახლო საერთო მშობელში და ქვემოთ props-ით ჩავუშვით.

```tsx
// L30: App ფლობს კალათას და ყველას props-ით აწვდის
const [cart, setCart] = useState<CartItem[]>([]);
<Header count={count} />
<DishGrid dishes={dishes} cart={cart} onAdd={add} />
<CartPanel items={cart} onChangeQty={changeQty} />
```

ასევე ვისწავლეთ **derived state**: `count` და `total` state-ში არ ინახება, ისინი `cart`-იდან გამოითვლება. ეს წესი Zustand-შიც რჩება (selector-ები ზუსტად ამას აკეთებენ).

### L31 — `useEffect`, custom hook-ები, F5

F5 კალათას შლიდა. ამოხსნა იყო `useEffect` (ან `useLocalStorage` hook), რომელიც ყოველი ცვლილების შემდეგ localStorage-ში წერს და გაშვებისას კითხულობს. **დაიმახსოვრეთ:** ეს ~20 ხაზი კოდი Zustand-ში ერთი `persist`-ით ჩანაცვლდება.

### L32 — Routing და Login

გამოჩნდა მეორე გლობალური მონაცემი: **session** (ტოკენი, მომხმარებელი). ის `App`-ში ცხოვრობდა და props-ით გადიოდა `SiteLayout → Header`, `LoginPage`, `RequireAuth`, `AccountPage`, `KitchenPage`-ში (`session`, `onLogin`, `onLogout`, `onExpired`).

### L33 — Prop drilling, Context, `useReducer`

ეს props-ის ჯაჭვი გახდა **prop drilling**: შუალედური კომპონენტები (`DishGrid`, `SiteLayout`) იღებენ props-ს, რომლებიც თვითონ არ სჭირდებათ, მხოლოდ ქვემოთ რომ გადასცენ.

ორი ამოხსნა:

1. **`useReducer`** — კალათის ყველა წესი ერთ სუფთა ფუნქციაში (`cartReducer`): იგივე კალათა + იგივე action = იგივე ახალი კალათა. არც fetch, არც localStorage, არც `Date.now()`.

```ts
export function cartReducer(cart: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case "added":      /* ... MAX_QTY = 10, isAvailable-ის შემოწმება ... */
    case "qtyChanged": /* ... */
    case "removed":    return cart.filter((i) => i.dish.id !== action.dishId);
    case "cleared":    return [];
  }
}
```

2. **Context** — `CartProvider` ფლობს state-ს, ხოლო ნებისმიერი კომპონენტი მის ქვემოთ იძახებს `useCart()`-ს, props-ის გარეშე.

```tsx
// L33: main.tsx
<StrictMode>
  <BrowserRouter>
    <CartProvider>   {/* ← Provider: ხის ნაწილი */}
      <App />
    </CartProvider>
  </BrowserRouter>
</StrictMode>

// DishCard.tsx
const { qtyOf, add } = useCart();
```

L33-ის ბოლოს ვახსენეთ **Context-ის performance-ის ნიუანსი**. ამ ლექციაში სწორედ ის გადაიქცევა რეალურ პრობლემად.

---

## 2. პრობლემა 1: Context-ის ფასი

### 2.1 რას აკეთებს Context სინამდვილეში

Context არ არის state management ბიბლიოთეკა. ის **მონაცემის გადაცემის მექანიზმია** (dependency injection): ფასეულობა ზემოდან ჩადის ხეში props-ის გარეშე. წესი მარტივი და მკაცრია:

> როცა Provider-ის `value` იცვლება, **ყველა** კომპონენტი, რომელიც ამ Context-ს `useContext`-ით კითხულობს, ხელახლა რენდერდება.

React-ს არ შეუძლია ჰკითხოს კომპონენტს: „შენ value-ს რომელი ნაწილი გჭირდება?" Context ან ერთიანად იცვლება, ან საერთოდ არა.

### 2.2 რა ხდება Le Bistro-ში

`DishCard` იძახებს `useCart()`-ს, რომ გაიგოს „ჩემგან რამდენია კალათაში?" (`qtyOf(dish.id)`). ახლა მომხმარებელი ერთ ესპრესოს ამატებს:

1. `cartReducer` აბრუნებს ახალ მასივს → Provider-ის `value` ახალი ობიექტია.
2. React აღვიძებს **ყველა** მკითხველს: `Header`, `CartPanel`, `Favourites` და **ყველა** `DishCard`.
3. 24 ბარათს არაფერი შეცვლია (მათი რაოდენობა ისევ 0-ია), მაგრამ ყველა რენდერდება.

**გაზომილი:** L31-ის აპლიკაციაში ერთი კლიკი = 25 `DishCard`-ის რენდერი. L32-ის აპლიკაციაში = 1.

> **შეამოწმეთ თავად:** React DevTools → Components → ⚙ → *Highlight updates when components render*. დაამატეთ ერთი კერძი: L31-ში ყველა ბარათი ციმციმებს.

12 ბარათზე ამას ვერ შეამჩნევ. მაგრამ გრძელ სიაზე, ან ფასეულობაზე, რომელიც წამში ბევრჯერ იცვლება (ტაიმერი, ტექსტური ველი, drag), ეს უკვე ჩანს.

### 2.3 Context-ის კიდევ ორი შეზღუდვა

| შეზღუდვა | რას ნიშნავს |
|---|---|
| **Provider აუცილებელია** | ყოველი ახალი გლობალური მონაცემი = ახალი wrapper `main.tsx`-ში. ხუთი Context = ხუთი ჩადგმული Provider („Provider hell"). დაგავიწყდა Provider? → `useCart() must be used inside <CartProvider>` |
| **მხოლოდ React-ის ხის შიგნით** | `api.ts` ჩვეულებრივი მოდულია, არა კომპონენტი. ის ვერ გამოიძახებს `useContext`-ს. ამიტომ, როცა API ამბობს „ტოკენს ვადა გაუვიდა" (401), `api.ts` თავად ვერ გამოაგდებს მომხმარებელს. L32-ში ამისთვის `onExpired` callback-ები გვჭირდებოდა |

### 2.4 რა გვჭირდება?

- state, რომელიც ცხოვრობს **React-ის გარეთ** (Provider-ის გარეშე);
- კომპონენტი გამოიწერს **მხოლოდ იმ ნაწილს**, რომელიც სჭირდება, და რენდერდება მხოლოდ მაშინ, როცა **ის ნაწილი** შეიცვალა;
- წაკითხვა და შეცვლა **ნებისმიერი ადგილიდან**, `api.ts`-ის ჩათვლით;
- ჩვენი `cartReducer`-ის შენარჩუნება (წესები არ იცვლება, იცვლება მხოლოდ ის, სად ცხოვრობს state).

ეს ზუსტად არის Zustand.

---

## 3. Zustand: თეორია

### 3.1 რა არის Zustand

**Zustand** (გერმანულად „მდგომარეობა") არის პატარა (~1 KB) state management ბიბლიოთეკა React-ისთვის, pmndrs-ის გუნდისგან. მისი იდეა:

> **Store** — ეს არის ჩვეულებრივი JavaScript ობიექტი, რომელიც ცხოვრობს **მოდულში**, React-ის გარეთ. მასში ერთად ინახება მონაცემი და ის ფუნქციები (actions), რომლებიც მას ცვლიან. თავზე ადევს hook, რომლითაც კომპონენტი ამ ობიექტს **გამოიწერს**.

მეტაფორა (Le Bistro):

> „The pass" (L33, Context) — ეს არის სამზარეულოს დახლი, სადაც თეფში ხელიდან ხელში გადადის: ყველა, ვინც ჯაჭვშია, ხედავს ყველაფერს.
> „The pantry" (Zustand) — ეს არის საკუჭნაო: ნებისმიერი მზარეული შედის და იღებს **ზუსტად ერთ** ნივთს, რომელიც სჭირდება.

### 3.2 როგორ მუშაობს შიგნით (publish/subscribe)

Zustand აგებულია მარტივ **pub/sub** მოდელზე:

1. store ინახავს state-ს და **გამომწერების სიას** (listeners);
2. `set(...)` ქმნის ახალ state-ს და აცნობებს ყველა გამომწერს;
3. ყოველი კომპონენტი, რომელიც `useCartStore(selector)`-ს იძახებს, არის გამომწერი. Zustand მის selector-ს ხელახლა უშვებს და შედეგს წინა შედეგს ადარებს `Object.is`-ით;
4. თუ შედეგი **არ შეცვლილა**, კომპონენტი **არ რენდერდება**.

React-თან კავშირს Zustand აკეთებს React-ის ოფიციალური hook-ით `useSyncExternalStore`, რომელიც სწორედ „React-ის გარეთ მცხოვრები store-ების" გამოსაწერად არსებობს. ამიტომ Provider საჭირო არ არის: კომპონენტი პირდაპირ მოდულს უერთდება, არა ხეს.

```
Context:                         Zustand:
<CartProvider>                   cartStore.ts (მოდული)
   ├─ Header      ← ყველა            ▲      ▲       ▲
   ├─ DishCard×25 ← იღვიძებს         │      │       │
   └─ CartPanel   ←               Header  DishCard  CartPanel
                                  (count) (qty of ერთი) (items)
                                  თითოეული მხოლოდ თავის კითხვას სვამს
```

### 3.3 პირველი store: `create`

```bash
npm install zustand
```

```ts
// src/cart/cartStore.ts
import { create } from "zustand";
import type { CartItem, Dish } from "../types";
import { cartReducer } from "./cartReducer";

type CartState = {
  items: CartItem[];
  add: (dish: Dish) => void;
  changeQty: (dishId: number, delta: number) => void;
  remove: (dishId: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()((set) => ({
  items: [],
  add: (dish) =>
    set((s) => ({ items: cartReducer(s.items, { type: "added", dish }) })),
  changeQty: (dishId, delta) =>
    set((s) => ({ items: cartReducer(s.items, { type: "qtyChanged", dishId, delta }) })),
  remove: (dishId) =>
    set((s) => ({ items: cartReducer(s.items, { type: "removed", dishId }) })),
  clear: () => set({ items: [] }),
}));
```

რა ხდება აქ:

| ნაწილი | მნიშვნელობა |
|---|---|
| `create(...)` | ქმნის store-ს და **აბრუნებს hook-ს** (`useCartStore`) |
| `(set) => ({ ... })` | „creator" ფუნქცია: აბრუნებს საწყის state-ს და actions-ს ერთ ობიექტში |
| `set({ items: [] })` | ახალი ფასეულობა **shallow merge**-ით ერწყმის state-ს (სხვა ველები, მაგ. `add`, ხელუხლებელი რჩება) |
| `set((s) => ({ ... }))` | ფუნქციური ფორმა: `s` არის მიმდინარე state. გამოიყენეთ, როცა ახალი state ძველზეა დამოკიდებული (ისევე, როგორც `setCount(c => c + 1)` L30-ში) |
| `create<CartState>()(...)` | **ორი** ფრჩხილი შემთხვევით არ არის: ასე TypeScript სწორად გამოიყვანს ტიპს, როცა middleware (`persist`) დაემატება |

**მთავარი:** წესები არ შეცვლილა. Actions იძახებენ იგივე სუფთა `cartReducer`-ს L33-იდან. შეიცვალა მხოლოდ **სად** ცხოვრობს state. `set` უბრალოდ კარია, რომლითაც reducer-ის შედეგი store-ში შედის.

> Immutability ისევ სავალდებულოა. თუ action ძველ მასივს ადგილზე შეცვლის (`s.items.push(...)`) და იმავე მასივს დააბრუნებს, `Object.is` იტყვის „არ შეცვლილა" და UI არ განახლდება, შეცდომის გარეშე. reducer ყოველთვის ახალ მასივს აბრუნებს, ამიტომ ეს პრობლემა არ გვაქვს.

### 3.4 Selector-ები: ლექციის გული

**Selector** არის ფუნქცია მთელი state-იდან იმ ნაწილამდე, რომელიც კომპონენტს სჭირდება. სხვა სიტყვებით: **selector არის კითხვა**, რომელსაც კომპონენტი store-ს უსვამს.

```tsx
// DishCard.tsx — „ჩემგან რამდენია კალათაში?"
const qty = useCartStore((s) => s.items.find((i) => i.dish.id === dish.id)?.qty ?? 0);
const add = useCartStore((s) => s.add);
```

ყოველი ცვლილების შემდეგ Zustand ყველა selector-ს თავიდან უშვებს. ესპრესოს დამატებისას:

- ესპრესოს ბარათისთვის პასუხი `0 → 1` შეიცვალა → **რენდერდება**;
- დანარჩენი 24 ბარათისთვის პასუხი `0 → 0` → **არ რენდერდება**;
- `Header`-ის `selectCount`: `3 → 4` → რენდერდება.

ეს არის 25 → 1.

#### Selector-ების წესები

**1. დააბრუნეთ primitive (რიცხვი, სტრიქონი, boolean) ან არსებული ობიექტი.**

```ts
useCartStore((s) => s.items);                              // ✅ არსებული მასივი
useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0)); // ✅ გამოთვლა → რიცხვი
```

Selector-ს შეუძლია გამოთვლა (derived state, L30), მნიშვნელობა აქვს მხოლოდ შედეგს.

**2. Actions აირჩიეთ სათითაოდ.** Action-ები არასდროს იცვლება, ამიტომ `useCartStore((s) => s.add)` არასდროს იწვევს რენდერს.

**3. Selector-ის გარეშე = ჩუმი bug.**

```ts
const { items, add } = useCartStore(); // ❌ გამოიწერს მთელ store-ს
```

ეს მუშაობს, ამიტომაა საშიში: კომპონენტი რენდერდება **ყოველ** ცვლილებაზე, ზუსტად როგორც Context-ში. ეს არის „Context დამატებითი ნაბიჯებით".

**4. Selector, რომელიც ახალ ობიექტს/მასივს აშენებს = უსასრულო ციკლი.**

```ts
const { count, total } = useCartStore((s) => ({ count: s.items.length, total: ... })); // ❌
```

`{ ... }` ყოველ ჯერზე **ახალი** ობიექტია, ამიტომ `Object.is` ყოველთვის ამბობს „შეიცვალა". React:

```
The result of getSnapshot should be cached to avoid an infinite loop
Maximum update depth exceeded
```

ორი გამოსავალი:

```ts
// ა) ერთი selector თითო ფასეულობაზე
const count = useCartStore(selectCount);
const total = useCartStore(selectTotal);

// ბ) useShallow: ადარებს ობიექტის ნაწილებს, არა თავად ობიექტს
import { useShallow } from "zustand/react/shallow";
const { changeQty, remove, clear } = useCartStore(
  useShallow((s) => ({ changeQty: s.changeQty, remove: s.remove, clear: s.clear })),
);
```

> Zustand 4-ში იყო `useCartStore(selector, shallow)` (მეორე არგუმენტი). Zustand 5-მა ის წაშალა: `Expected 0-1 arguments, but got 2`. გამოიყენეთ `useShallow`.

**5. Selector-ები store-ის გვერდით, სახელით `selectX`.** კომპონენტი იმპორტს აკეთებს და ლოგიკას არ იმეორებს:

```ts
export const selectCount = (s: CartState) => s.items.reduce((sum, i) => sum + i.qty, 0);
export const selectTotal = (s: CartState) =>
  s.items.reduce((sum, i) => sum + i.dish.price * i.qty, 0);
export const selectQtyOf = (dishId: number) => (s: CartState) =>
  s.items.find((i) => i.dish.id === dishId)?.qty ?? 0;

// გამოყენება
const count = useCartStore(selectCount);        // Header
const qty   = useCartStore(selectQtyOf(dish.id)); // DishCard
```

`selectQtyOf` არის **selector factory**: ფუნქცია, რომელიც id-ს იღებს და selector-ს აბრუნებს.

> **Hook-ების წესი (L31) ისევ მოქმედებს:** `DishPage`-ში `useCartStore(selectQtyOf(...))` უნდა იყოს ადრეულ `return`-ებამდე. ჯერ `useParams()`-ით id, მერე hook, მერე `if (!dish) return ...`. სხვაგვარად: `React has detected a change in the order of Hooks`.

### 3.5 `persist`: F5 ერთ ხაზად

**Middleware** არის ფუნქცია, რომელიც creator-ს ახვევს და ახალ ქცევას ამატებს. `persist` ყოველი ცვლილების შემდეგ state-ს localStorage-ში წერს, აპის ჩართვისას კი უკან კითხულობს.

```ts
import { persist } from "zustand/middleware";

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({ /* ... იგივე ... */ }),
    {
      name: "bistro.cart",                        // localStorage-ის გასაღები
      partialize: (s) => ({ items: s.items }),    // რა შევინახოთ: მონაცემი, არა ფუნქციები
    },
  ),
);
```

- ეს ჩაანაცვლებს L31-ის `loadCart`-ს და შენახვის `useEffect`-ს (~20 ხაზი).
- `partialize` ირჩევს, რა შეინახება: მონაცემი კი, ფუნქციები და დროებითი flag-ები (`isOpen`, `isLoading`) არა.
- localStorage-ში იწერება `{ "state": { "items": [...] }, "version": 0 }`. ამიტომ L31-ის მიერ იმავე გასაღებზე შენახული „შიშველი" მასივი ერთხელ იგნორირდება და კალათა ცარიელი იწყება. ეს მოსალოდნელია.
- თუ მოგვიანებით state-ის ფორმას შეცვლით, გაზარდეთ `version` და დაწერეთ `migrate`, რომ ძველი მომხმარებლების მონაცემი არ გატყდეს.

### 3.6 React-ის გარეთ: `getState`, `setState`, `subscribe`

Store ჩვეულებრივი ობიექტია, hook-ით თავზე. ამიტომ მას აქვს მეთოდები, რომლებიც კომპონენტის გარეთაც მუშაობს:

| გამოძახება | სად | რას აკეთებს |
|---|---|---|
| `useCartStore(selector)` | კომპონენტში | კითხულობს **და გამოიწერს** |
| `useAuthStore.getState()` | ყველგან | კითხულობს ერთხელ, გამოწერის გარეშე |
| `useAuthStore.setState(...)` | ყველგან | ცვლის state-ს |
| `useAuthStore.subscribe((state, prev) => ...)` | ყველგან | ეშვება ყოველ ცვლილებაზე (L36-ში ამით ქეშს ვასუფთავებთ sign-out-ზე) |

**Session store** (L32-ის `App`-ის session ახლა აქ ცხოვრობს):

```ts
// src/auth/authStore.ts
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      login: (session) => set({ session }),
      logout: () => set({ session: null }),
    }),
    { name: "bistro.session", partialize: (s) => ({ session: s.session }) },
  ),
);
```

**`api.ts` თავად გამოაგდებს მომხმარებელს**, რაც Context-ით შეუძლებელი იყო:

```ts
// src/lib/api.ts — ჩვეულებრივი მოდული, არა კომპონენტი
import { useAuthStore } from "../auth/authStore";

if (res.status === 401 && res.headers.get("X-Token-Expired") === "true") {
  useAuthStore.getState().logout();
}
```

შემდეგ `RequireAuth` (რომელიც `useAuthStore((s) => s.session)`-ს კითხულობს) ხედავს `session === null`-ს და `/login`-ზე გადაამისამართებს. `Header` ავტომატურად აჩვენებს „Sign in"-ს. არცერთი `onExpired` prop აღარ არის საჭირო.

> ⚠️ **არასდროს** გამოიყენოთ `getState()` კომპონენტის სხეულში იმისთვის, რაც ეკრანზე ჩანს: ის არ გამოიწერს და UI არ განახლდება.

> ⚠️ ტოკენი localStorage-ში უსაფრთხო არ არის (ნებისმიერ სკრიპტს გვერდზე შეუძლია წაიკითხოს, L32-ში უკვე ვახსენეთ). კურსში ასე ვტოვებთ. Security Day (L41) აჩვენებს რისკს, Next.js-ის მოდული კი session-ს httpOnly cookie-ში გადაიტანს.

---

## 4. Context-დან Zustand-ზე გადასვლა (ნაბიჯ-ნაბიჯ)

| ნაბიჯი | Le Bistro-ში |
|---|---|
| 1. ინსტალაცია | `npm install zustand` |
| 2. Store | `src/cart/cartStore.ts`: `CartState`, `create`, ოთხი action, რომლებიც `cartReducer`-ს იძახებენ, სამი selector |
| 3. მკითხველები | `useCart()` → `useCartStore(selector)`: `DishCard` (qty + 2 action), `Header` (count), `CartPanel` (`items`, `selectTotal`, `useShallow` action-ებისთვის), `Favourites` (`add`), `DishPage` (hook ადრეულ return-ებამდე). TypeScript-ის წითელი ხაზები გაჩვენებთ ყველა ადგილს |
| 4. Provider-ის წაშლა | წაშალეთ `cartContext.ts` და `CartProvider.tsx`; `main.tsx`-ში რჩება მხოლოდ `<StrictMode>` და `<BrowserRouter>` (1 wrapper → 0) |
| 5. persist | შემოახვიეთ creator, `name` + `partialize`. შენახვის `useEffect` აღარ გვჭირდება |
| 6. Session | `authStore.ts`; `App` აღარ ფლობს session-ს; წაშალეთ `session`, `onLogin`, `onLogout`, `onExpired` props ყველგან. `App.tsx` ახლა მხოლოდ მარშრუტების სიაა |
| 7. ტესტი | ორი კერძი → F5 (რჩება) → „Empty the order". Highlight updates: ერთი კერძის დამატებისას **ერთი** ბარათი ციმციმებს. Sign in → F5 → 2 წუთი → „My account" → `/login` |

**ეს არ ნიშნავს, რომ Context ცუდია.** Context ისევ სწორი ინსტრუმენტია:
- რამდენიმე ფასეულობისთვის, რომელიც **იშვიათად** იცვლება და ხის ნაწილს ეკუთვნის (თემა, ენა);
- **compound components**-ისთვის (L33-ის `Tabs`, `Accordion`, ამ ლექციის FAQ გვერდი): `Accordion`-ის state ეკუთვნის **ერთ კონკრეტულ** Accordion-ს, არა მთელ აპს. გლობალური store აქ არასწორი იქნებოდა: ორი Accordion ერთ გვერდზე ერთმანეთის state-ს გაიზიარებდა.

---

## 5. პრობლემა 2: სერვერის ასლი, რომელიც ძველდება

Store-ით ახლა ყველაფერი მარტივად ჩანს. ცდუნება: „მოდი მენიუც (კერძები API-დან) store-ში ჩავდოთ!"

```ts
// ❌ ცდუნება
const useMenuStore = create((set) => ({
  dishes: [], isLoading: false, error: null,
  loadDishes: async () => {
    set({ isLoading: true });
    const dishes = await api.get("/dishes");
    set({ dishes, isLoading: false });
  },
}));
```

რა გაფუჭდება:

1. **ძველდება.** სამზარეულომ კერძი გამორთო (`isAvailable: false`), store კი ისევ ძველ ასლს აჩვენებს. ვინ განაახლებს? როდის?
2. **დუბლირებული მოთხოვნები.** მეორე გვერდიც იძახებს `loadDishes()`-ს → მეორე მოთხოვნა იმავე მონაცემზე.
3. **ხელით flag-ები.** `isLoading`, `error`, race condition (L31), retry, ქეშის ვადა... ყველაფერი თავიდან, ხელით.

მიზეზი: ეს მონაცემი **ჩვენი არ არის**. ის სერვერს ეკუთვნის, ჩვენ მხოლოდ მისი ასლი გვაქვს.

---

## 6. „სად ცხოვრობს ეს state?" — State-ის რუკა

### 6.1 ხუთი სახლი

| სახლი | ინსტრუმენტი | Le Bistro-ს მაგალითი | ლექცია |
|---|---|---|---|
| **Local** | `useState` / `useReducer` | ღიაა თუ არა კალათის პანელი; ღიაა თუ არა Accordion-ის კითხვა | L30, L33 |
| **URL** | `useSearchParams`, route params | კატეგორია, ძებნის ტექსტი, კერძის id (`/dish/12`) | L32 |
| **Form** | React Hook Form | sign-up-ის ველები, მაგიდის შენიშვნა | L35 |
| **Global client (store)** | Zustand | კალათა, session | **L34** |
| **Server** | TanStack Query | მენიუ, პროფილი, შეკვეთების რიგი | L36, L37 |

### 6.2 ოთხი კითხვა (ამ თანმიმდევრობით!)

1. **სერვერი ფლობს?** (მონაცემი API-დან მოდის და სხვაც შეიძლება შეცვალოს) → **Server state** (TanStack Query).
2. **F5-ს უნდა გადაურჩეს ან ლინკით გაზიარდეს?** (ფილტრი, ძებნა, გვერდი) → **URL**.
3. **ფორმის დრაფტია?** (ჯერ არ გაგზავნილი ველები) → **Form**.
4. **ერთმანეთისგან შორს მყოფ კომპონენტებს სჭირდება?** → **Store** (Zustand).
5. არცერთი? → **Local** (`useState`). ეს ნაგულისხმევია, დაიწყეთ აქედან.

**რამდენიმე მაგალითი:**

| State | სახლი | რატომ |
|---|---|---|
| კერძების სია | Server | API ფლობს, ძველდება |
| ძებნის ტექსტი „pasta" | URL | ლინკის გაზიარება, Back ღილაკი, F5 |
| კალათა | Store (+ persist) | ჩვენია, `Header`-ს და `CartPanel`-ს სჭირდება, F5-ს უნდა გადაურჩეს |
| ღიაა თუ არა dropdown | Local | მხოლოდ ერთ კომპონენტს აინტერესებს |
| რეგისტრაციის email ველი | Form | დრაფტი, ვალიდაცია |
| მომხმარებლის პროფილი | Server | სერვერზე ინახება, შეიძლება შეიცვალოს სხვა მოწყობილობიდან |

> ყველაზე გავრცელებული შეცდომა: „ყველაფერი გლობალურ store-ში". თუ კომპონენტის state მხოლოდ თვითონ სჭირდება, ის `useState`-ში უნდა იყოს. Store იმისთვისაა, რაც მართლა გაზიარებულია.

### 6.3 Client state vs Server state

ეს ორი სრულიად განსხვავებული ტიპის მონაცემია, და ამიტომ სხვადასხვა ინსტრუმენტი სჭირდება.

| | **Client state** | **Server state** |
|---|---|---|
| ვინ ფლობს | ჩვენ (ბრაუზერი) | სერვერი; ჩვენ მხოლოდ ასლი გვაქვს |
| ძველდება? | არასდროს: ჩვენ ვართ ჭეშმარიტების წყარო | კი: სხვამ შეიძლება შეცვალოს |
| ხელმისაწვდომობა | ყოველთვის, სინქრონულად | მოდის მოგვიანებით (async), შეიძლება ჩავარდეს |
| რა სჭირდება | შენახვა, შეცვლა, გაზიარება | loading/error, ქეში, განახლება, დუბლიკატების გაერთიანება, retry, invalidation |
| ინსტრუმენტი | `useState`, Zustand, URL | TanStack Query (L36–L37) |
| მაგალითი | კალათა, თემა, session, ღია პანელი | მენიუ, პროფილი, შეკვეთები |

**დასკვნა:** Store კარგი სახლია client state-ისთვის და ცუდი server state-ისთვის. ეს არის პრობლემა 2-ის პასუხი. მენიუს სწორი სახლი TanStack Query-ია (L36).

---

## 7. Redux Toolkit: მოკლე მიმოხილვა

Redux იყო React-ის state management-ის „სტანდარტი" წლების განმავლობაში, და **ვაკანსიებში ჯერ კიდევ ხშირად გვხვდება**, ამიტომ სიტყვები უნდა იცოდეთ. Redux Toolkit (RTK) არის Redux-ის თანამედროვე, ოფიციალური ფორმა.

იდეები იგივეა, რაც უკვე ვიცით: ერთი store, reducer-ები, action-ები, selector-ები. განსხვავება არის „ცერემონიაში".

```ts
// cartSlice.ts
import { createSlice, configureStore, type PayloadAction } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] as CartItem[] },
  reducers: {
    added(state, action: PayloadAction<Dish>) {
      state.items.push({ dish: action.payload, qty: 1 }); // „მუტაცია" — Immer აქცევს immutable-ად
    },
    cleared(state) {
      state.items = [];
    },
  },
});

export const { added, cleared } = cartSlice.actions;
export const store = configureStore({ reducer: { cart: cartSlice.reducer } });

// main.tsx
<Provider store={store}><App /></Provider>

// კომპონენტში
const count = useSelector((s: RootState) => s.cart.items.length);
const dispatch = useDispatch();
dispatch(added(dish));
```

| ცნება | Redux Toolkit | Zustand |
|---|---|---|
| Store | ერთი მთელ აპზე (`configureStore`) | რამდენიც გინდა (`create`) |
| ლოგიკა | `createSlice` (state + reducers + actions) | creator ფუნქცია |
| Provider | **კი** (`<Provider store>`) | არა |
| წაკითხვა | `useSelector(selector)` | `useStore(selector)` |
| შეცვლა | `dispatch(action())` | `store.action()` |
| მუტაციის სინტაქსი | Immer ჩაშენებულია | ხელით immutable (ან `immer` middleware) |
| Server state | RTK Query | TanStack Query |
| DevTools | Redux DevTools | იგივე extension, `devtools` middleware-ით |
| ზომა / boilerplate | დიდი | მინიმალური |

> **რჩევა:** იცოდეთ სიტყვები (slice, dispatch, useSelector, Immer, RTK Query), რომ ინტერვიუზე და სხვის კოდში არ დაიბნეთ. სრულად ისწავლეთ მაშინ, როცა პროექტი მოითხოვს. საკითხავი: redux-toolkit.js.org → „Essentials" tutorial.

---

## 8. შედარება: Context vs Zustand vs Redux Toolkit

| | Context (+ useReducer) | Zustand | Redux Toolkit |
|---|---|---|---|
| რა არის | გადაცემის მექანიზმი React-ში | პატარა გარე store | დიდი გარე store + ეკოსისტემა |
| Provider | კი | არა | კი |
| Re-render | **ყველა** მკითხველი | მხოლოდ ის, ვისი selector-ის პასუხიც შეიცვალა | იგივე, selector-ებით |
| React-ის გარეთ | ❌ | ✅ `getState()` | ✅ `store.getState()` |
| საუკეთესოა | თემა, ენა, compound components | აპის client state (კალათა, session) | დიდი გუნდები, არსებული კოდბეისები |

---

## 9. ხშირი შეცდომები

| ხედავთ | მიზეზი | გამოსწორება |
|---|---|---|
| `The result of getSnapshot should be cached...`, შემდეგ `Maximum update depth exceeded` | Selector ყოველ ჯერზე ახალ ობიექტს/მასივს აბრუნებს | ერთი selector თითო ფასეულობაზე, ან `useShallow` |
| Highlight updates-ში ყველა ბარათი ციმციმებს | `useCartStore()` selector-ის გარეშე | `useCartStore((s) => s.add)`, `useCartStore(selectQtyOf(id))` |
| Header-ის რაოდენობა არ იცვლება | კომპონენტში `getState()` | Hook selector-ით |
| „დამატება" არაფერს აკეთებს, შეცდომის გარეშე | Action-მა ძველი მასივი ადგილზე შეცვალა | დააბრუნეთ ახალი მასივი (reducer ამას აკეთებს) |
| `change in the order of Hooks` (`DishPage`) | Hook ადრეული `return`-ის შემდეგაა | Hook-ები ყოველთვის ზემოთ |
| `Expected 0-1 arguments, but got 2` | Zustand 4-ის `shallow` მეორე არგუმენტად | `useStore(useShallow(selector))` |
| კალათა ცარიელია L31-დან გადასვლის შემდეგ | ახალი ფორმატი `{ state, version }` | მოსალოდნელია, დაამატეთ თავიდან |
| `Cannot find module '../cart/cartContext'` | ფაილი ისევ წაშლილ Context-ს იმპორტავს | `useCart()` → `useCartStore(...)` |
| `Property 'session' is missing in type '{}'` | კომპონენტი ისევ `session` prop-ს ელოდება | `useAuthStore((s) => s.session)`, prop წაშალეთ ტიპიდან |

---

## 10. შეამოწმე თავი

1. **რატომ არენდერებს ერთი კერძის დამატება 25 ბარათს Context-ით და 1-ს store-ით?**
   → Context აღვიძებს ყველა მკითხველს; selector მხოლოდ იმ კომპონენტს, ვისი პასუხიც შეიცვალა.
2. **რა შეცდომაა `useCartStore((s) => ({ count: s.items.length }))`-ში?**
   → ყოველ შემოწმებაზე ახალ ობიექტს აშენებს: უსასრულო ციკლი. აირჩიეთ რიცხვი, ან `useShallow`.
3. **რას აკეთებს `partialize`?**
   → ირჩევს, რას შეინახავს `persist`: მონაცემს, არა ფუნქციებს.
4. **რატომ შეუძლია `api.ts`-ს session-ის წაკითხვა store-ით და არა Context-ით?**
   → Store ჩვეულებრივი ობიექტია მოდულში; Context არსებობს მხოლოდ კომპონენტების ხის შიგნით.
5. **სად უნდა ცხოვრობდეს მენიუ API-დან?**
   → არა store-ში: ის სერვერისაა. TanStack Query (L36).
6. **სად უნდა ცხოვრობდეს ძებნის ტექსტი?**
   → URL-ში: გაზიარებადია, F5-ს უძლებს, Back მუშაობს.
7. **რატომ დავტოვეთ `cartReducer`, თუ `set`-ით პირდაპირ შეგვეძლო წერა?**
   → სუფთა ფუნქციაა, ტესტირებადია (L39) და უკვე დაწერილია. `set` მხოლოდ კარია.
8. **როდის ჯობია Context Zustand-ს?**
   → იშვიათად ცვლადი, ხის ნაწილისთვის განკუთვნილი ფასეულობა (თემა, ენა) და compound components (`Accordion`, `Tabs`).

---

## 11. ტერმინები

| ტერმინი | განმარტება |
|---|---|
| **Store** | ობიექტი React-ის გარეთ, რომელშიც ერთად ინახება state და actions |
| **Action** | ფუნქცია store-ში, რომელიც state-ს ცვლის (`add`, `clear`) |
| **`set`** | Zustand-ის ფუნქცია, რომელიც ახალ state-ს shallow merge-ით წერს |
| **Selector** | ფუნქცია `state → ნაწილი`; კითხვა, რომელსაც კომპონენტი store-ს უსვამს |
| **Subscription (გამოწერა)** | კომპონენტის რეგისტრაცია store-ში; ცვლილებისას selector თავიდან ეშვება |
| **`Object.is`** | შედარება, რომლითაც Zustand წყვეტს, შეიცვალა თუ არა selector-ის პასუხი |
| **`useShallow`** | ადარებს ობიექტის/მასივის ნაწილებს და არა თავად reference-ს |
| **Middleware** | creator-ის შემომხვევი ფუნქცია, რომელიც ქცევას ამატებს (`persist`, `devtools`) |
| **`persist` / `partialize`** | localStorage-ში შენახვა / რა ნაწილი შეინახოს |
| **Client state** | ჩვენი მონაცემი, არასდროს ძველდება |
| **Server state** | სერვერის მონაცემის ასლი, ძველდება, async |
| **Prop drilling** | props-ის გატარება კომპონენტებში, რომლებსაც ისინი არ სჭირდებათ |
| **Slice (RTK)** | state-ის ნაწილი + მისი reducer-ები + actions ერთ ობიექტში |

---

**დამატებითი საკითხავი:** zustand.docs.pmnd.rs („Getting started", „Persisting store data", „Prevent rerenders with useShallow"); react.dev → *Choosing the State Structure*, *Sharing State Between Components*; redux-toolkit.js.org → „Essentials".
