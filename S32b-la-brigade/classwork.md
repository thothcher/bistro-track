# L32b · Classwork

Two classworks. Each starts in the React Flow Lab, where your answer is checked at once, and goes on in **your own shop**.

Lab: [React Flow Lab](https://thothcher.github.io/react-lab/), group **Architecture and custom hooks**. A task has its own address: `https://thothcher.github.io/react-lab/#architecture-1`.

---

## Classwork 1 · part A · the lab (8 minutes, slide 18)

| Level | Task | Address |
|---|---|---|
| Base | The road of one request | `#architecture-1` |
| Plus | Draw the whole app (a schema with branches) | `#architecture-5` |
| Pro | "This dish isn't on the menu" (find the bug) | `#routing-2` |

Drag blocks from the left, connect a right port to a left port, press **Check Answer**, then **Run Flow** and read the trace. Before you check, say the flow aloud to your neighbour.

## Classwork 1 · part B · the map of your shop (10 minutes, slide 19)

**No AI for this part.** You look at your own project and decide.

### Base (everyone)

Add a section to your `README.md`:

```md
## Architecture

- `src/pages/` — one component per address. Reads the address, asks hooks for data.
- `src/components/` — draw what they are given. Used on more than one page.
- `src/hooks/` — state and effects packed for reuse. Every name starts with `use`.
- `src/lib/` — plain functions: the API helper, formatting. No React inside.
- `src/types.ts` — the shapes of our data.

A file imports only from its own folder or from one lower in this list.

On the wrong floor today: `src/components/ProductList.tsx` calls `fetch` itself.
It should ask a hook.
```

Write your own sentences. One sentence per folder.

### Plus

One trace, numbered, each step with a file name:

```md
### A guest opens a product page

1. The address is `/products/3`.
2. `App.tsx`: the route `products/:id` matches → `ProductPage`.
3. `pages/ProductPage.tsx`: `useParams()` → `"3"` → `Number(id)`.
4. …
```

### Pro

Find one import that points **up** (a component that imports a page, a `lib` file that imports React) and move the code so that it points down.

### Done when

- [ ] A stranger can find your product request from the README alone
- [ ] Every folder has exactly one sentence
- [ ] You wrote it yourself

### Common findings (for the lecturer)

| You see | Say |
|---|---|
| `fetch` inside a component | "Which floor talks to the server?" Let them write it down as "wrong floor"; they repair it in Classwork 2 |
| `utils.ts` with everything in it | "Which of these functions call a hook?" Those move to `hooks/` |
| Pages inside `components/` | "Which of these does the router draw?" Those are pages |
| A sentence like "contains components" | Ask for the **job**: "what would break if this folder vanished?" |

---

## Classwork 2 · part A · the lab (6 minutes, slide 36)

| Level | Task | Address |
|---|---|---|
| Base | A cart that survives F5 | `#architecture-3` |
| Plus | One menu, three deliveries (draw the problem, count the requests) | `#architecture-2` |
| Pro | A search that waits | `#architecture-4` |

In the Pro task, run it once **without** the useDebounce block and read what the trace says about requests.

## Classwork 2 · part B · with AI: a saved cart and a calm search (10 minutes, slide 37)

You write the prompt, the AI writes the code, you check it. Any AI tool works.

### The task

- **Base:** the cart survives F5 with a `useLocalStorage(key, initial)` hook in `src/hooks/`.
- **Plus:** a debounced search on `https://dummyjson.com/products/search?q=` with an `AbortController` cleanup.
- **Pro:** your own `useApi(url)` hook, used for the products and the categories.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| C | **Context** | Your shop and stack. Paste your "Architecture" section from part 1 and the file that holds the cart. |
| R | **Role** | "A React teacher who explains every effect." |
| A | **Action** | The Base task. Plus and Pro as follow-up prompts. |
| F | **Format** | "Only the files that change, complete, with their paths. Hooks go in src/hooks/." |
| T | **Target** | "Point out every cleanup and say what it cancels." |

### The rules

1. Read every line before it goes into your project. You must be able to explain it.
2. Run it. If something fails, the next prompt is the exact error message.
3. Check where the AI put each new file against **your** map.
4. Log it in `AI.md`: your prompt, what you kept, what you changed and why.

### Done when

- [ ] F5 keeps the cart
- [ ] Six letters send one request
- [ ] Every effect that starts something stops it
- [ ] Each new file is on the right floor of your map
- [ ] AI.md: your prompt and one thing you changed

### What the AI tends to get wrong here (for the lecturer)

| The AI writes | The follow-up prompt |
|---|---|
| `useEffect(async () => …)` | "Keep the effect function synchronous; use .then or an inner function." |
| A fetch with no cleanup | "Abort the old request in the cleanup with an AbortController." |
| The effect depends on `query`, not on the debounced value | "Search only when the debounced value changes." |
| The hook saved in `components/` or `utils/` | "Hooks go in src/hooks/, as my Architecture section says." |
| A missing dependency, silenced with a comment | "List every value the effect uses; don't disable the lint rule." |

### What a good answer looks like

`useLocalStorage` and `useDebounce` as on slides 29 and 30 of the deck. In the component:

```tsx
const [cart, setCart] = useLocalStorage<CartItem[]>("shop.cart", []);

const [query, setQuery] = useState("");
const search = useDebounce(query.trim(), 400);
const [results, setResults] = useState<Product[] | null>(null);

useEffect(() => {
  if (search === "") return;
  const controller = new AbortController();
  fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(search)}`, {
    signal: controller.signal,
  })
    .then((res) => res.json())
    .then((data: { products: Product[] }) => setResults(data.products))
    .catch(() => {}); // aborted or failed: keep the old results
  return () => controller.abort();
}, [search]);
```
