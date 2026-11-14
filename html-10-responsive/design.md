# Design brief · “Responsive Design” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Responsive Design** (H/10, 29 slides, IT Step). Everything below section 1 was measured from the real deck.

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
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Responsive Design”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (Print poster meets device lab: "One page. Every screen." Bold, warm, retro-modern). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #1c1126). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 29 slides for 2 hours, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@500;700;800&family=Manrope:wght@400;500;600;700;800&family=Azeret+Mono:wght@400;500;600&display=swap">
```

```css
  --f-display: "Syne", "Segoe UI", system-ui, sans-serif;
  --f-body: "Manrope", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Azeret Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Syne | 124px | 800 | #2b1c33 | line-height 0.92, letter-spacing -0.035em; the biggest text in the deck |
| Slide title | Syne | 66px | 800 | #2b1c33 | line-height 1.02, letter-spacing -0.025em |
| Statement title | Syne | 84px | 800 | #2b1c33 | line-height 0.98, letter-spacing -0.03em; problem and section slides |
| Sub-heading | Manrope | 26px | 700 | #2b1c33 | line-height 1.3 |
| Body text | Manrope | 22px | 400 | #4b3d55 | line-height 1.45 |
| Eyebrow / labels | Azeret Mono | 17px | 600 | #4b3d55 | line-height 1.2, letter-spacing 0.04em, UPPERCASE; above every title, often with a section code |
| Code | Azeret Mono | 18.9px | 400 | #2b1c33 | line-height 1.45; code text |

## 5. Colours

```css
:root {
  --bg: #f6f0e4;
  --surface: #ffffff;
  --surface-2: #ece3d2;
  --ink: #2b1c33;
  --ink-2: #4b3d55;
  --ink-3: #75677f;
  --line: rgba(43, 28, 51, .14);
  --accent: #ff5a36;
  --accent-ink: #ffffff;
  --good: #1d7f4e;
  --bad: #c2303f;
  --warn: #9a5a00;
  --letterbox: #1c1126;
  /* code panels */
  --code-bg: #2b1c33;
  --code-fg: #f7f1ff;
  --code-dim: #9c8fb0;
  --tok-keyword: #ffb49e;
  --tok-string: #ffd86b;
  --tok-fn: #a6ded6;
  --tok-tag: #a6ded6;
  --tok-attr: #ffd86b;
  --tok-num: #c4eed3;
  --tok-punct: #9c8fb0;
  --tok-class: #ffd86b;
  /* shape and motion */
  --card-r: 16px;
  --pill-r: 999px;
  --tag-r: 999px;
  --shadow-1: 0 24px 44px -26px rgba(43, 28, 51, .5), 0 0 0 2px #2b1c33;
  --shadow-2: 0 34px 60px -28px rgba(43, 28, 51, .55), 0 0 0 2px #2b1c33;
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --accent-t #c8361a · --teal #0f7b78 · --teal-f #a6ded6 · --mustard #ffc83d · --lilac #d6c6f5 · --mint #c4eed3 · --rose #ffb7a6.

Measured use — **backgrounds** (share of painted area): #f6f0e4 69% · #ffffff 17% · #2b1c33 7.7% · #ece3d2 4.5% · #f3ebe0 0.6% · #ff5a36 0.4%.
**Text** (share of characters): #4b3d55 40% · #2b1c33 29.2% · #75677f 7.8% · #f7f1ff 6.8% · #fbf7ff/66% 4.1% · #0f7b78 3.4%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 16px, 6px, 12px, 999px.
- Shadows (most used): `#2b1c33/50% 0px 24px 44px -26px, #2b1c33 0px 0px 0px 2px` and `#2b1c33 0px 0px 0px 2px`.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).

## 7. Identity — what makes it recognisable

**Concept:** Print poster meets device lab: "One page. Every screen." Bold, warm, retro-modern.

- Warm cream background with a dot grid and ruler ticks along the top edge; dark plum ink, deep teal second colour, coral-red accent.
- Extra-bold wide display (Syne) set very large and tight; the second line in teal. Manrope body, Azeret Mono labels.
- Coral pill tags with section codes ("MQ/01"); dark plum code panels; device mockups (laptop, tablet, phone) with yellow and coral shapes and hard offset shadows.
- Readout tiles: dark plum boxes with big mono numbers ("560 px").

**Cover:** Four-line poster title ("One / page. / Every / screen.") — black and teal — a lead paragraph, meta grid (Theme · Two problems · Tools · Length). Right: three overlapping device frames (1280 px · 3 columns, 768 px · 2 columns, 375 px · 1 column) with yellow width labels.

**Imagery:** 0 images, 37 SVG drawings and icons; dark slides: 1 of 29.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("H/10") and the lecture phases as a small mono rail (Q&A · Recap · Problem · Viewport · Queries · Units · Images · Summary); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS / Lecture 10 / Responsive design"); on the right ‹ › buttons and a counter "07 / 29". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 11 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| quiz | 4 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| concept | 3 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| code | 2 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| classwork | 1 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| diagram | 1 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Recap → Problem → Viewport → Queries → Units → Images → Summary.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | Responsive Design |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from H/08 |
| 04 | Recap | summary | Recap: H/08 in 60 seconds |
| 05 | Problem | live-demo | A page built for one screen |
| 06 | Problem | concept | Three ingredients |
| 07 | Viewport | live-demo | The viewport tag |
| 08 | Viewport | live-demo | Mobile first |
| 09 | Queries | code | Media queries |
| 10 | Queries | quiz | Which query applies? |
| 11 | Queries | live-demo | Breakpoints from the content |
| 12 | Queries | concept | Real websites, measured |
| 13 | Queries | classwork | Classwork 1 · A restaurant on three screens |
| 14 | Units | live-demo | Text that must fit |
| 15 | Units | concept | Units: what each one follows |
| 16 | Units | live-demo | Percent and vw |
| 17 | Units | diagram | clamp() |
| 18 | Units | quiz | min() and max() |
| 19 | Units | live-demo | Predict the number |
| 20 | Units | quiz | Spot the mistake |
| 21 | Units | quiz | Spot the mistake, part 2 |
| 22 | Images | live-demo | One big photo |
| 23 | Images | live-demo | srcset and sizes |
| 24 | Images | code | picture: art direction |
| 25 | Images | live-demo | Photos that fit their box |
| 26 | Images | live-demo | Classwork 2 · A broken page |
| 27 | Summary | flip-cards | Summary |
| 28 | Summary | homework | Homework |
| 29 | Summary | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 59 buttons, 14 inputs and sliders, 8 quizzes, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- A media query is an if — a resizable frame with a width slider; live readouts say which queries match.
- % follows the parent, vw follows the screen — sliders and readouts compare % and vw, including the scrollbar.
- Which query answers this question? — three quiz cards side by side.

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
