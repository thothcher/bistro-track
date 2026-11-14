# HTML & CSS, Lecture 08: Flexbox Refinement

Interactive lecture deck on flexbox: `display: flex`, the main and cross axis, `flex-direction`, `justify-content`, `align-items`, `gap`, `flex-wrap`, `flex-grow`, `flex-shrink`, `flex-basis` and `align-self`. Open `index.html` (or the GitHub Pages link) and use the arrow keys. Press B for the break.

The in-class tasks are in [classwork.md](classwork.md).

## What is inside the deck

26 slides, same flow as H/04 to H/07: cover, route, Q&A, recap, problem, two teaching blocks with a classwork each, summary, homework.

| Part | Slides | Hands-on |
|---|---|---|
| Problem | "Three cards, one row" | Four attempts with H/07 tools (block, inline-block, 33.33%, flex) in a real page, rows and heights measured |
| Axes | Container and items, the two axes, `justify-content`, `align-items`, `gap` | Switch `flex-direction` and watch the axis compass turn, measured spaces for all six `justify-content` values, baselines drawn where the browser puts them, margins versus `gap` |
| Questions | Picture quiz, "Plate it" | Code to picture and picture to code; a four-round game: set three properties until the dishes sit on their dashed spots |
| Sizing | `flex-wrap`, the four-step sharing algorithm, `flex-grow`, `flex-shrink`, the `flex` shorthand, `align-self` | A resizable window that squeezes 260px cards to 150px, live grow and shrink rows with the maths next to the browser's number, `min-width: 0`, an auto margin |
| Questions | Predict the pixels | Type a width; a hidden frame renders the code and checks it |
| Layouts | Five patterns, six real sites | Top bar, centring, card row, sidebar, sticky footer (the CSS shown is the CSS the frame runs); how GitHub, Wikipedia, Stack Overflow, dev.to, MDN and CSS-Tricks share their top bar |

Every number on the slides is read from the live layout (`offsetLeft`, `getBoundingClientRect`, `getComputedStyle`), never typed by hand.

## Look

Mint paper with a dot rail, navy ink, thick outlines and hard offset shadows. Tomato marks the main axis, cobalt the cross axis. Archivo (its width axis stretches on the cover), Schibsted Grotesk and Space Mono. Same engine as H/04 to H/07 (`_shared/`).

## Checked

- All demos clicked through in Chrome with a script on 2026-10-30 (63 checks: rows, spaces, widths, the game, the quiz, the predictions, the layouts).
- Every slide rendered at its last step: no overflow, no script errors.
- Real-site numbers measured on 2026-10-30 in Chrome at 1440 × 900 with a script that reads computed styles, run twice; counts that moved between the two runs are marked ≈.
