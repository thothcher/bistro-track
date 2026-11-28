# Le Bistro after S32 · Pages and addresses

Le Bistro at the end of the deck **S32 · routing** (syllabus v2: L32 part 1, deck [`../../S32-routing-login/`](../../S32-routing-login/index.html)): every page has its own address. Start S32b (login and guards) from here.

This folder is exactly what the S32 deck teaches, built on `code/after-S31`. There is no login yet: the "Log in" button does nothing until S32b.

## New in this lecture

- React Router 8 (`npm i react-router`, imports from `"react-router"`). `main.tsx` wraps `App` in `<BrowserRouter>`
- `App.tsx` is the route table: a layout route (`SiteLayout` with `<Outlet />`) around `/` (`HomePage`), `/menu` (`MenuPage`), `/menu/:id` (`DishPage`), `/about` (`AboutPage`), `/old-menu` (a redirect with `replace`) and `*` (`NotFoundPage`)
- `Header`: `NavLink`s for Home, Menu and About (the current page is underlined; Home has `end`). `DishCard` and `Hero` use `Link`, never `<a href>`
- `DishPage`: `useParams()` gives a string, so the dish is found with `Number(id)`. The API has no "one dish" endpoint, so the page gets the whole menu from `App` as a prop: no second request. `/menu/999` and `/menu/abc` show the 404 page
- `MenuPage` (was `MenuSection`): the category and the search live in the address with `useSearchParams` (`/menu?category=drinks&q=caf`). F5 keeps them, a link can be sent, Back works. Typing uses `replace`, so it adds no Back entry per letter. The S31 request with its `AbortController` now reads the category from the address
- `vercel.json`: `/api` goes to the real API, every other address to `index.html`, so F5 works on `/menu/5` after a deploy
- The cart still lives in `App` and is passed down as props. Version `0.4.0`

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # oxlint
```

The dish photos come from the Le Bistro API server, so the page needs internet, and so does the menu: `vite.config.ts` forwards `/api/...` to https://srmsapi.stepacademy.ge. Restart `npm run dev` after changing the config.

## Deploy

Import the folder (or its git repo) in Vercel, or run `npx vercel`. `vercel.json` makes F5 work on every page and forwards `/api` to the real API.
