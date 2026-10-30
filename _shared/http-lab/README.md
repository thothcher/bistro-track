# HTTP Lab

A rotating drum with the four HTTP methods (GET, POST, PUT, DELETE) and, under it, the road a request travels: the server and its database on the left, the browser (computer or phone) on the right, the packet in the middle, and a black panel that shows what is *inside* the packet. Everything is read from a Swagger / OpenAPI document. **It is a simulation: nothing is ever sent to a real server.**

Open `index.html` for the standalone page, or see it as slide 7 of `S31-data-from-api`, right after the homework check and before the first problem. In the deck the drum has no arrow or method buttons (`buttons: false`): drag it, use the mouse wheel, or press the arrow key through the seven phases.

## How to run it

| You do | What happens |
|---|---|
| Arrow keys (standalone) or the deck's arrow keys (slide) | One step = one phase. 7 phases per method, 28 in all |
| **Play** / Space | The same story by itself; speed 0.5×, 1×, 2×; loops from DELETE back to GET |
| The drum, the arrows on its left, the four tabs, the mouse wheel, a drag up or down | Rolls to another method |
| **Endpoint** list | Other operations for the same method (a Swagger usually has several GETs) |
| **What if**: No token, Wrong role | Only for locked operations: the server stops at step 2 (Token), answers 401 or 403, the database is never touched |
| Computer / phone icon | Moves the page to a phone |
| Swagger link box on the screen, **Connect** | Loads another Swagger. Empty box + Connect brings the Bistro one back |

The seven phases: 0 ready · 1 the browser builds the request · 2 it travels (typed out in the panel) · 3 the server works (five pills, then the SQL on the table) · 4 the answer is built · 5 it travels back · 6 the page updates (grey cards, then the real ones; the card appears, changes or leaves).

## What it reads from the Swagger

- Which operations exist, and the one per method that tells the best story (the resource with the most methods, preferably a noun such as dishes, pets, users).
- The request body from the schema (examples first, then types; names such as `price`, `email` get sensible values).
- 🔐 / 🔓 and the role in the description (the Bistro convention), or `security` (standard). Locked operations show the token and the "What if" buttons.
- The status code the document promises; if it only documents errors, the lab says 200 (201 for a create) and does not claim Swagger promised it.
- Swagger 2 and OpenAPI 3, `servers` / `basePath`, `$ref`, `allOf`.

## Limits (on purpose)

- A browser may only read a Swagger from another site if that site allows it (CORS). The Bistro Swagger does not, so its copy is built in (`bistro-spec.js`, made from the live `swagger.json`, 41 operations). Petstore (`https://petstore.swagger.io/v2/swagger.json`, `https://petstore3.swagger.io/api/v3/openapi.json`) allows it. Anything else: the lab explains why it could not read the file; a downloaded `.json` can be dropped on the computer screen.
- The table and the cards are made-up rows that fit the schema. Bistro uses real dishes and photos from `_shared/bistro-data.js`.
- No real call is ever made, no forged token either.

## Files

- `http-lab.js`: parser and generators (pure, `require()`-able from Node) and the scene (`HttpLab.mount(el, opts)`).
- `http-lab.css`: the drum, the stage, the packets. The root is 1632 × 880 and does not scale itself (the deck stage does it; the standalone page uses `fit: true`).
- `bistro-spec.js`: the Bistro Swagger as `window.HTTP_LAB_SPECS.bistro`.

`mount()` options: `buttons: false` (hide the two arrows and the four method tabs; the drum itself still rolls by drag, wheel and click), `deck: true` (blur buttons after a click so the arrow keys keep moving the slides), `onChange({m, p, step})`, `imgBase` (folder with the dish photos), `fit`, `keys`, `autoplay`, `spec` (a parsed-able document instead of the Bistro one). It returns `{ gotoStep(n), next(), prev(), play(), pause(), setMethod(i), loadDoc(doc), state }`.
