# L11 · CSS Transitions & Animations: "Between two frames"

HTML & CSS lecture 11. A 50-slide deck in the S31 style (same engine, phases, fonts and look: sea-glass paper, deep teal and saffron, Playfair Display / Public Sans / IBM Plex Mono). Open `index.html` in Chrome or Edge. Everything runs offline, except the Google Fonts.

**Keys:** → / Space next, ← back, N notes, P presenter window, O overview, B break, F fullscreen, C hide the bars, 1 to 4 answer a quiz.

## The 120 minutes

| Block | Slides | What happens |
|---|---|---|
| Hello | 1–4 | Cover (a record that spins with `from`/`to`, a ball that bounces with percent stops), menu, route L7–L11, a still cinema page vs the same page in motion |
| Questions | 5–7 | Questions on grid and tables, **review board: 12 questions on L5–L10** (no positions), homework check |
| Problem 1 | 8–10 | "Everything snaps": the browser's own frames counted (1 vs ≈17) |
| Solution 1 | 11–21 | A transition in one picture, the four parts, transition builder, easing race, quiz, transform vs margin, translate/scale/rotate lab, six everyday transitions, recipe (film card), four mistakes, quiz |
| Classwork 1 | 22 | Buttons, links, cards that lift, underline, reduced motion |
| Break | 23 | |
| Problem 2 | 24–26 | "Nobody hovered": a loader, a pulse and an entrance tried with transitions |
| Solution 2 | 27–42 | @keyframes in one picture, **Example 1: from/to (the record)**, **Example 2: percent stops (the bouncing ball, scrub)**, **Example 3: one day in 12 seconds**, the seven animation parts, fill-mode lab, count/direction lab with a real graph, six everyday keyframes, transition-or-animation sorter, jank lab (busy main thread), the four-stage pipeline (reflow/repaint/composite, GPU), which-stage sorter, real sites measured, recipe (loader + entrance), four mistakes, quiz |
| Classwork 2 with AI | 43 | CRAFT prompt, sample prompt "Lumen" |
| Masterclass | 44–46 | LAB-11: one prompt, run and check, the short version |
| Wrap-up | 47–50 | Recap, six flip cards, homework, Thank you |

## The review board (slide 6)

Six columns (Semantic HTML & selectors, Cascade & specificity, Box model & units, Flexbox, Responsive design, Grid & tables), two tiles each: a warm-up and a tricky question. No teams: one counter shows how many were answered and how many were right; Reset clears it. Three answers (box width, flex shares, grid columns) are drawn with real CSS and measured after the answer.

## How it was checked (2026-11-13, Chrome 157)

- Every slide at its last step: 0 script errors, 0 missing files; the only layout notes are the sun and a cloud that the day scene clips on purpose.
- 37 checks with real clicks and keys: the board (keys 1–4, Esc, the counter, no team buttons, measured 100/200/100, 200px columns, 250px box), frames counted (1 without a transition, 17 with 300ms), `transitionend` after ≈400ms, all seven race lanes arrive together, margin moves the neighbour 160px and transform 0px, transform order, the record stops after one turn, the ball's real transform at 0%, 50%, 58%, the sky colours at 0s, 6s and 8.76s, all four fill-modes (0/0, 0/740, 220/0, 220/740), the direction graph, both sorters, the pipeline, recipe steps, arrow keys through all 131 steps.
- The jank lab, recorded with a screencast while the page ran a 2-second loop: the `left` ball stayed on one pixel the whole time, the `transform` ball kept crossing the lane.
- Real sites (slide 39): measured twice on 2026-11-13, 1440 × 900, 3 seconds after load.

Speaker notes are in English (press N or P).
