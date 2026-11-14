# L32b · Homework · your shop, version 0.4b

Due before the context lecture. A live Vercel link is required.

## Base (required)

- `README.md`: the **Architecture** section (every folder of `src`, one sentence each, and the rule for imports) and **one trace** ("a guest opens a product page", numbered, with file names). In your own words.
- The cart survives F5: a `useLocalStorage(key, initial)` hook in `src/hooks/`.
- No `fetch` outside `src/lib/`.

## Plus (recommended)

- A debounced search (`useDebounce`) with an `AbortController` cleanup.
- Your own `useApi(url)` hook. Pages contain no `useEffect` for data.
- React Flow Lab: all five tasks of the group "Architecture and custom hooks" are green.

## Pro (optional)

- Run the Masterclass prompt (slide 38) on your project. In `AI.md`: the table the AI returned and, for each row, your verdict: **true**, **false** or **taste**, with one sentence why.

## Before you submit

- [ ] Add two products, press F5: still two
- [ ] Type six letters: one request in DevTools → Network
- [ ] Search your project for `fetch(`: one file
- [ ] `npm run build` passes, and the live link works

## Grading (10 points + 2 bonus)

| Points | For |
|---|---|
| 3 | The Architecture section: one clear job per folder; I can find your product request from it in one minute |
| 1 | The trace: the steps are in the order things really happen |
| 2 | The cart survives F5, through a hook in `src/hooks/` |
| 2 | `fetch` appears in `src/lib/` only |
| 1 | The live link works; `npm run build` passes |
| 1 | You can explain one cleanup in your code when asked |
| +1 | Debounced search with abort, or your own `useApi` |
| +1 | The Pro review, with honest verdicts |

Code you cannot explain does not count.
