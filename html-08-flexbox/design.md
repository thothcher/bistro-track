# Design brief · “Flexbox, refined” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Flexbox, refined** (H/08 · separate deck, 26 slides, IT Step). Everything below section 1 was measured from the real deck.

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
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Flexbox, refined”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (A playful kitchen pass: "Flexbox, refined." Every value runs live; items are coloured plates). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #131a33). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 26 slides for 2 hours, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Schibsted+Grotesk:ital,wght@0,400..900;1,400..900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap">
```

```css
  --f-display: "Archivo", "Segoe UI", system-ui, sans-serif;
  --f-body: "Schibsted Grotesk", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Space Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Archivo | 170px | 850 | #131a33 | line-height 0.86, letter-spacing -0.045em; the biggest text in the deck |
| Slide title | Archivo | 62px | 800 | #131a33 | line-height 1.04, letter-spacing -0.03em |
| Statement title | Archivo | 88px | 800 | #131a33 | line-height 1, letter-spacing -0.035em; problem and section slides |
| Sub-heading | Archivo | 31px | 800 | #131a33 | line-height 1.08, letter-spacing -0.03em |
| Body text | Schibsted Grotesk | 22px | 400 | #3a4364 | line-height 1.45 |
| Eyebrow / labels | Space Mono | 18px | 600 | #3a4364 | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | Space Mono | 18px | 500 | #eef1ff | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #dcf1e3;
  --surface: #ffffff;
  --surface-2: #c6e7d3;
  --ink: #131a33;
  --ink-2: #3a4364;
  --ink-3: #59637f;
  --accent: #2e44ff;
  --accent-ink: #ffffff;
  --accent-on-dark: #9aa6ff;
  --good: #0b8a52;
  --bad: #d3263c;
  --warn: #a96300;
  --letterbox: #131a33;
  /* code panels */
  --code-bg: #131a33;
  --code-fg: #eef1ff;
  --code-dim: #8a93b8;
  --tok-keyword: #ff9a7f;
  --tok-string: #ffd23f;
  --tok-fn: #9fb0ff;
  --tok-tag: #8fe3bd;
  --tok-attr: #ffb59f;
  --tok-num: #ffd23f;
  --tok-punct: #8f98bd;
  --tok-class: #ffd23f;
  /* shape and motion */
  --card-r: 14px;
  --pill-r: 999px;
  --tag-r: 8px;
  --btn-r: 10px;
  --code-r: 14px;
  --shadow-1: 0 0 0 3px #131a33, 6px 6px 0 3px #131a33;
  --shadow-2: 0 0 0 3px #131a33, 10px 10px 0 3px #131a33;
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --tomato #ff6a45 · --tomato-d #c93a17 · --cobalt #2e44ff · --butter #ffd23f · --lilac #b9a6ff · --mintd #4fcf93.

Measured use — **backgrounds** (share of painted area): #dcf1e3 71% · #ffffff 18.6% · #131a33 4.2% · #ffd23f 1.9% · #131a33/8% 1.3% · #eef0ff 1.1%.
**Text** (share of characters): #131a33 40.1% · #3a4364 37.7% · #59637f 10.5% · #eef1ff 3.5% · #ffb59f 1.9% · #c93a17 1%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 5px, 14px, 10px, 12px.
- Shadows (most used): `#131a33 0px 0px 0px 3px` and `#131a33 0px 0px 0px 3px, #131a33 6px 6px 0px 3px`.
- Borders (most used): 3px dashed #2e44ff.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: wdth.

## 7. Identity — what makes it recognisable

**Concept:** A playful kitchen pass: "Flexbox, refined." Every value runs live; items are coloured plates.

- Mint-green grid paper; ink near-black navy; accent tomato red, plus sunflower yellow and lilac for the "plates".
- Heavy grotesque titles (Archivo) with one word in tomato italic; Schibsted Grotesk body; Space Mono for code and readouts.
- Rounded white boxes with a 2px black outline and a hard black offset shadow; segmented buttons for CSS values (active one filled tomato).
- Numbered circles (1, 2, 3) in tomato / yellow / lilac stand for flex items everywhere.

**Cover:** Title "Flexbox, refined." (second line tomato italic), lead paragraph, meta grid. Right: a white framed flex container with three coloured plates pushed to the end, a "justify-content: flex-end" label, and blue/orange axis arrows.

**Imagery:** 0 images, 27 SVG drawings and icons; dark slides: 1 of 26.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("H/08") and the lecture phases as a small mono rail (Q&A · Recap · Problem · Axes · Sizing · Layouts · Summary); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS / Lecture 08 / Flexbox: axes, alignment, sizing"); on the right ‹ › buttons and a counter "07 / 26". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 14 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| concept | 2 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| quiz | 1 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Recap → Problem → Axes → Sizing → Layouts → Summary.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | Flexbox Refinement |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Recap | code | Recap: H/07 in 60 seconds |
| 05 | Problem | live-demo | Three cards, one row |
| 06 | Axes | live-demo | Container and items |
| 07 | Axes | live-demo | Two axes and flex-direction |
| 08 | Axes | live-demo | justify-content |
| 09 | Axes | live-demo | align-items |
| 10 | Axes | live-demo | gap |
| 11 | Axes | quiz | Quiz: pick the picture |
| 12 | Axes | live-demo | Lab: plate it |
| 13 | Axes | classwork | Classwork 1 · Top bar and hero |
| 14 | Sizing | live-demo | flex-wrap |
| 15 | Sizing | concept | How flex shares the space |
| 16 | Sizing | live-demo | flex-grow |
| 17 | Sizing | live-demo | flex-shrink and min-width |
| 18 | Sizing | live-demo | flex-basis and the flex shorthand |
| 19 | Sizing | live-demo | align-self and auto margins |
| 20 | Sizing | live-demo | Predict the pixels |
| 21 | Layouts | live-demo | Five layouts |
| 22 | Layouts | concept | Real websites, measured |
| 23 | Layouts | classwork | Classwork 2 · Rebuild a real top bar |
| 24 | Summary | flip-cards | Summary |
| 25 | Summary | homework | Homework |
| 26 | outro | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 86 buttons, 9 inputs and sliders, 2 quizzes, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- justify-content picker — six segmented buttons move the plates; readouts show the space before/between/after.
- Why is the card 150px? — a window-width slider and a nowrap/wrap toggle over a live row of menu cards.
- Code → picture, picture → code — pick which drawing a code makes, and which code makes a drawing.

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
