# Design brief · “Le goûteur” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Le goûteur** (L37 · syllabus L39, 48 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “115 tests, and a robot that runs them”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Le goûteur”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Le goûteur" — the taster who checks every dish before it leaves the kitchen. A lab test report: precise, square, signed). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #050b08). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 48 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Serif:ital,wght@1,500;1,600&display=swap">
```

```css
  --f-display: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
  --f-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "IBM Plex Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | IBM Plex Sans | 178px | 700 | #0d1b16 | line-height 0.86, letter-spacing -0.028em; the biggest text in the deck |
| Slide title | IBM Plex Sans | 70px | 700 | #0d1b16 | line-height 1, letter-spacing -0.028em |
| Statement title | IBM Plex Sans | 100px | 700 | #0d1b16 | line-height 0.94, letter-spacing -0.028em; problem and section slides |
| Sub-heading | IBM Plex Sans | 26px | 700 | #0d1b16 | line-height 1.2 |
| Body text | IBM Plex Sans | 16px | 400 | #0d1b16 |  |
| Eyebrow / labels | IBM Plex Mono | 18px | 500 | #3b4f46 | line-height 1.2, letter-spacing 0.14em, UPPERCASE; above every title, often with a section code |
| Code | IBM Plex Mono | 18px | 500 | #e4f3ea | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #f0f4ec;
  --surface: #ffffff;
  --surface-2: #e2eadd;
  --ink: #0d1b16;
  --ink-2: #3b4f46;
  --ink-3: #7b8e84;
  --line: #b9c8bd;
  --accent: #0d1b16;
  --accent-ink: #f6fff9;
  --accent-on-dark: #5cf0a2;
  --good: #0a7d4a;
  --bad: #d0291d;
  --warn: #a76a00;
  --letterbox: #050b08;
  --on-dark: #e4f3ea;
  --dark-surface: #11231b;
  /* code panels */
  --code-bg: #0b1612;
  --code-fg: #e4f3ea;
  --code-dim: #6f877b;
  --tok-keyword: #ff8f9d;
  --tok-string: #a6f0b5;
  --tok-fn: #ffe14d;
  --tok-tag: #7fe5d5;
  --tok-attr: #ffc27a;
  --tok-num: #ffa96b;
  --tok-punct: #8aa397;
  --tok-class: #ffe14d;
  /* shape and motion */
  --card-r: 0px;
  --pill-r: 2px;
  --tag-r: 0px;
  --btn-r: 2px;
  --shadow-1: 0 0 0 1.5px rgba(13, 27, 22, .9), 4px 4px 0 rgba(13, 27, 22, .16);
  --shadow-2: 0 0 0 1.5px rgba(13, 27, 22, .95), 8px 8px 0 rgba(13, 27, 22, .2);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #0d1b16 · --wine-deep #000000 · --night #09140f · --brass #7c5f00 · --brass-soft #ffe14d · --sky #1f5fbf · --gold #ffe14d · --gold-2 #ffd21a · --gold-soft #fff3a8 · --accent-wash #fff3a8. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #f0f4ec 67.4% · #ffffff 14.6% · #0b1612 7.1% · #09140f 6.1% · #0d1b16 1.1% · #e2eadd 0.9%.
**Text** (share of characters): #0d1b16 26.3% · #3b4f46 26.2% · #e4f3ea 16% · #7b8e84 7% · #6f877b 5.3% · #f6fff9 3.7%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 2px, 50%, 0px 0px 40px 40px.
- Shadows (most used): `#0d1b16/90% 0px 0px 0px 1.5px, #0d1b16/16% 4px 4px 0px 0px` and `#b9c8bd 0px 0px 0px 1.5px inset`.
- Borders (most used): 6px solid #0d1b16 · 3px solid #0d1b16 · 1px solid #1f2328.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: bkrslosh, bkrbub, dialsk, prsspin.

## 7. Identity — what makes it recognisable

**Concept:** "Le goûteur" — the taster who checks every dish before it leaves the kitchen. A lab test report: precise, square, signed.

- Pale green-grey graph paper with crop marks in the corners; titles in IBM Plex Sans bold, near-black; IBM Plex Serif italic "Bonjour!".
- IBM Plex Mono labels; a yellow highlighter stroke behind a key word of the title; black tag labels.
- Square boxes with 1px dark borders; a paper test report card with a green "PASS" rubber stamp; checklists with green ✓.

**Cover:** "Bonjour!" (serif italic), lecture tag, a big two-line title with a yellow highlighter under the second word, lead, meta grid. Right: a tilted "TEST REPORT" card (specimen, method, files, tests, duration, checked by) with a green PASS stamp.

**Imagery:** 0 images, 72 SVG drawings and icons; dark slides: 4 of 48.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L37") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L37 · Testing React"); on the right ‹ › buttons and a counter "07 / 48". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (12×), draw (5×), left (5×), curtain (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 17 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| recipe | 5 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| concept | 3 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| summary | 3 | Summary: rows of problem → tool, one line each. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| diagram | 1 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| mistakes | 1 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| quiz | 1 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Le goûteur |
| 02 | Hello | route | Today's menu |
| 03 | Hello | concept | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | homework | Homework: show your v1.0 |
| 07 | Problem 1 | statement-dark | It worked yesterday |
| 08 | Problem 1 | live-demo | Release day: check it by hand |
| 09 | Problem 1 | what-would-we-need | What would we need? |
| 10 | Solution 1 | recipe | A test is a tiny experiment |
| 11 | Solution 1 | live-demo | Put the test in order |
| 12 | Solution 1 | live-demo | Why Vitest? |
| 13 | Solution 1 | recipe | Recipe: set it up |
| 14 | Solution 1 | live-demo | Break it on purpose |
| 15 | Solution 1 | live-demo | Reading a failing test |
| 16 | Solution 1 | live-demo | Find things like a guest |
| 17 | Solution 1 | live-demo | Query playground |
| 18 | Solution 1 | summary | Three real login pages, measured today |
| 19 | Solution 1 | live-demo | Predict, then run |
| 20 | Solution 1 | live-demo | The waiting game |
| 21 | Solution 1 | recipe | Recipe: test a form like a guest |
| 22 | Classwork 1 | classwork | Classwork 1: the first tests of your shop |
| 23 | Break | break (dark) | Pause café |
| 24 | Problem 2 | statement-dark | Whose kitchen is this? |
| 25 | Problem 2 | live-demo | Run the tests against the real kitchen |
| 26 | Problem 2 | what-would-we-need | What would we need? |
| 27 | Solution 2 | diagram | A fake kitchen inside the test |
| 28 | Solution 2 | recipe | Recipe: the fake kitchen |
| 29 | Solution 2 | live-demo | The server dial |
| 30 | Solution 2 | live-demo | Passes alone, fails together |
| 31 | Solution 2 | live-demo | Move the clock yourself |
| 32 | Solution 2 | live-demo | The keyboard test, now automatic |
| 33 | Solution 2 | code | jsdom is not a browser |
| 34 | Solution 2 | live-demo | What the tests never touch |
| 35 | Solution 2 | recipe | A robot on every pull request |
| 36 | Solution 2 | live-demo | Push a commit, watch the checks |
| 37 | Solution 2 | live-demo | What do real projects check? |
| 38 | Solution 2 | mistakes | Mistakes of the second half |
| 39 | Solution 2 | quiz | Green here, red on the robot |
| 40 | Classwork 2 · AI | classwork | Classwork 2 with AI: tests for your shop |
| 41 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 42 | Masterclass | concept | Run it, then check it |
| 43 | Masterclass | ai-prompt | The short version |
| 44 | Wrap-up | summary | Two problems, two answers |
| 45 | Wrap-up | flip-cards | What does this do? |
| 46 | Wrap-up | homework | Homework: v1.1 |
| 47 | Wrap-up | summary | Eleven lectures, one restaurant |
| 48 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 132 buttons, 13 inputs and sliders, 1 quiz, 2 timers, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- Break it on purpose — plant a bug from a list; the live test list turns red or stays green (11 / 11).
- Release day — pick Monday’s change, check the shop by hand against the clock, then run 115 tests.
- What would we need? — outlined chips, the answer chip solid black.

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
