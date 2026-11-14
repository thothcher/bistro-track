# Design brief · “Who Wins?” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Who Wins?** (H/06, 22 slides, IT Step). Everything below section 1 was measured from the real deck.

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
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Who Wins?”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (An accountant’s ledger: "Who wins?" — the cascade as a scoreboard. Warm, old-paper, a little playful). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #1d1611). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 22 slides for 2 hours, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Hanken+Grotesk:wght@400..800&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap">
```

```css
  --f-display: "Fraunces", Georgia, "Times New Roman", serif;
  --f-body: "Hanken Grotesk", "Segoe UI", system-ui, sans-serif;
  --f-mono: "IBM Plex Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Fraunces | 130.6px | 800 | #1d1611 | line-height 0.88, letter-spacing -0.035em; the biggest text in the deck |
| Slide title | Fraunces | 68px | 650 | #1d1611 | line-height 1.04, letter-spacing -0.022em |
| Statement title | Fraunces | 96px | 700 | #1d1611 | line-height 0.98, letter-spacing -0.028em; problem and section slides |
| Sub-heading | Fraunces | 44px | 650 | #1d1611 | line-height 1.12, letter-spacing -0.015em |
| Body text | Hanken Grotesk | 22px | 400 | #5b4d40 | line-height 1.45 |
| Eyebrow / labels | IBM Plex Mono | 18px | 600 | #5b4d40 | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | IBM Plex Mono | 18px | 500 | #f3e9d8 | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #f4ecdd;
  --surface: #fffaf0;
  --surface-2: #eadfc9;
  --ink: #1d1611;
  --ink-2: #5b4d40;
  --ink-3: #9a8a77;
  --accent: #c8381a;
  --accent-ink: #fffaf0;
  --accent-on-dark: #ff8a63;
  --good: #2e7d4f;
  --bad: #b3261e;
  --warn: #a86300;
  --letterbox: #1d1611;
  /* code panels */
  --code-bg: #1f1812;
  --code-fg: #f3e9d8;
  --code-dim: #8d7d68;
  --tok-keyword: #ff9d7a;
  --tok-string: #b5d98a;
  --tok-fn: #f0c36a;
  --tok-tag: #ff8a63;
  --tok-attr: #f0c36a;
  --tok-num: #e9b872;
  --tok-punct: #a8967e;
  --tok-class: #f0c36a;
  /* shape and motion */
  --card-r: 14px;
  --pill-r: 999px;
  --tag-r: 8px;
  --shadow-1: 0 1px 1px rgba(16, 18, 20, .03), 0 2px 6px rgba(16, 18, 20, .04), 0 14px 32px -12px rgba(16, 18, 20, .12);
  --shadow-2: 0 1px 1px rgba(16, 18, 20, .04), 0 8px 18px rgba(16, 18, 20, .06), 0 40px 80px -32px rgba(16, 18, 20, .28);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --gold #d99a00. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #f4ecdd 73% · #fffaf0 16.2% · #17100b 3.5% · #1d1611 2.1% · #ffffff 1.9% · #fbfaf7 0.9%.
**Text** (share of characters): #5b4d40 48.8% · #1d1611 28.3% · #9a8a77 7% · #f4ecdd 6% · #c8381a 3.3% · #f4ecdd/75% 0.9%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 14px, 12px, 10px.
- Shadows (most used): `#101214/3% 0px 1px 1px 0px, #101214/4% 0px 2px 6px 0px, #101214/12% 0px 14px 32px -12px` and `#101214/4% 0px 1px 1px 0px, #101214/6% 0px 8px 18px 0px, #101214/28% 0px 40px 80px -32px`.
- Borders (most used): 5px solid #c8381a · 2px solid #1a5fd0 · 5px solid #b3261e.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: tick.

## 7. Identity — what makes it recognisable

**Concept:** An accountant’s ledger: "Who wins?" — the cascade as a scoreboard. Warm, old-paper, a little playful.

- Cream ledger paper with horizontal ruled lines and a red vertical margin line on the left.
- Elegant high-contrast serif titles (Fraunces) in near-black; a red question mark or word in the title is the accent.
- Hanken Grotesk body, IBM Plex Mono labels; red accent; cards are white with tiny radius and a soft shadow; dark brown code panels.
- Scoreboard objects: flip-clock digit tiles (red / black / black) that show specificity like "1 · 2 · 0".

**Cover:** Two-line serif title "Who / wins?" with a red question mark, lead paragraph, meta grid (Theme · Problem · Tool · Length). Right: a tilted white card "SPECIFICITY OF #order .btn:hover" with three big flip-digit tiles (IDs / classes / types).

**Imagery:** 0 images, 28 SVG drawings and icons; dark slides: 1 of 22.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("H/06") and the lecture phases as a small mono rail (Q&A · Recap · Problem · Cascade · Specificity · Inheritance · Summary); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS / Lecture 06 / Cascade, specificity, inheritance"); on the right ‹ › buttons and a counter "07 / 22". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 6 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| concept | 6 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| quiz | 1 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Recap → Problem → Cascade → Specificity → Inheritance → Summary.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | Who Wins? |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Recap | code | Recap: H/05 in 60 seconds |
| 05 | Problem | live-demo | The stubborn button |
| 06 | Cascade | concept | The cascade asks three questions |
| 07 | Cascade | concept | Equal weight: the last rule wins |
| 08 | Specificity | concept | The specificity score |
| 09 | Specificity | live-demo | Specificity duel |
| 10 | Specificity | quiz | Quiz: who wins? |
| 11 | Specificity | concept | The ladder of power |
| 12 | Specificity | live-demo | Lab: make the price green |
| 13 | Specificity | concept | Read the strikethrough |
| 14 | Specificity | classwork | Classwork 1 · Fix the page |
| 15 | Inheritance | live-demo | Inheritance |
| 16 | Inheritance | live-demo | Sort: inherits or not? |
| 17 | Inheritance | live-demo | inherit, initial, unset |
| 18 | Inheritance | concept | Predictable CSS habits |
| 19 | Inheritance | classwork | Classwork 2 · Debug a real site |
| 20 | Summary | flip-cards | Summary |
| 21 | Summary | homework | Homework |
| 22 | outro | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 65 buttons, 2 inputs and sliders, 2 quizzes, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- Same weight? Position decides — two rules with checkboxes, a "swap the two rules" button and a live result card.
- Debug lab — five possible fixes (A–E) for a CSS bug; clicking one applies it to a live result card and tells the truth.
- Two quick battles — two code panels, each with three answer rows (predict, then click).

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
