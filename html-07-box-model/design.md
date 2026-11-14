# Design brief · “Everything Is a Box” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Everything Is a Box** (H/07, 23 slides, IT Step). Everything below section 1 was measured from the real deck.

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
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Everything Is a Box”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (DevTools at night: "Everything is a box." A dark blueprint where the box model glows). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #061a1e). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 23 slides for 2 hours, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@300..900&family=Figtree:ital,wght@0,400..800;1,400..700&family=Fira+Code:wght@400..700&display=swap">
```

```css
  --f-display: "Unbounded", "Segoe UI", system-ui, sans-serif;
  --f-body: "Figtree", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Fira Code", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Unbounded | 107.5px | 800 | #e9f7f1 | line-height 0.92, letter-spacing -0.06em; the biggest text in the deck |
| Slide title | Unbounded | 68px | 700 | #e9f7f1 | line-height 1.04, letter-spacing -0.045em |
| Statement title | Unbounded | 96px | 700 | #e9f7f1 | line-height 1.02, letter-spacing -0.04em; problem and section slides |
| Sub-heading | Unbounded | 30px | 700 | #e9f7f1 | line-height 1.1, letter-spacing -0.045em |
| Body text | Figtree | 22px | 400 | #e9f7f1/74% | line-height 1.42 |
| Eyebrow / labels | Fira Code | 18px | 600 | #e9f7f1/74% | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | Fira Code | 18.9px | 400 | #e9f7f1/74% | line-height 1.45; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #0d2b31;
  --surface: #133a43;
  --surface-2: #1b4b57;
  --ink: #e9f7f1;
  --ink-2: rgba(233, 247, 241, .74);
  --ink-3: rgba(233, 247, 241, .48);
  --accent: #c6f432;
  --accent-ink: #0d2b31;
  --accent-on-dark: #c6f432;
  --good: #5be3a0;
  --bad: #ff7a6b;
  --warn: #ffc65a;
  --letterbox: #061a1e;
  /* code panels */
  --code-bg: #071d22;
  --code-fg: #e4f5ee;
  --code-dim: #5f8a8f;
  --tok-keyword: #c6f432;
  --tok-string: #ffc65a;
  --tok-fn: #7fe0d0;
  --tok-tag: #7fe0d0;
  --tok-attr: #ffc65a;
  --tok-num: #ff8a7a;
  --tok-punct: #7da3a6;
  --tok-class: #ffc65a;
  /* shape and motion */
  --card-r: 4px;
  --pill-r: 999px;
  --tag-r: 4px;
  --shadow-1: 0 1px 1px rgba(16, 18, 20, .03), 0 2px 6px rgba(16, 18, 20, .04), 0 14px 32px -12px rgba(16, 18, 20, .12);
  --shadow-2: 0 1px 1px rgba(16, 18, 20, .04), 0 8px 18px rgba(16, 18, 20, .06), 0 40px 80px -32px rgba(16, 18, 20, .28);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --coral #ff8a7a · --bm-margin #f6b26b · --bm-border #fbe08b · --bm-padding #b9d78a · --bm-content #87b9c9.

Measured use — **backgrounds** (share of painted area): #0d2b31 70.5% · #133a43 11.3% · #ffffff 5.4% · #04161a 3.2% · #071d22 2.1% · #c6f432 1.7%.
**Text** (share of characters): #e9f7f1/74% 43.5% · #e9f7f1 25.2% · #e9f7f1/48% 10.8% · #c6f432 6.7% · #0d2b31 5.3% · #e4f5ee 1.6%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 4px, 14px, 16px.
- Shadows (most used): `#e9f7f1/12% 0px 0px 0px 1px inset` and `#e9f7f1/20% 0px 0px 0px 1px inset`.
- Borders (most used): 4px solid #c6f432 · 2px solid #c6f432 · 4px solid #ff8a7a.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: breathe.

## 7. Identity — what makes it recognisable

**Concept:** DevTools at night: "Everything is a box." A dark blueprint where the box model glows.

- Deep teal-green dark background with a fine blueprint grid; text in off-white.
- Wide, rounded display font (Unbounded) for titles, with one word in acid lime; Figtree body; Fira Code for code and labels.
- Lime-yellow accent; the box model uses the real DevTools colours (orange margin, yellow border, green padding, blue content).
- Cards are dark panels with a thin coloured top border (salmon, lime, yellow…) per unit or concept.

**Cover:** Two-line wide title with "box." in lime, lead paragraph, meta grid (Theme · Problem · Tool · Length). Right: a glowing box-model diagram (margin/border/padding/content layers) with a lime formula underneath ("width: 320px + 2 × (…)").

**Imagery:** 0 images, 27 SVG drawings and icons; dark slides: 1 of 23.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("H/07") and the lecture phases as a small mono rail (Q&A · Recap · Problem · Box model · Units · DevTools · Summary); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS / Lecture 07 / Box model, units, DevTools"); on the right ‹ › buttons and a counter "07 / 23". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 8 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| concept | 4 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| code | 2 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| quiz | 1 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Recap → Problem → Box model → Units → DevTools → Summary.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | Everything Is a Box |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Recap | code | Recap: H/06 in 60 seconds |
| 05 | Problem | live-demo | The growing box |
| 06 | Box model | concept | Everything is a box |
| 07 | Box model | concept | The four layers |
| 08 | Box model | live-demo | Box playground |
| 09 | Box model | code | box-sizing: border-box |
| 10 | Box model | live-demo | Margins collapse |
| 11 | Box model | quiz | Quiz: how wide? |
| 12 | Box model | classwork | Classwork 1 · Measure a card |
| 13 | Units | concept | Units |
| 14 | Units | live-demo | Unit lab |
| 15 | Units | live-demo | em compounds, rem does not |
| 16 | Units | live-demo | Pick the unit |
| 17 | Units | live-demo | Why rem is kind |
| 18 | DevTools | live-demo | DevTools tour |
| 19 | DevTools | concept | Sideways scroll lab |
| 20 | DevTools | classwork | Classwork 2 · Inspect and rebuild |
| 21 | Summary | flip-cards | Summary |
| 22 | Summary | homework | Homework |
| 23 | outro | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 58 buttons, 7 inputs and sliders, 2 quizzes, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- Four layers — the nested box diagram next to four legend cards (Content, Padding, Border, Margin) in the matching colours.
- Six units — a 3×2 grid of unit cards (px, %, em, rem, vw, vh) with coloured top borders and "relative to" lines.
- How wide is the box? — two code panels (content-box vs border-box) with three numeric answers each.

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
