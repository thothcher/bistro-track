# HTML & CSS, Lecture 08: Flexbox & Positions

One interactive lecture on two layout tools. First half: flexbox (`display: flex`, main and cross axis, `flex-direction`, `justify-content`, `align-items`, `gap`, `flex-wrap`, `flex-grow`, `flex-shrink`, `flex-basis`, `align-self`). Second half: positioning (`static`, `relative`, `absolute`, `fixed`, `sticky`, `top` / `right` / `bottom` / `left`, the containing block, `z-index`). Open `index.html` (or the GitHub Pages link) and use the arrow keys. Press B for the break, right after Classwork 1.

The in-class tasks are in [classwork.md](classwork.md).

## What is inside the deck

34 slides, 2 hours, one break, the same flow as H/04 to H/07: cover, route, Q&A, recap, then two halves that each start with a problem and end with a classwork, then summary and homework.

| Part | Slides | Hands-on |
|---|---|---|
| Problem 1 | 5 · "Three cards, one row" | Four attempts with H/07 tools in a real page, rows and heights measured |
| Axes | 6–11 | Container and items, an axis compass that turns with `flex-direction`, measured spaces for all six `justify-content` values, real baselines, margins versus `gap`, the "Plate it" game |
| Sizing | 12–16 | A window that squeezes 260px cards to 150px, live grow and shrink rows with the maths next to the browser's number, `min-width: 0`, the `flex` shorthand, `align-self` and auto margins |
| Classwork 1 | 17 | Top bar, centred hero, three equal cards. Then the break |
| Problem 2 | 18 · "The badge that flew away" | Flex puts the badge under the photo, `absolute` sends it to the window's corner, `relative` on the photo fixes it |
| Positions | 19–24 | The five values in one table, `relative` and `absolute` with sliders, four ancestors to switch while the badge finds its containing block, six offset presets, a click-the-box quiz answered by the browser |
| Scrolling and layers | 25–29 | `fixed` and `sticky` with a scroll bar, four reasons sticky fails (with fixes), three overlapping cards with a 3D side view, the dropdown that stays under the hero at `z-index: 99999` |
| Real sites, Classwork 2 | 30–31 | Six real sites measured on 2026-10-30 (top bar, header, biggest z-index); badges, sticky headings, a fixed button and a dropdown, with AI for Pro |

Every number on the slides is read from the live page (`offsetLeft`, `getBoundingClientRect`, `getComputedStyle`, `elementsFromPoint`), never typed by hand.

## Look

Light chart paper with faint contour lines, navy ink, solid navy panels and readouts, Instrument Serif headlines with Public Sans and DM Mono. Orange marks the main axis and the pins, sea blue the cross axis and scrolling. Same engine as H/04 to H/07 (`_shared/`).

## Checked

- All demos clicked through in Chrome with a script on 2026-10-30 (102 checks).
- The classwork "good answers" rendered and measured (12 checks).
- Every slide rendered at its last step: no overflow, no script errors; keyboard run through all 34 slides and the break screen.
- Real-site numbers measured on 2026-10-30 in Chrome at 1440 × 900 with a script that reads computed styles and scrolls 1600px, run twice.
