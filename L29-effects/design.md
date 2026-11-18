# Design brief · “The market” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **The market** (L29 · syllabus L31 (first version), 47 slides, IT Step). Everything below section 1 was measured from the real deck.

## 1. Your lecture — fill this in

```text
LECTURE TOPIC:
COURSE AND NUMBER:
AUDIENCE:
LENGTH:               2 hours · one break
SLIDE LANGUAGE:       English
KEY POINTS (3–6):
RUNNING EXAMPLE:
TWO PROBLEMS TO SOLVE:
```

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “The real menu from the API”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “The market”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("The market" — market first: the menu bends to what the morning market has. Fresh green, polaroids, handwriting). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #0a1410). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 47 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Caveat:wght@500..700&family=Red+Hat+Mono:wght@400..700&display=swap">
```

```css
  --f-display: "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif;
  --f-body: "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Red Hat Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Bricolage Grotesque | 180px | 800 | #2a6b43 | line-height 0.92, letter-spacing -0.028em; the biggest text in the deck |
| Slide title | Bricolage Grotesque | 52px | 800 | #1c2d21 | line-height 1.02, letter-spacing -0.028em |
| Statement title | Bricolage Grotesque | 80px | 800 | #1c2d21 | line-height 0.96, letter-spacing -0.028em; problem and section slides |
| Sub-heading | Bricolage Grotesque | 26px | 800 | #1c2d21 | line-height 1.2 |
| Body text | Bricolage Grotesque | 22px | 400 | #4e644f | line-height 1.45 |
| Eyebrow / labels | Red Hat Mono | 18px | 500 | #4e644f | line-height 1.2, letter-spacing 0.12em, UPPERCASE; above every title, often with a section code |
| Code | Red Hat Mono | 18.1px | 400 | #4e644f | line-height 1.45; code text |

## 5. Colours

```css
:root {
  --bg: #edf1e5;
  --surface: #fcfef6;
  --surface-2: #dde6d0;
  --ink: #1c2d21;
  --ink-2: #4e644f;
  --ink-3: #8a9a87;
  --line: #cfdac0;
  --accent: #2a6b43;
  --accent-ink: #fcfef6;
  --accent-on-dark: #bde29a;
  --good: #2c8a4b;
  --bad: #c43a2c;
  --warn: #b0731a;
  --letterbox: #0a1410;
  --on-dark: #eef5e3;
  --dark-surface: #1a3a27;
  /* code panels */
  --code-bg: #fffdf1;
  --code-fg: #22331f;
  --code-dim: #7b8f76;
  --tok-keyword: #b6431a;
  --tok-string: #1f7a3f;
  --tok-fn: #1f5fa0;
  --tok-tag: #8f3a86;
  --tok-attr: #a0610a;
  --tok-num: #b3261e;
  --tok-punct: #66795f;
  --tok-class: #a0610a;
  /* shape and motion */
  --card-r: 6px;
  --pill-r: 8px;
  --tag-r: 6px;
  --btn-r: 8px;
  --code-r: 8px;
  --shadow-1: 0 1px 0 rgba(28, 45, 33, .06), 0 8px 20px -10px rgba(28, 45, 33, .25);
  --shadow-2: 0 1px 0 rgba(28, 45, 33, .08), 0 20px 40px -18px rgba(28, 45, 33, .34);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #2a6b43 · --wine-deep #1d5233 · --night #16291d · --brass #b5582a · --brass-soft #e6b27c · --sky #2a6a9e · --gold #f5c16b · --gold-2 #f5a65b · --gold-soft #fbdca9 · --accent-wash #f9ebb8. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #edf1e5 70% · #fcfef6 9.2% · #16291d 6.5% · #fffdf1 6.2% · #14281b 0.8% · #22402c 0.7%.
**Text** (share of characters): #4e644f 31.3% · #1c2d21 21.8% · #22331f 12.7% · #66795f 3.8% · #7b8f76 2.8% · #1f5fa0 2.5%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 4px, 8px, 4.4px.
- Shadows (most used): `#1c2d21/6% 0px 1px 0px 0px, #1c2d21/25% 0px 8px 20px -10px` and `#1c2d21/8% 0px 1px 0px 0px, #1c2d21/34% 0px 20px 40px -18px`.
- Borders (most used): 1px solid #d6dec4 · 1px solid #cfdac0 · 8px solid #ffffff.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l29sway, l29sway2, l29turn, l29in, pulse-bg, jr-pulse.

## 7. Identity — what makes it recognisable

**Concept:** "The market" — market first: the menu bends to what the morning market has. Fresh green, polaroids, handwriting.

- Warm off-white paper; dark market-green titles in a heavy grotesque (Bricolage Grotesque); Red Hat Mono labels; Caveat handwriting for photo captions.
- Tilted polaroid photos (coffee, a salad) with handwritten captions ("first coffee, 7 a.m.").
- A dark green chalkboard note card ("AT THE MARKET TODAY") listing the tools in mono; green tags; dark green console panels.

**Cover:** "Hello!" in orange handwriting, lecture tag, a two-line green title, lead, meta grid. Right: two tilted polaroids and the dark green chalkboard card under them.

**Imagery:** 13 images (13 local photos or screenshots), 83 SVG drawings and icons; dark slides: 4 of 47.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L29") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L29 · Effects and real data"); on the right ‹ › buttons and a counter "07 / 47". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (11×), left (5×), draw (2×), stage (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| concept | 7 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| live-demo | 6 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| recipe | 6 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| diagram | 4 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| summary | 2 | Summary: rows of problem → tool, one line each. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| quiz | 2 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | The market |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | homework | Homework: show your v0.2 |
| 07 | Problem 1 | statement-dark | The menu is a file |
| 08 | Problem 1 | concept | Our file and the real menu |
| 09 | Problem 1 | live-demo | How data reaches the screen |
| 10 | Problem 1 | live-demo | Where does the fetch go? |
| 11 | Problem 1 | live-demo | Fetch in the component body |
| 12 | Problem 1 | what-would-we-need | What would we need? |
| 13 | Solution 1 | concept | useEffect in one picture |
| 14 | Solution 1 | diagram | CORS and the proxy |
| 15 | Solution 1 | recipe | Recipe: the favourites come from the API |
| 16 | Solution 1 | concept | Every request has more than one ending |
| 17 | Solution 1 | concept | The dependency array |
| 18 | Solution 1 | diagram | The life of an effect |
| 19 | Solution 1 | summary | Why two requests? |
| 20 | Solution 1 | mistakes | When effects go wrong |
| 21 | Solution 1 | quiz | Which dependencies? |
| 22 | Classwork 1 | classwork | Classwork 1: products from DummyJSON |
| 23 | Break | break (dark) | Coffee break |
| 24 | Problem 2 | statement-dark | Faster than the kitchen |
| 25 | Problem 2 | live-demo | The race condition |
| 26 | Problem 2 | live-demo | Ten letters, ten requests |
| 27 | Problem 2 | what-would-we-need | What would we need now? |
| 28 | Solution 2 | recipe | Recipe: cancel the old request |
| 29 | Solution 2 | diagram | A custom hook |
| 30 | Solution 2 | recipe | Recipe: the useApi hook |
| 31 | Solution 2 | recipe | Recipe: the menu uses the hook |
| 32 | Solution 2 | live-demo | Recipe: a cart that survives F5 |
| 33 | Solution 2 | diagram | Debounce: wait until typing stops |
| 34 | Solution 2 | recipe | Recipe: useDebounce and the search |
| 35 | Solution 2 | recipe | useRef: a box React doesn't watch |
| 36 | Solution 2 | code | You might not need an effect |
| 37 | Solution 2 | concept | The page at the end of today |
| 38 | Solution 2 | mistakes | Hook mistakes |
| 39 | Solution 2 | quiz | Which one needs an effect? |
| 40 | Classwork 2 · AI | classwork | Classwork 2 with AI: search and a saved cart |
| 41 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 42 | Masterclass | concept | Run it, then check it |
| 43 | Masterclass | ai-prompt | The short version |
| 44 | Wrap-up | summary | Two problems, two tools |
| 45 | Wrap-up | flip-cards | What does this do? |
| 46 | Wrap-up | homework | Homework: v0.3 |
| 47 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 48 buttons, 1 input or slider, 2 quizzes, 2 timers, 6 click-to-reveal answers, 6 flip cards. Its signature demos:

- CORS: the server only talks to friends — a flow diagram browser → Vite dev server → API, a console error and the vite.config.ts fix.
- Ten letters, ten requests. Then 429 — a search box and a network console that counts requests per minute.
- Where does the fetch go? — three idea cards with code and a "TRY IT" button each.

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
