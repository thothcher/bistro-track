# HTML & CSS, Lecture 09: Positions & Containing Block

Interactive lecture deck on CSS positioning: `static`, `relative`, `absolute`, `fixed`, `sticky`, the offsets `top` / `right` / `bottom` / `left`, the containing block, and `z-index` with stacking contexts. Open `index.html` (or the GitHub Pages link) and use the arrow keys. Press B for the break.

The in-class tasks are in [classwork.md](classwork.md).

## What is inside the deck

25 slides, same flow as H/04 to H/08: cover, route, Q&A, recap, problem, three teaching blocks with two classworks, summary, homework.

| Part | Slides | Hands-on |
|---|---|---|
| Problem | "The badge that flew away" | Three attempts on a real page: flex (H/08) puts the badge under the photo, `absolute` sends both badges to the window's corner, `relative` on the photo fixes it; distances measured |
| Positions | The five values in one table, `relative`, `absolute`, the containing block, the four offsets | Sliders that move a real card (its sibling's position is measured), card 3 sliding up when card 2 goes absolute, four ancestors to switch on and off while the badge finds its containing block, six offset presets including the `top: 50%` trap |
| Questions | Click the box, a recipe | Four rounds of "where does the tip measure from?", answered by the browser in a hidden frame; four overlays on one photo, built step by step |
| Scrolling | `fixed`, `sticky`, four reasons sticky fails, three headers and seven real sites | A scroll bar for each page, the menu headings pushing each other away, a debug lab with fixes, real site headers measured on 2026-10-30 |
| Layers | `z-index`, stacking contexts, drag-to-order quiz, real sites | Three overlapping cards with a 3D side view, the dropdown that stays under the hero at `z-index: 99999`, the biggest `z-index` found on eight real pages |

Every number on the slides is read from the live page (`getBoundingClientRect`, `getComputedStyle`, `elementsFromPoint`), never typed by hand. The containing block is found by geometry: the script checks whose inner corner the badge sits on.

## Look

A sea chart at night: navy water with contour lines, buoy-orange badges, sea-cyan leader lines, framed cards with corner ticks. Instrument Serif, Public Sans and DM Mono. The cover's badge is a real absolute element that moves between three placements. Same engine as H/04 to H/08 (`_shared/`).

## Checked

- All demos clicked through in Chrome with a script on 2026-10-30 (58 checks: positions, the containing block in every combination, the quiz rounds, fixed and sticky while scrolling, all four sticky fixes, the z-index order, the stacking-context fixes, the order quiz).
- The classwork "good answers" rendered and measured (14 checks).
- Every slide rendered at its last step: no overflow, no script errors.
- Facts checked in Chrome before writing: `top` on a static box does nothing, absolute boxes shrink to their content, the containing block is the padding box, a `transform` captures `position: fixed`, `overflow: hidden` stops sticky and `overflow: clip` does not, `z-index` above 2147483647 is cut down to it.
- Real-site numbers measured on 2026-10-30 in Chrome at 1440 × 900 with a script that reads computed styles and scrolls 1600px; run twice.
