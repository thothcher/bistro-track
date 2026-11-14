# Design brief · “Courier” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Courier** (Angular, 33 slides, IT Step). Everything below section 1 was measured from the real deck.

## 1. Your lecture — fill this in

```text
LECTURE TOPIC:
COURSE AND NUMBER:
AUDIENCE:
LENGTH:               2 h, one break
SLIDE LANGUAGE:       English
KEY POINTS (3–6):
RUNNING EXAMPLE:
TWO PROBLEMS TO SOLVE:
```

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: one small project used on every slide). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Courier”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Courier" — the component shows the data, a service asks for it, HttpClient carries the request. A logistics line). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #0e1713). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 33 slides for 2 h, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Azeret+Mono:wght@400..600&family=Epilogue:wght@400..900&family=Figtree:wght@400..800&display=swap">
```

```css
  --f-display: "Epilogue", "Segoe UI", system-ui, sans-serif;
  --f-body: "Figtree", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Azeret Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Epilogue | 200px | 800 | #16241e | line-height 0.9, letter-spacing -0.035em; the biggest text in the deck |
| Slide title | Epilogue | 64px | 760 | #16241e | line-height 1.02, letter-spacing -0.02em |
| Statement title | Epilogue | 96px | 760 | #16241e | line-height 0.96, letter-spacing -0.02em; problem and section slides |
| Sub-heading | Epilogue | 30px | 800 | #16241e | line-height 1.15 |
| Body text | Figtree | 24px | 500 | #16241e | line-height 1.4 |
| Eyebrow / labels | Azeret Mono | 18px | 600 | #4b5b53 | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | Azeret Mono | 15px | 500 | #e9f2ec | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #f5f2ea;
  --surface: #ffffff;
  --surface-2: #ebe6d9;
  --ink: #16241e;
  --ink-2: #4b5b53;
  --ink-3: #8a9891;
  --line: #d8d2c2;
  --accent: #1d7a57;
  --accent-ink: #ffffff;
  --accent-on-dark: #f2c04f;
  --good: #1d7a57;
  --bad: #c63d2f;
  --warn: #b9770e;
  --letterbox: #0e1713;
  /* code panels */
  --code-bg: #14201b;
  --code-fg: #e9f2ec;
  --code-dim: #7d9288;
  --tok-keyword: #8fd3b4;
  --tok-string: #f5c86b;
  --tok-fn: #9ec7ff;
  --tok-tag: #8fd3b4;
  --tok-attr: #f5c86b;
  --tok-num: #ffab8c;
  --tok-punct: #8fa39a;
  --tok-class: #9ec7ff;
  /* shape and motion */
  --card-r: 10px;
  --pill-r: 999px;
  --tag-r: 6px;
  --btn-r: 8px;
  --code-r: 12px;
  --shadow-1: 0 1px 1px rgba(22, 36, 30, .05), 0 2px 8px rgba(22, 36, 30, .06), 0 16px 30px -20px rgba(22, 36, 30, .28);
  --shadow-2: 0 2px 6px rgba(22, 36, 30, .06), 0 30px 60px -30px rgba(22, 36, 30, .4);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --in #1d7a57 · --out #2a5fa5 · --two #1d7a57 · --sig #7a4fc2 · --dir #b9770e · --cmp #2a5fa5 · --flow #1d7a57 · --field #fbfaf6.

Measured use — **backgrounds** (share of painted area): #f5f2ea 76.3% · #ffffff 14.8% · #14201b 5.9% · #e6f4ee 1.1% · #16241e/7% 0.4% · #ebe6d9 0.3%.
**Text** (share of characters): #16241e 35.8% · #4b5b53 25.3% · #e9f2ec 16.1% · #1d7a57 4.2% · #f5c86b 2.5% · #9ec7ff 2.4%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 10px, 5px, 8px.
- Shadows (most used): `#16241e/5% 0px 1px 1px 0px, #16241e/6% 0px 2px 8px 0px, #16241e/28% 0px 16px 30px -20px` and `#16241e/5% 0px 1px 1px 0px, #16241e/6% 0px 2px 8px 0px, #16241e/28% 0px 16px 30px -20px, #f2c04f 6px 0px 0px 0px inset`.
- Borders (most used): 1px solid #d8d2c2 · 1px solid #1d7a57 · 3px solid #2a5fa5.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: crRide, crShim, crIn.

## 7. Identity — what makes it recognisable

**Concept:** "Courier" — the component shows the data, a service asks for it, HttpClient carries the request. A logistics line.

- Warm beige background with thin vertical lines; very heavy display titles (Epilogue) in deep green; Figtree body; Azeret Mono labels.
- Green tag labels; white cards with a gold left border for side notes; dark green code panels with a file tab.
- A pipeline drawing: Database → Server → HttpClient → Service → Screen as icon circles on a dashed line with a moving packet.

**Cover:** Huge title "Courier" with a lecture tag, a lead paragraph and meta (Theme · Angular · Length) on the right; across the bottom the five-stop pipeline with icons.

**Imagery:** 0 images, 49 SVG drawings and icons; dark slides: 1 of 33.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("NG/HTTP") and the lecture phases as a small mono rail (Intro · Q&A · Recap · Problem · First look · Classwork · Deep dive · Summary · Homework · AI lab); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Angular / Services and HttpClient"); on the right ‹ › buttons and a counter "07 / 33". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (6×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 9 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| code | 8 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| concept | 3 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| summary | 3 | Summary: rows of problem → tool, one line each. |
| questions | 2 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| classwork | 1 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| quiz | 1 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| mistakes | 1 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Intro → Q&A → Recap → Problem → First look → Classwork → Deep dive → Summary → Homework → AI lab.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Intro | cover | Courier |
| 02 | Intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Recap | code | A component owns its data |
| 05 | Recap | code | A service is a class that components share |
| 06 | Problem | live-demo | The shop's data is in the file |
| 07 | Problem | concept | What would we need? |
| 08 | First look | live-demo | Browser, server, database |
| 09 | First look | code | A request is text: a line, headers, an answer |
| 10 | First look | code | Set up HttpClient once |
| 11 | First look | code | A service asks the question |
| 12 | First look | live-demo | The screen while it waits |
| 13 | First look | live-demo | Nothing is sent until someone subscribes |
| 14 | Classwork | classwork | Classwork: move the list into a service |
| 15 | Deep dive | concept | Part 2: the controls ask the server |
| 16 | Deep dive | live-demo | Typed data is a promise, not a check |
| 17 | Deep dive | code | The pipeline in one place |
| 18 | Deep dive | live-demo | Every control changes the request |
| 19 | Deep dive | live-demo | Build the URL with HttpParams, not with + |
| 20 | Deep dive | live-demo | Two answers race; the last to arrive wins |
| 21 | Deep dive | quiz | Quick check: which operator? |
| 22 | Deep dive | summary | Real site: how many requests does a search box send? |
| 23 | Deep dive | live-demo | Four states on the screen |
| 24 | Deep dive | mistakes | Mistakes I see every year |
| 25 | Deep dive | code | CORS: the server decides who may read |
| 26 | Summary | summary | Every hop from the database to the screen |
| 27 | Summary | flip-cards | What does this do? |
| 28 | Summary | questions | Exit question |
| 29 | Homework | homework | Homework: a catalog from the API |
| 30 | AI lab | concept | AI lab: today in one prompt |
| 31 | AI lab | summary | AI lab: the prompt |
| 32 | AI lab | code | AI lab: review what came back |
| 33 | Homework | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 38 buttons, 2 inputs and sliders, 1 quiz, 1 timer, 4 click-to-reveal answers, 6 flip cards. Its signature demos:

- Every control changes the request — a search box, a category select and paging; the request URL and the answer list update live.
- Set up HttpClient once — code panels with the key line highlighted and three note cards.
- What would we need? — chips, the answer chip in solid green.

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
