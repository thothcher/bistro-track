# Design brief · “Vanilla JS → React” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Vanilla JS → React** (Syllabus L28, 42 slides, IT Step). Everything below section 1 was measured from the real deck.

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
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Vanilla JS → React”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (A hero’s journey from vanilla JS to React ("Ordinary world → Call → Mentor → Trials → Ordeal → Return"). A modern product-keynote look). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #f6f7f9). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 42 slides for two hours).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

Fonts: FiraGO (Latin + Georgian) and JetBrains Mono, self-hosted with @fontsource. FiraGO is not on Google Fonts: use Fira Sans from Google Fonts, or FiraGO from the jsDelivr copy of @fontsource/firago when the slides are in Georgian.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | FiraGO | 100px (5.2cqw) | 700 | #0b1b3a | line-height 1.02, letter-spacing -0.025em; the JS and React logos sit inline with the words |
| Statement title | FiraGO | 182px (9.5cqw) | 700 | #f6f7f9 on navy | line-height 0.92, letter-spacing -0.035em; the "mentor" opener |
| Slide title | FiraGO | 46px (2.4cqw) | 600 | #0b1b3a | line-height 1.12, letter-spacing -0.01em |
| Lead / body | FiraGO | 28px (1.45cqw) | 400 | #5b6577 | line-height 1.45 |
| Kicker / labels | JetBrains Mono | 14px (0.72cqw) | 500 | #a4483a | letter-spacing 0.14em, UPPERCASE |
| Code | JetBrains Mono | 18px (0.92cqw) | 400 | #e7edf8 on #0f1e3b | line-height 1.6; editor panels with a tab bar |

## 5. Colours

```css
:root {
  --bg: #f6f7f9;
  --surface: #fff;
  --ink: #0b1b3a;
  --accent: #a4483a;


}
```

More named colours of this deck: --navy #0b1b3a · --muted #5b6577 · --faint #8a93a3 · --hair #0b1b3a24 · --hair-strong #0b1b3a47 · --accent-soft #a4483a1a · --paper #f1f4f9 · --sec #b8332a.

Measured use — **backgrounds** (share of painted area): #f1f4f9 67.4% · #0f1e3b 15.2% · #ffffff 13.9% · #0b1730 1.6% · #3178c6 1.4% · #3178c6/12% 0.4%.
**Text** (share of characters): #5b6577 31.6% · #0b1b3a 25.8% · #4e596c 7.9% · #e7edf8 6.9% · #8fd3ff 3.9% · #c4a7ff 3.4%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): square corners.
- Shadows (most used): `#0b1b3a/5% 0px 1px 2px 0px, #0b1b3a/24% 0px 10.08px 23.04px -10.08px` and `#0b1b3a/6% 0px 2px 4px 0px, #0b1b3a/34% 0px 17.28px 36px -14.4px`.
- Slide content area: padding 69px 58px 67px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: ln-flash, ln-flash-soft, rise, pulse, fade, enter, render-ring, tr-new, tr-text, pop-up, nudge, quiz-shake, spin, fc-zoom.

## 7. Identity — what makes it recognisable

**Concept:** A hero’s journey from vanilla JS to React ("Ordinary world → Call → Mentor → Trials → Ordeal → Return"). A modern product-keynote look.

- Light paper background with a faint dot grid and soft coloured glows; navy ink; red and blue accents; FiraGO for everything, JetBrains Mono for code and labels.
- Each slide has a small stage label at top left ("04 / MENTOR") and a counter "13 / 42" at bottom right; a thin progress line.
- Real logos (JS, React, TypeScript) as small square tiles; dark navy code editors with a tab bar.
- Quiz slides switch to a deep-navy background with four big coloured answer tiles (blue, orange, green, red, letters A–D) like a game show.

**Cover:** Split layout: left half text ("Vanilla JS → React" with the JS and React logos, a lead line, three small time chips: Theory ~80 min · Break 10 min · Practice ~45 min); right half a full-height black-and-white architecture photo.

**Imagery:** one full-height black-and-white architecture photo on the cover; logos, editors and diagrams drawn in HTML/SVG; dark slides: 0 of 42.

## 8. Slide frame and controls

- One slide is on screen at a time; it fades in and the previous one fades out (about 450 ms).
- Top left: a stage label in the mono font ("04 / MENTOR"); bottom right: a counter "13 / 42"; a thin progress line along the top edge in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp / Shift+Space = back · Home / End · F fullscreen · S presenter window (current, next, notes, timer) · Shift+S notes on the same screen · B coffee break (10:00 countdown) · ? help · 1–4 answer a quiz.
- A slide can have steps: next shows the next part of the same slide before moving on; back hides it again.
- The URL hash keeps the slide number (#/12), so a reload stays on the same slide.
- Typing or clicking inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 15 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| code | 10 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| concept | 8 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| quiz | 5 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| cover | 1 | Title slide — see section 7, "Cover". |
| statement-dark | 1 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: ORDINARY WORLD → CALL → REFUSAL → MENTOR → THRESHOLD → TRIALS → ORDEAL → RETURN.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | ORDINARY WORLD | cover | Vanilla JS → React |
| 02 | ORDINARY WORLD | concept | You can already build this |
| 03 | ORDINARY WORLD | code | What you already know |
| 04 | CALL | concept | The task: a new page and a link in the header |
| 05 | REFUSAL | live-demo | 10 files, the same header |
| 06 | REFUSAL | code | Where it goes wrong |
| 07 | REFUSAL | quiz | Quiz: how many files? |
| 08 | REFUSAL | code | We tried with JS: our own mini-framework |
| 09 | MENTOR | statement-dark | The mentor: React |
| 10 | MENTOR | concept | Where React came from |
| 11 | MENTOR | code | Idea 1 — components |
| 12 | MENTOR | code | Idea 2 — a single source of truth |
| 13 | MENTOR | live-demo | Idea 3 — declarative UI |
| 14 | MENTOR | code | Idea 4 — routing (SPA) |
| 15 | MENTOR | concept | The framework map |
| 16 | THRESHOLD | code | The same task — in React |
| 17 | THRESHOLD | live-demo | 10 files vs 1 file |
| 18 | TRIALS | live-demo | JSX — JavaScript XML |
| 19 | TRIALS | live-demo | JSX in a real component — our Header |
| 20 | TRIALS | live-demo | How React thinks — animated |
| 21 | TRIALS | code | Trial 1 — repeating UI |
| 22 | TRIALS | quiz | Quiz: props |
| 23 | TRIALS | live-demo | Trial 2 — state |
| 24 | TRIALS | quiz | Quiz: state |
| 25 | TRIALS | code | Trial 3 — API data |
| 26 | TRIALS | quiz | Quiz: key |
| 27 | TRIALS | live-demo | Trial 4 — only what changed |
| 28 | TRIALS | live-demo | Trial 5 — safe by default |
| 29 | TRIALS | live-demo | Trial 6 — event listeners: who cleans up? |
| 30 | TRIALS | quiz | Quiz: reconciliation |
| 31 | TRIALS | concept | Why React — the summary |
| 32 | ORDEAL | live-demo | Spot the bug |
| 33 | ORDEAL | live-demo | TypeScript — JavaScript that checks itself |
| 34 | ORDEAL | live-demo | Data on its way — JavaScript vs TypeScript |
| 35 | RETURN | concept | Where is the HTML built? — CSR · SSR · SSG · ISR |
| 36 | RETURN | live-demo | Rendering — animated |
| 37 | RETURN | concept | What you can do now |
| 38 | RETURN | live-demo | Vocabulary — flashcards |
| 39 | RETURN | concept | Start your own React app |
| 40 | RETURN | code | Your task — Trattoria Lite |
| 41 | RETURN | closing | Thank you |

## 11. Demos — the heart of the deck

The original has 15 live demos and 5 quizzes. Its signature demos:

- Imperative vs declarative — two mini shops side by side with a shared cart counter; one shows the DOM operations you write, the other React’s description.
- TypeScript — an editor mock with typed props and five "why" cards on the right.
- Game-show quizzes — four coloured tiles, keys 1–4.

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
