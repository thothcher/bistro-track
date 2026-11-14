# Design brief · “Put it right there” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Put it right there** (H/08 · separate deck, 25 slides, IT Step). Everything below section 1 was measured from the real deck.

## 1. Your lecture — fill this in

```text
LECTURE TOPIC:
COURSE AND NUMBER:
AUDIENCE:
LENGTH:               2 hours, one break
SLIDE LANGUAGE:       English
KEY POINTS (3–6):
RUNNING EXAMPLE:
TWO PROBLEMS TO SOLVE:
```

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: one small project used on every slide). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Put it right there”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (A night chart: "Put it right there." Positions as coordinates on a dark map). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #070f19). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 25 slides for 2 hours, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Public+Sans:ital,wght@0,300..800;1,300..800&family=DM+Mono:ital,wght@0,400;0,500;1,400&display=swap">
```

```css
  --f-display: "Instrument Serif", Georgia, serif;
  --f-body: "Public Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "DM Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Instrument Serif | 190px | 400 | #eef3f8 | line-height 0.86, letter-spacing -0.02em; the biggest text in the deck |
| Slide title | Instrument Serif | 74px | 400 | #eef3f8 | line-height 1, letter-spacing -0.015em |
| Statement title | Instrument Serif | 104px | 400 | #eef3f8 | line-height 0.95, letter-spacing -0.02em; problem and section slides |
| Sub-heading | Public Sans | 26px | 600 | #eef3f8 | line-height 1.3 |
| Body text | Public Sans | 22px | 400 | #eef3f8/76% | line-height 1.42 |
| Eyebrow / labels | DM Mono | 18px | 600 | #eef3f8/76% | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | DM Mono | 18.9px | 400 | #d9f4fa | line-height 1.45; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #0f1d2e;
  --surface: #16283f;
  --surface-2: #1e3653;
  --ink: #eef3f8;
  --ink-2: rgba(238, 243, 248, .76);
  --ink-3: rgba(238, 243, 248, .54);
  --line: rgba(238, 243, 248, .16);
  --accent: #ff8a3d;
  --accent-ink: #0f1d2e;
  --accent-on-dark: #ff8a3d;
  --good: #5fe0a5;
  --bad: #ff6b6b;
  --warn: #ffc857;
  --letterbox: #070f19;
  /* code panels */
  --code-bg: #0a1522;
  --code-fg: #e6eef7;
  --code-dim: #6f86a0;
  --tok-keyword: #ff8a3d;
  --tok-string: #f2d38b;
  --tok-fn: #5fd0e6;
  --tok-tag: #5fd0e6;
  --tok-attr: #ffb27a;
  --tok-num: #f2d38b;
  --tok-punct: #7e93ab;
  --tok-class: #f2d38b;
  /* shape and motion */
  --card-r: 3px;
  --pill-r: 999px;
  --tag-r: 3px;
  --btn-r: 3px;
  --code-r: 4px;
  --shadow-1: 0 0 0 1px rgba(238, 243, 248, .14), 0 22px 50px -26px rgba(0, 0, 0, .7);
  --shadow-2: 0 0 0 1px rgba(238, 243, 248, .18), 0 34px 70px -30px rgba(0, 0, 0, .8);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --sea #5fd0e6 · --sand #f2d38b · --rose #ff9db0 · --tick #ff8a3d.

Measured use — **backgrounds** (share of painted area): #0f1d2e 72.9% · #16283f 11.8% · #ffffff 8.3% · #070f19 3% · #0a1522 1.4% · #eef3f8/5% 0.4%.
**Text** (share of characters): #eef3f8/76% 37.7% · #eef3f8 22% · #eef3f8/54% 13.8% · #0f1d2e 7% · #d9f4fa 6.4% · #ff8a3d 4.7%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 3px, 50%, 4px.
- Shadows (most used): `#eef3f8/16% 0px 0px 0px 1px inset` and `#eef3f8/14% 0px 0px 0px 1px, #000000/70% 0px 22px 50px -26px`.
- Borders (most used): 2px solid #eef3f8/55% · 2px dashed #5fd0e6 · 2px dashed #eef3f8/30%.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).

## 7. Identity — what makes it recognisable

**Concept:** A night chart: "Put it right there." Positions as coordinates on a dark map.

- Deep navy background with a blueprint grid; off-white text; orange accent and cyan for frames and measurements.
- Instrument Serif titles — first line light white, the key phrase in orange italic; Public Sans body; DM Mono labels.
- Dashed cyan containing-block frames with measurement labels ("left: 120px"); orange badges.

**Cover:** Serif title "Put it / right there." (second line orange italic), lead, meta grid. Right: a dark frame (".card { position: relative }") with an orange "New" badge positioned inside it and dashed measurement guides.

**Imagery:** 0 images, 25 SVG drawings and icons; dark slides: 1 of 25.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("H/09") and the lecture phases as a small mono rail (Q&A · Recap · Problem · Positions · Fixed & sticky · z-index · Summary); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS / Lecture 09 / Positions, the containing block, z-index"); on the right ‹ › buttons and a counter "07 / 25". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 11 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| code | 3 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| concept | 3 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Recap → Problem → Positions → Fixed & sticky → z-index → Summary.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | Positions & Containing Block |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Recap | code | Recap: H/08 in 60 seconds |
| 05 | Problem | live-demo | The badge that flew away |
| 06 | Positions | concept | Five values, four questions |
| 07 | Positions | live-demo | static and relative |
| 08 | Positions | live-demo | absolute |
| 09 | Positions | live-demo | The containing block |
| 10 | Positions | live-demo | top, right, bottom, left |
| 11 | Positions | code | Quiz: find the containing block |
| 12 | Positions | code | Recipe: four overlays on one photo |
| 13 | Positions | classwork | Classwork 1 · Badge, price tag, overlay |
| 14 | Fixed & sticky | live-demo | fixed |
| 15 | Fixed & sticky | live-demo | sticky |
| 16 | Fixed & sticky | live-demo | Why won't it stick? |
| 17 | Fixed & sticky | concept | Scrolls away, sticks or stays |
| 18 | z-index | live-demo | z-index |
| 19 | z-index | live-demo | Stacking contexts |
| 20 | z-index | live-demo | Quiz: who is on top? |
| 21 | z-index | concept | Real websites: the z-index arms race |
| 22 | z-index | classwork | Classwork 2 · A menu that scrolls well |
| 23 | Summary | flip-cards | Summary |
| 24 | Summary | homework | Homework |
| 25 | outro | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 52 buttons, 7 inputs and sliders, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- absolute: leave the seat — a static/absolute toggle and top/right sliders move card 2 inside a live white page.
- fixed vs absolute — a long menu page you scroll; the "Book a table" button stays or scrolls away.
- Where does .tip measure from? — click the containing block, four rounds.

Build 4–6 demos of the same kind for the new topic: each has a heading, real controls, a live result with number readouts, and one sentence that says what to notice. Simulate everything inside the page (no server, no real network).

## 12. Teaching rules the original follows

- **Problem first.** A new tool appears only after the class has felt the pain it removes (a broken demo, a slow page, a bug). Then the bridge slide “What would we need?”. Then the solution.
- One idea per slide; at most about 40 words of body text. The lecturer talks; the slide shows.
- Every concept gets something to touch: a demo, a quiz or a predict-then-click.
- Real, checkable facts. If a number comes from a real website or tool, print the date next to it.
- A quiz on last lecture at the start, two classwork blocks (before and after the break), homework at the end.
- Labels and code in English; people in examples are “they”.

## 13. Check before you answer

- [ ] The topic from section 1 is used everywhere; nothing is left from the original lecture.
- [ ] Fonts, colours and the cover follow sections 4, 5 and 7.
- [ ] All keys in section 8 work; steps appear one by one and go back.
- [ ] Every slide fits 1920×1080: nothing cut off, no scrollbars; sizes as in section 4 and no text below 14px.
- [ ] Every demo reacts; quizzes mark right and wrong; the timer counts down.
- [ ] Notes on every slide; text contrast at least 4.5 : 1.
