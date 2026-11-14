# Design brief · “Le passe” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Le passe** (L31 · syllabus L33, 49 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “One cart, one session, an FAQ”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Le passe”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Le passe" — the counter between kitchen and room; plates are put there once and every waiter picks up what they need. Night service). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #07040d). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 49 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Syne:wght@500..800&family=Manrope:ital,wght@0,400..800;1,500&family=Geist+Mono:wght@400..700&display=swap">
```

```css
  --f-display: "Syne", "Segoe UI", system-ui, sans-serif;
  --f-body: "Manrope", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Geist Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Syne | 150px | 700 | #ffffff | line-height 0.9, letter-spacing -0.035em; the biggest text in the deck |
| Slide title | Syne | 42px | 700 | #f5effc | line-height 1.1, letter-spacing -0.035em |
| Statement title | Syne | 62px | 700 | #f5effc | line-height 1.04, letter-spacing -0.035em; problem and section slides |
| Sub-heading | Manrope | 26px | 700 | #f5effc | line-height 1.2 |
| Body text | Manrope | 18px | 400 | #bbb2cb | line-height 1.4 |
| Eyebrow / labels | Geist Mono | 18px | 600 | #bbb2cb | line-height 1.2, letter-spacing 0.14em, UPPERCASE; above every title, often with a section code |
| Code | Geist Mono | 18.1px | 400 | #ffd8c2 | line-height 1.45; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #17131f;
  --surface: #221c2f;
  --surface-2: #2d2540;
  --ink: #f5effc;
  --ink-2: #bbb2cb;
  --ink-3: #8174a0;
  --line: rgba(255, 255, 255, .14);
  --accent: #d9577f;
  --accent-ink: #ffffff;
  --accent-on-dark: #f0a58a;
  --good: #62d6a0;
  --bad: #f27a89;
  --warn: #ffc14d;
  --letterbox: #07040d;
  --on-dark: #f5effc;
  --dark-surface: #221c2f;
  /* code panels */
  --code-bg: #100c18;
  --code-fg: #f1eafa;
  --code-dim: #8d80ab;
  --tok-keyword: #ff9ec0;
  --tok-string: #a8f0c6;
  --tok-fn: #ffd29a;
  --tok-tag: #8fe0ff;
  --tok-attr: #ffb48a;
  --tok-num: #ffa88e;
  --tok-punct: #9a8db3;
  --tok-class: #ffd29a;
  /* shape and motion */
  --card-r: 24px;
  --pill-r: 999px;
  --tag-r: 999px;
  --btn-r: 999px;
  --code-r: 22px;
  --shadow-1: 0 0 0 1px rgba(255, 255, 255, .08), 0 16px 32px -22px rgba(0, 0, 0, .75);
  --shadow-2: 0 0 0 1px rgba(255, 255, 255, .1), 0 30px 60px -30px rgba(0, 0, 0, .8);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #d9577f · --wine-deep #b43f64 · --night #0f0b17 · --brass #f0a58a · --brass-soft #f5c8b3 · --sky #7cb7ff · --gold #ffd29a · --gold-2 #ffb48a · --gold-soft #ffe3d0 · --accent-wash rgba(255, 180, 138, .13). (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #17131f 70.2% · #221c2f 9.8% · #100c18 8.5% · #0f0b17 6.2% · #d9577f 0.7% · #2d2540 0.6%.
**Text** (share of characters): #bbb2cb 28.5% · #f5effc 18.7% · #ffd8c2 8.9% · #f1eafa 7.8% · #8d80ab 4.2% · #9a8db3 3.9%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 999px, 24px, 8px, 20px.
- Shadows (most used): `#ffffff/8% 0px 0px 0px 1px, #000000/75% 0px 16px 32px -22px` and `#ffffff/10% 0px 0px 0px 1px, #000000/80% 0px 30px 60px -30px`.
- Borders (most used): 1px solid #ffffff/14% · 1px solid #ffffff/7% · 1px solid #ddd2bf.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l31float, l31bubble, l31in, rrflash, ticketIn.

## 7. Identity — what makes it recognisable

**Concept:** "Le passe" — the counter between kitchen and room; plates are put there once and every waiter picks up what they need. Night service.

- Dark plum-black background with a soft glow; wide display font (Syne) in off-white; Manrope body; Geist Mono labels.
- Peach-salmon accent pills for tags and the current phase; dark glassy cards with thin borders.
- An arched photo with floating labels (AuthContext, CartContext, useContext()) pointing at it.

**Cover:** "Bonjour!" in peach italic, lecture pill, a two-line white title, lead, meta grid. Right: an arched dessert photo with three floating context labels and a caption "one place for everyone".

**Imagery:** 18 images (18 local photos or screenshots), 109 SVG drawings and icons; dark slides: 4 of 49.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L31") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L31 · Context, useReducer, compound components"); on the right ‹ › buttons and a counter "07 / 49". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: draw (17×), pop (8×), left (5×), curtain (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| recipe | 10 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| live-demo | 5 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| quiz | 4 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| concept | 4 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| route | 3 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| diagram | 3 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| classwork | 3 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Le passe |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | code | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | quiz | Quiz 1 of 2: Three pages call useApi with the same path. … |
| 07 | Questions | quiz | Quiz 2 of 2: May lib/format.ts call useCart()? |
| 08 | Questions | homework | Homework: show your v0.4 |
| 09 | Problem 1 | statement-dark | Passed hand to hand |
| 10 | Problem 1 | live-demo | Follow the props |
| 11 | Problem 1 | what-would-we-need | What would we need? |
| 12 | Solution 1 | diagram | Hand to hand, or the pass |
| 13 | Solution 1 | concept | Context in three parts |
| 14 | Solution 1 | recipe | Recipe: the auth context |
| 15 | Solution 1 | recipe | Recipe: the auth provider |
| 16 | Solution 1 | recipe | Recipe: read the session anywhere |
| 17 | Solution 1 | live-demo | Who re-renders? |
| 18 | Solution 1 | diagram | Is context the right tool? |
| 19 | Solution 1 | mistakes | When context goes wrong |
| 20 | Solution 1 | quiz | Quick check: context |
| 21 | Classwork 1 | classwork | Classwork 1: your session, everywhere |
| 22 | Break | break (dark) | Pause café |
| 23 | Problem 2 | statement-dark | Too many cooks |
| 24 | Problem 2 | live-demo | Order the usual |
| 25 | Problem 2 | what-would-we-need | Where do the cart's rules live? |
| 26 | Solution 2 | diagram | The ticket rail |
| 27 | Solution 2 | concept | A reducer in four parts |
| 28 | Solution 2 | live-demo | Run the tickets |
| 29 | Solution 2 | recipe | Recipe: the tickets |
| 30 | Solution 2 | recipe | Recipe: the other tickets |
| 31 | Solution 2 | recipe | Recipe: the cart context |
| 32 | Solution 2 | recipe | Recipe: the cart provider, 1 of 2 |
| 33 | Solution 2 | recipe | Recipe: the cart provider, 2 of 2 |
| 34 | Solution 2 | recipe | Recipe: read the cart anywhere |
| 35 | Solution 2 | live-demo | Compound components |
| 36 | Solution 2 | recipe | Recipe: the accordion |
| 37 | Solution 2 | mistakes | When a reducer goes wrong |
| 38 | Solution 2 | concept | The whole picture |
| 39 | Solution 2 | quiz | Quick check: reducers |
| 40 | Classwork 2 · AI | classwork | Classwork 2 · warm-up: the lab |
| 41 | Classwork 2 · AI | classwork | Classwork 2 with AI: one cart, one reducer |
| 42 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 43 | Masterclass | concept | Run it, then check it |
| 44 | Masterclass | ai-prompt | The short version |
| 45 | Wrap-up | summary | Two problems, two tools |
| 46 | Wrap-up | flip-cards | What does this do? |
| 47 | Wrap-up | homework | Homework: v0.5 |
| 48 | Wrap-up | route | Five lectures, one restaurant |
| 49 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 64 buttons, 0 inputs and sliders, 4 quizzes, 3 timers, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- Put the session on the pass — a numbered recipe (four steps) beside AuthProvider.tsx and main.tsx code panels.
- A reducer in four parts — one big code block and four numbered part cards underneath.
- Ticket rail that runs the real reducer; FAQ accordion with a state panel.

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
