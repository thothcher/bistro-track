# Le Bistro API: an expert review of the Swagger and of the API behind it

**Checked on:** 29 Oct 2026. **Document:** `https://srmsapi.stepacademy.ge/swagger/v1/swagger.json` (OpenAPI 3.0.4, "Learning API Engine", v1). **Swagger page:** https://srmsapi.stepacademy.ge/swagger/index.html
**Written for:** the course author and the lecturers. Short sentences on purpose.

## How I looked at it

- I read the whole Swagger document: 41 operations, 16 groups (tags), 33 schemas. It is the same document I saved on 20 Oct (no operation added or removed since).
- I called the **public GET** endpoints and read the answers and the headers: `dishes`, `dishes/paged`, `dishes?category=`, `dishes?search=`, `categories`, `search`, `health`, `learning/menu`, `learning/menu/corrupted`, the dish photos, and a few error cases. I also logged in with the published test accounts, called `/auth/me`, the admin dashboard and the order queue as a student, and waited for a token to expire.
- I did **not** send write requests (no POST/PUT/DELETE except the login), no load test, and no forged or edited tokens.
- Where I **infer** something from the document (not from a real run), the text says "inference".

## The verdict in one paragraph

This is a **good teaching API**. The JSON is consistent, errors have one shape with a `traceId`, the traps are real and explained, and the fast endpoints answer in 80 to 120 ms, so every slowness the students meet is a **choice**, not an accident. The weak part is the **OpenAPI document** (it says too little about security, errors and required fields) and a few **gaps a frontend developer hits at once**: no `GET` for one dish, no `categoryId` in the dish answer, three different shapes for a list, no caching headers. The biggest risk for a lecturer is not technical: the data is **shared and editable by everyone**, because the Admin password is public.

**Scale used below:** **High** = misleads or blocks a student or a lecturer in class. **Medium** = costs time or causes a wrong habit. **Low** = polish or production hygiene.

## What is done well

- One **error envelope** everywhere: `{ status, error, message, details, traceId }`, with clear messages (for example: *"No endpoint matches this route. Check the path — the base is /api/v1/."*, *"Query parameter 'q' is required"*) and field-level `details` for validation errors.
- **401 and 403 are different, and the message says why.** Student on the admin dashboard: `403`, *"Your token is valid, but your role is not allowed to access this endpoint."* An expired token: `401`, header `X-Token-Expired: true`, `"error": "TOKEN_EXPIRED"`.
- A versioned path (`/api/v1`), tags, camelCase everywhere, `isAvailable` on every dish, `dishCount` on every category (saves a second request).
- A **paged** endpoint that returns an empty list past the end, never an error. A **health** endpoint.
- The answers are **compressed** (Brotli, through Cloudflare). The photos have an `ETag` and `Cache-Control: max-age=14400` (4 hours).
- Every deliberate trap (delays, 429, 2-minute tokens, corrupted data, random failures) is written in the summary of its endpoint.

## Findings

### A. The OpenAPI document

| # | Sev. | What I saw | Why it matters | Fix |
|---|---|---|---|---|
| A1 | **High** | `security: [{ "Bearer": [] }]` is declared **once, globally**. **0 of 41** operations declare their own `security`. In the free text, 28 operations are marked 🔐 and the other 13 are marked 🔓 Public. | Swagger UI shows **every** endpoint as locked, even login, categories and health. The real access level (public, any user, Waiter, Admin) lives only in free text. | `security: []` on public operations. Per-operation `security`, and the role in the `description` (or an `x-roles` extension). The 13 operations marked 🔓 Public become `security: []`. |
| A2 | **High** | Every operation documents **only `200`**. Today I saw `400`, `401`, `403`, `404`, `405` from the live API, and the summaries mention `409`, `415`, `422`, `429`, `500`. There is **no error schema** in `components`. | The four endings of a request (loading, data, empty, error) need to know the error shape. Students cannot read it from Swagger. Generated clients have no error type. | Add an `ErrorResponse` schema and shared `responses` (`BadRequest`, `Unauthorized`, `Forbidden`, `NotFound`, `TooManyRequests`), and reference them. |
| A3 | Medium | No `operationId`. The long prose (several lines, with "TRAP: …") sits in `summary`. `description` is empty. | The Swagger list is hard to scan. Client generators invent names. | A one-line `summary`, the prose in `description`, an `operationId` such as `listDishes`. |
| A4 | Medium | **Inference from the document:** response schemas have **no `required` fields**, and strings such as `DishResponse.name`, `description`, `categorySlug`, `imageUrl` are `nullable`. | A typed client generated from this document would type every field as optional or null. That is why the course writes the types by hand. | Mark the response fields non-nullable and required (turn on nullable reference types and `[Required]` on the server). |
| A5 | Low | Parameters have no descriptions, examples or limits. `size=1000` is **silently clamped** to 50. `page=0` is accepted (`200`) and not refused. | Hidden rules are the ones that bite. | `minimum`, `maximum`, `default`, `example`; answer `400` for a bad value, or document the clamp. |
| A6 | Low | No `example` values. "Try it out" for the login starts with an empty body. The test accounts are only in the `info` text. | Extra steps for every new student. | Add `example` to `LoginRequest`, `DishWriteRequest`, … |

```jsonc
// A1 · a public operation that says so
"/api/v1/enterprise/categories": {
  "get": {
    "tags": ["Categories"],
    "operationId": "listCategories",
    "summary": "List the categories",
    "security": []          // public: no lock in Swagger UI
  }
}
```

### B. Contract gaps a frontend developer meets quickly

| # | Sev. | What I saw | Why it matters | Fix |
|---|---|---|---|---|
| B1 | **High** (for L32) | **There is no `GET /enterprise/dishes/{id}`.** The route exists for `PUT` and `DELETE`; `GET /dishes/5` answers `405` with `Allow: DELETE, PUT`. | A dish page (`/menu/:id`) is the first thing a router lecture builds. We load the whole list and `find` the dish. | Add `GET /dishes/{id}`: `200`, or `404` for an unknown id. |
| B2 | Medium | `DishResponse` has `categorySlug` and `categoryName`, but **no `categoryId`**. `DishWriteRequest` **requires** `categoryId` (and `imageFileName`). | A client cannot read a dish, edit it and `PUT` it back without looking the id up in the categories list. This hits the Admin Dashboard lectures (L42 and L43). | Return `categoryId` in `DishResponse`. |
| B3 | Medium | **Three shapes for "a list of dishes":** a bare array (`/dishes`), `{ query, count, items }` (`/search`), `{ items, totalCount, hasNext, page, size }` (`/dishes/paged`, `/profile/orders`). No `totalPages`, no `hasPrevious`. | Three ways to read a list, three types to write. | Use one envelope everywhere, or write down why they differ. |
| B4 | Medium | **Two searches.** `GET /dishes?search=` is **not** rate limited (14 quick calls, all `200`) and takes about 0.6 s (the delay setting). `GET /search?q=` answers in about 0.08 s and allows **10 a minute**. | A good trap, but nowhere explained. A student does not know which one is "the real one". | Say in the summary which is which, and why. |
| B5 | Low | `GET /learning/menu` returns the **same 28 objects** as `/enterprise/dishes` (0 differences), in another order, after 1.5 s. | It looks like a duplicated API. It is a practice endpoint. | Label it as practice in the tag description. |
| B6 | Medium | **Order.** `/dishes` is sorted A to Z with an **ordinal** compare: capitals first, then accents and lowercase. "Éclair au Chocolat" and "bvvbv" come **last**. `/learning/menu` is grouped by category, then by name. `DishResponse` has no `sortOrder` (categories do). | A menu is read by course. Students ask why the page is "shuffled" after the switch from the file. | Culture-aware sort, a `sortOrder` per dish, or `?sort=`. |
| B7 | Low | Money is `number<double>`. | Fine for a demo. | In production: integer minor units, or a decimal string. |
| B8 | Low | Categories have `nameEn` and `nameKa`. **Dishes have English only**, but `/i18n/{lang}` and `preferredLanguage` (`ka`/`en`) exist. | A Georgian screen cannot show Georgian dish names. | Add translated names, or say it is out of scope. |
| B9 | Medium | **Images.** `imageUrl` is a **relative path** (`/images/baguette.jpg`); the base address is not in the Swagger (the course hard-codes `IMAGE_BASE`). `imageFileName` repeats it. `slowImageUrl` (a practice URL) is in every dish. The photos are **full size**: 28 files are 3.9 MB together, the biggest is 436 KB, four are over 200 KB, and they are shown at card size. | Slow first load on a classroom Wi-Fi, and a hidden constant. | Absolute URLs (or one sentence about the base), thumbnails or WebP, `srcset`. |
| B10 | Low | Two namespaces (`/enterprise/*`, `/learning/*`), but `/auth`, `/profile`, `/health` and `/admin/seed/reset` sit at the top. Admin lives under **two** prefixes. **Two carts** (`/learning/cart`, `/enterprise/cart/{id}` and `/sync`). The same parameter is `{id}` in one path and `{itemId}` in another. | "Which cart is the real one?" is a question every group will ask. | A short "tiers" paragraph in the `info` text, and consistent names. |

### C. HTTP behaviour

| # | Sev. | What I saw | Why it matters | Fix |
|---|---|---|---|---|
| C1 | Medium | **No caching headers on JSON.** `GET /dishes`, `/categories` and `/health` answer with `content-type`, `content-encoding: br`, `server: cloudflare` and `date`, and **nothing else**: no `Cache-Control`, no `ETag`, no `Last-Modified`. The list takes 0.6 to 0.7 s every time. (The photos **do** cache.) | Every visit downloads and recomputes the whole menu. It is also a lesson for the TanStack Query lectures: the browser can only cache what the server allows. | `Cache-Control: public, max-age=60`, or `no-cache` with an `ETag` (then `304`). |
| C2 | Low | `/dishes` has no `limit`: it returns everything. | Fine for 28 items. | The paged endpoint exists; mention it in the summary. |
| C3 | Low | Errors are consistent, but `Content-Type` is `application/json`, not `application/problem+json` (RFC 9457). | Only matters for generic tooling. | Optional. |
| C4 | Medium | **CORS.** In my check `Access-Control-Allow-Origin` came back for `http://localhost:4200` (Angular's port) and **not** for `http://localhost:5173` (Vite's port) or `https://example.org`. | The React course needs the dev proxy (we teach it on purpose), but the Swagger never says why. | One sentence in the `info` text, or allow Vite's default port in development. |
| C5 | Medium | **Rate limit** on search: 10 a minute **per IP** for anonymous callers. No `RateLimit-*` headers. | A whole classroom behind one router shares one budget. | Say it in the summary. Per-user limit, or a higher limit in class. |
| C6 | Low | The `404` for a wrong route is friendly (*"No endpoint matches this route…"*). | Good practice. Keep it. | None. |

### D. A shared environment

| # | Sev. | What I saw | Why it matters | Fix |
|---|---|---|---|---|
| D1 | **High** (for lecturers) | **Shared, editable data and a public Admin password.** The accounts are printed in the Swagger text. Today the live catalog holds dish **28 "ჰჰჰ" at $10000** (in starters) and dish **33 "bvvbv"**; dish 34 (Khinkali) is unavailable; the ids **11, 27, 29, 30, 31 and 32 are missing**. The "Today's favourites" section depends on ids 5, 15 and 21 staying alive. | A live demo can break five minutes before class. | `POST /admin/seed/reset` (Admin) before each class, a **read-only demo dataset**, a database per group, and a `featured` flag instead of hard-coded ids. |
| D2 | Low | Practice and development endpoints share the public host: `POST /admin/seed/reset` (development only, by its summary), `GET /enterprise/system/crash`, `GET /analytics/live-stream` (an endless stream). | Fine for teaching. | Keep them clearly tagged. |
| D3 | Low | `GET /health` returns `{ status, database, serverTime }`. | Good. | Add `version`. |

## Is anything unnecessary, or missed?

**Unnecessary.** Nothing needs to be **removed**. For one lecture only 2 to 4 of the 41 operations are used, but each of the others has a lecture waiting for it (see the map below). Three small things are noise: `slowImageUrl` and `imageFileName` in every dish (B9), and the duplicate data of `/learning/menu` (B5).

**Missed** (in order of value):

1. `GET /enterprise/dishes/{id}` (B1).
2. Per-operation `security` and an error schema (A1, A2).
3. `categoryId` in `DishResponse` (B2).
4. Caching headers on `dishes` and `categories` (C1).
5. A sentence about CORS, the image base URL and the "tiers" (C4, B9, B10).
6. A way to mark the **favourites**. Today the course hard-codes ids 5, 15 and 21. A flag such as `isFeatured`, or `GET /dishes?featured=true`, would remove the most fragile line of the L31 code.
7. `operationId`s, `required` fields, examples (A3, A4, A6).
8. A stable, course-friendly sort order (B6).

## Keep as it is: these are the lessons

| Trap | Where | Taught in |
|---|---|---|
| Slow answers by category (drinks about 0.3 s, others about 0.6 s, main courses about 3 s) | `GET /dishes?category=` | L31 (race condition) |
| 10 searches a minute, then `429` | `GET /search` | L31 (debounce) |
| Corrupted data (21 of 28 prices are missing, `null` or a string) | `GET /learning/menu/corrupted` | L31 (parse, don't trust) |
| 2-minute tokens, `401` + `X-Token-Expired` | `POST /auth/login` | L32 |
| `409` "price changed" in about 20% of cart updates | `PUT /enterprise/cart/{id}` | L37 (rollback) |
| Random `500` | `GET /enterprise/system/crash` | L40 (retry) |
| Endless event stream | `GET /enterprise/analytics/live-stream` | L40 (memory) |

## Endpoint map by lecture (a suggestion, from the Swagger summaries and the track documents)

| Lecture | Endpoints |
|---|---|
| **L31** data and effects | `GET enterprise/categories`, `GET enterprise/dishes` (+ `?category=`), `GET enterprise/search`, `GET learning/menu`, `GET learning/menu/corrupted`, `GET learning/images/{id}` |
| **L32** routing and login | `POST auth/login`, `GET auth/me`, `GET enterprise/orders/queue` (staff), `GET enterprise/admin/dashboard` (Admin) |
| **L35** forms | `POST auth/register`, `GET enterprise/validation/check-phone`, `PUT profile` |
| **L36 to L37** TanStack Query | `GET enterprise/dishes/paged`, `GET/POST/PUT/DELETE learning/cart`, `PUT enterprise/cart/{id}`, `POST enterprise/cart/sync`, `POST enterprise/orders`, `GET profile/orders` |
| **L40** performance and resilience | `GET enterprise/system/crash`, `GET enterprise/analytics/live-stream`, `GET learning/images/{id}?delay=` |
| **L41** security | `POST auth/refresh`, `POST auth/logout`, `PATCH profile/password` |
| **L42 to L43** admin dashboard | `POST/PUT/DELETE enterprise/dishes`, `PATCH enterprise/orders/{id}/status`, `GET enterprise/orders/{id}/context`, `GET enterprise/inventory/perishable`, `PUT enterprise/i18n/{lang}` |

## Ten quick wins, best value for the least work

1. Per-operation `security`, `[]` on the 13 operations already marked 🔓 Public (A1).
2. An `ErrorResponse` schema and the 400, 401, 403, 404 and 429 responses (A2).
3. `GET /enterprise/dishes/{id}` (B1).
4. `categoryId` in `DishResponse` (B2).
5. `Cache-Control` or `ETag` on `categories` and `dishes` (C1).
6. Three sentences in the `info` text: the CORS rule, the image base URL, "learning" versus "enterprise" (C4, B9, B10).
7. Run `seed/reset` before every class, and look at the live menu 10 minutes earlier (D1).
8. A `featured` flag (or a `featured=true` filter) for "Today's favourites".
9. `operationId` and a short `summary` (A3).
10. Thumbnails for the photos (B9).

## Appendix: what I measured

Times are from one machine on 29 Oct 2026 (network included), so they move by tens of milliseconds between runs.

| Request | Status | Time | Size (decoded) | Notes |
|---|---|---|---|---|
| `GET /enterprise/dishes` | 200 | 0.6 to 0.7 s | 8,388 B (28 dishes, about 300 B each) | `br`, no cache headers |
| `GET /enterprise/dishes?category=drinks` | 200 | about 0.3 s | 1.7 KB | 6 dishes |
| `GET /enterprise/dishes?category=desserts` | 200 | about 0.6 s | 1.2 KB | |
| `GET /enterprise/dishes?category=main-courses` | 200 | about 3.1 s | | on purpose |
| `GET /enterprise/dishes?category=nope` | 200 | about 0.6 s | `[]` | empty is not an error |
| `GET /enterprise/dishes?search=coq` | 200 | about 0.6 s | 319 B | no rate limit |
| `GET /enterprise/search?q=coq` | 200 | about 0.08 s | 353 B | 10 a minute |
| `GET /enterprise/dishes/paged?page=1&size=5` | 200 | about 0.12 s | 1.6 KB | `size=1000` returns `size: 50` |
| `GET /enterprise/categories` | 200 | 0.09 to 0.15 s | 648 B | |
| `GET /learning/menu` | 200 | about 1.6 s | 8,388 B | same objects as `/dishes` |
| `GET /enterprise/dishes/5` | **405** | about 0.09 s | | `Allow: DELETE, PUT` |
| `GET /enterprise/menu` | 404 | | | friendly message |
| `GET /api/v1/learning/cart` (no token) | 401 | | | `UNAUTHORIZED` |
| `GET /auth/me` after 125 s | 401 | | | `X-Token-Expired: true`, `TOKEN_EXPIRED` |
| A dish photo | 200 | | 96 to 436 KB | `ETag`, `max-age=14400` |

Reproduce any line with `curl -s -o /dev/null -w "%{http_code} %{time_total}s %{size_download}B\n" "https://srmsapi.stepacademy.ge/api/v1/enterprise/categories"`.
