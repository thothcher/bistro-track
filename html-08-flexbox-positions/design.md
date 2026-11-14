# Design brief · “Flexbox & Positions” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Flexbox & Positions** (H/08, 34 slides, IT Step). Everything below section 1 was measured from the real deck.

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
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Flexbox & Positions”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (A drafting table: "Line them up. Pin them down." Navy ink on sage paper, with hard offset shadows like cut paper). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #0b1626). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 34 slides for 2 hours, one break).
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
| Cover title | Instrument Serif | 136px | 400 | #13233a | line-height 0.88, letter-spacing -0.02em; the biggest text in the deck |
| Slide title | Instrument Serif | 72px | 400 | #13233a | line-height 1, letter-spacing -0.015em |
| Statement title | Instrument Serif | 104px | 400 | #13233a | line-height 0.96, letter-spacing -0.02em; problem and section slides |
| Sub-heading | Public Sans | 26px | 600 | #13233a | line-height 1.3 |
| Body text | Public Sans | 22px | 400 | #3c4b60 | line-height 1.42 |
| Eyebrow / labels | DM Mono | 18px | 600 | #3c4b60 | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | DM Mono | 18.9px | 400 | #13233a | line-height 1.45; code text |

## 5. Colours

```css
:root {
  --bg: #f1f4f0;
  --surface: #ffffff;
  --surface-2: #e4eae6;
  --ink: #13233a;
  --ink-2: #3c4b60;
  --ink-3: #5b6a7e;
  --line: rgba(19, 35, 58, .16);
  --accent: #b8430f;
  --accent-ink: #ffffff;
  --accent-on-dark: #ff8a3d;
  --good: #11804f;
  --bad: #c62f3f;
  --warn: #9a5c00;
  --letterbox: #0b1626;
  /* code panels */
  --code-bg: #13233a;
  --code-fg: #eef3f8;
  --code-dim: #8196ad;
  --tok-keyword: #ff8a3d;
  --tok-string: #f2d38b;
  --tok-fn: #9fd8e6;
  --tok-tag: #9fd8e6;
  --tok-attr: #ffb27a;
  --tok-num: #f2d38b;
  --tok-punct: #8196ad;
  --tok-class: #f2d38b;
  /* shape and motion */
  --card-r: 2px;
  --pill-r: 999px;
  --tag-r: 2px;
  --btn-r: 2px;
  --code-r: 3px;
  --shadow-1: 0 0 0 2px #13233a, 6px 6px 0 2px #13233a;
  --shadow-2: 0 0 0 2px #13233a, 9px 9px 0 2px #13233a;
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --orange #ff8a3d · --orange-t #b8430f · --sea #1b6a84 · --sea-fill #9fd8e6 · --sand #f2d38b · --rose #ff9db0.

Measured use — **backgrounds** (share of painted area): #f1f4f0 71.8% · #ffffff 19.5% · #13233a 5.8% · #131a33/8% 0.5% · #ff8a3d 0.4% · #f2d38b 0.4%.
**Text** (share of characters): #13233a 35.6% · #3c4b60 32.9% · #5b6a7e 10% · #eef3f8 4.6% · #ffffff 3.9% · #eef3f8/62% 3.8%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 2px, 999px, 50%, 3px.
- Shadows (most used): `#13233a 0px 0px 0px 2px` and `#13233a 0px 0px 0px 2px, #13233a 6px 6px 0px 2px`.
- Borders (most used): 3px dashed #1b6a84 · 2px dashed #13233a/30%.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).

## 7. Identity — what makes it recognisable

**Concept:** A drafting table: "Line them up. Pin them down." Navy ink on sage paper, with hard offset shadows like cut paper.

- Very light sage background with faint concentric circles; ink is deep navy, the accent is burnt orange.
- Titles in Instrument Serif (light, elegant); the second line or key word in orange italic. Code words inside titles in DM Mono orange.
- Neo-brutalist objects: 2px navy outlines, 2px radius, and a hard offset shadow (6px 6px 0) — no blur.
- Small navy tag labels with white mono text ("FLEX/05", "POS/01") start each eyebrow.

**Cover:** Serif two-line title (second line orange italic), lead paragraph, meta grid (Theme · Two problems · Two tools · Length). Right: a navy code-framed drawing of a flex row (three numbered circles, main/cross axis arrows) with a "NEW" badge pinned in the corner.

**Imagery:** 0 images, 16 SVG drawings and icons; dark slides: 1 of 34.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("H/08") and the lecture phases as a small mono rail (Q&A · Recap · Problem · Axes · Sizing · Positions · Scrolling · z-index · Summary); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS / Lecture 08 / Flexbox, positions, z-index"); on the right ‹ › buttons and a counter "07 / 34". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 22 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| code | 2 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| concept | 2 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Recap → Problem → Axes → Sizing → Positions → Scrolling → z-index → Summary.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | Flexbox & Positions |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Recap | code | Recap: H/07 in 60 seconds |
| 05 | Problem | live-demo | Three cards, one row |
| 06 | Axes | live-demo | Container and items |
| 07 | Axes | live-demo | Two axes and flex-direction |
| 08 | Axes | live-demo | justify-content |
| 09 | Axes | live-demo | align-items |
| 10 | Axes | live-demo | gap |
| 11 | Axes | live-demo | Lab: plate it |
| 12 | Sizing | live-demo | flex-wrap |
| 13 | Sizing | live-demo | flex-grow |
| 14 | Sizing | live-demo | flex-shrink and min-width |
| 15 | Sizing | live-demo | flex-basis and the flex shorthand |
| 16 | Sizing | live-demo | align-self and auto margins |
| 17 | Sizing | classwork | Classwork 1 · Top bar and hero |
| 18 | Positions | live-demo | The badge that flew away |
| 19 | Positions | concept | Five values, four questions |
| 20 | Positions | live-demo | static and relative |
| 21 | Positions | live-demo | absolute |
| 22 | Positions | live-demo | The containing block |
| 23 | Positions | live-demo | top, right, bottom, left |
| 24 | Positions | code | Quiz: find the containing block |
| 25 | Scrolling | live-demo | fixed |
| 26 | Scrolling | live-demo | sticky |
| 27 | Scrolling | live-demo | Why won't it stick? |
| 28 | z-index | live-demo | z-index |
| 29 | z-index | live-demo | Stacking contexts |
| 30 | z-index | concept | Real websites, measured |
| 31 | z-index | classwork | Classwork 2 · Badges and a menu that scrolls |
| 32 | Summary | flip-cards | Summary |
| 33 | Summary | homework | Homework |
| 34 | outro | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 114 buttons, 11 inputs and sliders, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- Margins or gap? — three toggle buttons change a live chip row; readout boxes show the measured pixels.
- Five values of position — a navy-headed table: value, keeps its space, measured from, when you scroll, typical use.
- Where does .tip measure from? — click the box you think is the containing block (rounds 1/4).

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
