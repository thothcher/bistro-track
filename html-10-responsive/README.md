# HTML & CSS, Lecture 10: Responsive Design

One interactive lecture on making one page work on every screen: the viewport tag, mobile-first rules, media queries and breakpoints, flexible units (`%`, `rem`, `vw`), `clamp()`, `min()` and `max()`, and images that fit (`max-width`, `srcset`, `sizes`, `picture`). Open `index.html` (or the GitHub Pages link) and use the arrow keys. Press B for the break, right after Classwork 1.

The in-class tasks are in [classwork.md](classwork.md).

## What is inside the deck

29 slides, 2 hours, one break. The same flow as H/08: cover, route, Q&A, recap, then two halves that each start with a problem and end with a classwork, then summary and homework.

| Part | Slides | Hands-on |
|---|---|---|
| Problem 1 | 5–6 | A page built for 1100 px, opened at any width (fixed or fluid), and the three ingredients of responsive design |
| Viewport and mobile first | 7–8 | A phone frame that shows the 980 px layout without the viewport tag, then three layers of rules, built one at a time |
| Media queries and breakpoints | 9–12 | A live `matchMedia` readout, a quiz on query types, a navigation that breaks at the number the content asks for, and eight real sites measured on a phone |
| Classwork 1 | 13 | A restaurant page on three screens. Then the break |
| Problem 2 | 14 | A heading in `px`, `rem` and `clamp()` at widths from 320 to 740 px |
| Units | 15–20 | A table of units and a root-size slider, `%` inside a parent, `vw` with its scrollbar, the `clamp()` curve, `min()` and `max()`, a predict-the-number game checked by the browser, and two spot-the-mistake quizzes |
| Images | 21–24 | Which file reaches a phone (real sizes), `srcset` with `sizes`, `picture` for a different crop, and the rule that keeps a photo in its box |
| Classwork 2 | 25 | A broken page at 375 px: find the four bugs, then fix them (AI for Pro) |
| Wrap-up | 26–29 | Flip cards, homework, and a closing slide that points to Tailwind's `md:` and `lg:` |

Every number on the slides is read from the live frame (`offsetWidth`, `getComputedStyle`, `matchMedia`, `currentSrc`), never typed by hand. The only typed numbers are the measured ones: the file sizes of the four photos and the eight real sites on slide 12.

## Look

Warm cream paper with a breakpoint ruler along the top and a dot grid underneath. Aubergine ink, tomato for the main idea, teal for the second, mustard for the notes. Syne headlines, Manrope text, Azeret Mono for numbers. Rounded cards and device frames. The cover shows one page on three screens (1280, 768 and 375 px). Same engine as H/04 to H/09 (`_shared/`).

## Images

The four photos are made from one espresso photo in `_shared/img/break-lounge.jpg` (1920 × 1285): `img/espresso-480.jpg` (14.8 KB), `img/espresso-960.jpg` (52.0 KB), `img/espresso-1600.jpg` (129.5 KB) and `img/espresso-portrait-600.jpg` (49.4 KB, a 3:4 crop for `picture`). The sizes were measured on 2026-11-04.

## Checked

- Every demo was driven in Chromium with a script on 2026-11-04: 48 checks (the readouts against what the CSS must produce), all passing, no script errors.
- Every slide was scanned for content that leaves the 1920 × 1080 canvas or makes a slide scroll: none does.
- The viewport claim on slide 7 was checked with Chromium's phone emulation: 980 px layout width without the tag, 375 px with it.
- The real-site numbers on slide 12 were measured on 2026-11-04 with Chromium phone emulation (375 × 812, device pixel ratio 2): the viewport tag, sideways scroll, `srcset` and `picture` counts, and every width in the CSS media queries (read with `CSS.getMediaQueries`, so cross-origin stylesheets count too).
- Two things are not claims about the browser: the `100vw` scrollbar behaviour (slide 16) depends on the reader's browser and operating system, so the slide shows the readout instead; the phone on slide 7 is a model, because desktop browsers ignore the viewport tag.
