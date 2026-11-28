# Le Bistro after S31 · The delivery

Le Bistro at the end of the deck **S31 · data from the API** (syllabus v2: L31, deck [`../../S31-data-from-api/`](../../S31-data-from-api/index.html)): the menu comes from the real API. Start S32 (routing) from here.

This folder is exactly what the S31 deck teaches: Steps 2 to 8 of [`build-plan.md`](../../S31-data-from-api/build-plan.md). The steps the lecture cut (our own `useApi` hook, search with debounce, a cart saved in localStorage, the "/" shortcut) are not here. `code/after-L29` is the older, longer version with those parts.

## New in this lecture

- `vite.config.ts`: the `/api` proxy, so the browser never makes a cross-origin request (no CORS block on `localhost:5173`)
- `App.tsx` loads the whole menu and the categories once, with `useEffect` and `useState`. `null` means "no answer yet"
- Four endings of a request: grey cards while loading (`DishGridSkeleton`), an error message, an empty message, the data
- `lib/api.ts`: one `api()` helper that checks `res.ok` and throws an `ApiError`
- `src/data/` is deleted: no data file is left. `types.ts` has the API's real `Category` fields
- `MenuSection` asks the server for one category (`/dishes?category=drinks`): `category` is in the dependency array, and the cleanup aborts the old request (`AbortController`), so a slow answer can never replace a newer one
- The search box still filters in memory; the cart still lives in `App` and is not saved (F5 empties it)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # oxlint
```

The dish photos come from the Le Bistro API server, so the page needs internet, and so does the menu: `vite.config.ts` forwards `/api/...` to https://srmsapi.stepacademy.ge. Restart `npm run dev` after changing the config.

Try the race: click **Main Courses** (about 3 s on purpose), then **Drinks** at once. The grid shows the drinks, and the Network tab shows the main courses request as `(canceled)`.
