# Design brief · “Everything in its place” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Everything in its place** (L27 · syllabus L29, 48 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “Home page and menu”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Everything in its place”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (Le Bistro, first course: "Everything in its place" — everything in its place before cooking. The original Bistro look). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #160507). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 48 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Karla:ital,wght@0,400..800;1,400..800&family=JetBrains+Mono:wght@400..700&display=swap">
```

```css
  --f-display: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  --f-body: "Karla", "Segoe UI", system-ui, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Cormorant Garamond | 168px | 600 | #5c1a23 | line-height 0.88, letter-spacing -0.012em; the biggest text in the deck |
| Slide title | Cormorant Garamond | 74px | 600 | #2e2a26 | line-height 1, letter-spacing -0.012em |
| Statement title | Cormorant Garamond | 104px | 600 | #2e2a26 | line-height 0.95, letter-spacing -0.012em; problem and section slides |
| Sub-heading | Karla | 26px | 700 | #2e2a26 | line-height 1.2 |
| Body text | Karla | 19px | 400 | #6e645a | line-height 1.4 |
| Eyebrow / labels | JetBrains Mono | 18px | 600 | #a98545 | line-height 1.2, letter-spacing 0.2em, UPPERCASE; above every title, often with a section code |
| Code | JetBrains Mono | 17px | 500 | #f0e7da | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #f6f1e7;
  --surface: #fdfaf2;
  --surface-2: #ece4d3;
  --ink: #2e2a26;
  --ink-2: #6e645a;
  --ink-3: #a3988a;
  --line: #ddd2bf;
  --accent: #5c1a23;
  --accent-ink: #fdfaf2;
  --accent-on-dark: #d9b26f;
  --good: #47654c;
  --bad: #a93b2c;
  --warn: #96691d;
  --letterbox: #160507;
  /* code panels */
  --code-bg: #1d1816;
  --code-fg: #f0e7da;
  --code-dim: #8b7d70;
  --tok-keyword: #f2a2ad;
  --tok-string: #b9d89a;
  --tok-fn: #f3cd83;
  --tok-tag: #8fd1c6;
  --tok-attr: #e9b779;
  --tok-num: #f7a982;
  --tok-punct: #a39689;
  --tok-class: #f3cd83;
  /* shape and motion */
  --card-r: 10px;
  --pill-r: 999px;
  --tag-r: 999px;
  --btn-r: 999px;
  --shadow-1: 0 1px 1px rgba(46, 42, 38, .04), 0 3px 8px rgba(46, 42, 38, .05), 0 14px 30px -14px rgba(46, 42, 38, .2);
  --shadow-2: 0 1px 1px rgba(46, 42, 38, .05), 0 10px 22px rgba(46, 42, 38, .08), 0 40px 80px -30px rgba(46, 42, 38, .35);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #5c1a23 · --wine-deep #421219 · --night #24090d · --brass #a98545 · --brass-soft #c9af7e · --sky #2f5d7c.

Measured use — **backgrounds** (share of painted area): #f6f1e7 69.6% · #fdfaf2 13.1% · #24090d 6.3% · #1d1816 5.9% · #421219 0.6% · #5c1a23/8% 0.5%.
**Text** (share of characters): #6e645a 31.3% · #2e2a26 24.2% · #f0e7da 9.7% · #a98545 6.1% · #5c1a23 4.9% · #a3988a 2.6%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 10px, 6px, 8px, 999px.
- Shadows (most used): `#2e2a26/4% 0px 1px 1px 0px, #2e2a26/5% 0px 3px 8px 0px, #2e2a26/20% 0px 14px 30px -14px` and `#2e2a26/5% 0px 1px 1px 0px, #2e2a26/8% 0px 10px 22px 0px, #2e2a26/35% 0px 40px 80px -30px`.
- Borders (most used): 1px solid #ddd2bf · 1px solid #5c1a23 · 1px solid #ffffff/7%.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).

## 7. Identity — what makes it recognisable

**Concept:** Le Bistro, first course: "Everything in its place" — everything in its place before cooking. The original Bistro look.

- Warm cream paper background, like a menu card; the deck feels like a quiet French bistro, not a tech conference.
- Big wine-red serif titles (Cormorant Garamond) set in sentence case, tight line height; small brass mono eyebrows in UPPERCASE with wide letter spacing ("SOLUTION 1 · RECIPE").
- A brass italic "Hello!" sits above the cover title. Body text is calm Karla in warm grey.
- White-cream cards with a soft two-step shadow and a thin wine left rule for numbered parts; code in a very dark brown-black panel with warm token colours.
- Problem slides: full-bleed dark wine photo slides with a white serif statement and a photo on the right half.
- "What would we need?" slide: a row of pale pill chips, the last one is the answer chip in solid wine with a small dot.

**Cover:** Left: "Hello!" (brass italic), a mono eyebrow with the lecture code, a two-line serif title in wine, one lead paragraph, then a 2×2 meta grid (Theme · Le Bistro today · Your project · Length) with tiny uppercase mono labels. Right: a round food photo inside a cream plate rim with a soft shadow, and a small tilted paper label with an italic quote.

**Imagery:** 22 images (22 local photos or screenshots), 115 SVG drawings and icons; dark slides: 4 of 48.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L27") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L27 · Components and props"); on the right ‹ › buttons and a counter "07 / 48". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: draw (14×), pop (13×), left (6×), zoom (3×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| concept | 7 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| recipe | 6 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| quiz | 5 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| live-demo | 3 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| mistakes | 3 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| ai-prompt | 3 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| classwork | 3 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| code | 3 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| diagram | 2 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Everything in its place |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Meet Le Bistro |
| 05 | Hello | concept | Your project: real sites from IT Step |
| 06 | Hello | concept | Your project: lecture by lecture |
| 07 | Questions | questions | Questions from last time |
| 08 | Questions | quiz | Quiz 1 of 2: What does a React component return? |
| 09 | Questions | quiz | Quiz 2 of 2: State changed. What does React do with the p… |
| 10 | Questions | quiz | Which type fits this dish? |
| 11 | Problem 1 | statement-dark | 25 dishes. 25 copies. |
| 12 | Problem 1 | live-demo | The copy-paste kitchen |
| 13 | Problem 1 | what-would-we-need | What would make this easy? |
| 14 | Solution 1 | recipe | A page is boxes inside boxes |
| 15 | Solution 1 | diagram | The component tree |
| 16 | Solution 1 | concept | Anatomy of a component |
| 17 | Solution 1 | mistakes | Six JSX rules |
| 18 | Solution 1 | ai-prompt | Order the setup |
| 19 | Solution 1 | recipe | Recipe: our first component |
| 20 | Solution 1 | recipe | Recipe: compose the page |
| 21 | Solution 1 | mistakes | When it goes wrong |
| 22 | Solution 1 | quiz | Which one is a component? |
| 23 | Classwork 1 | classwork | Classwork 1 · warm-up: the lab |
| 24 | Classwork 1 | classwork | Classwork 1: your skeleton |
| 25 | Break | break (dark) | Coffee break |
| 26 | Problem 2 | statement-dark | One card. 25 dishes. |
| 27 | Problem 2 | code | Every card says Coq au Vin |
| 28 | Problem 2 | what-would-we-need | A component is a function. Props are its inputs. |
| 29 | Solution 2 | diagram | Props flow down |
| 30 | Solution 2 | code | Props on both sides |
| 31 | Solution 2 | recipe | Recipe: a DishCard with props |
| 32 | Solution 2 | recipe | Recipe: use the props in JSX |
| 33 | Solution 2 | live-demo | Props playground |
| 34 | Solution 2 | live-demo | From an array to cards |
| 35 | Solution 2 | recipe | Recipe: data file and DishGrid |
| 36 | Solution 2 | code | children: a frame with a hole |
| 37 | Solution 2 | concept | The page at the end of today |
| 38 | Solution 2 | mistakes | Props mistakes |
| 39 | Solution 2 | quiz | Which line passes the number 32? |
| 40 | Classwork 2 · AI | concept | Prompting with CRAFT |
| 41 | Classwork 2 · AI | classwork | Classwork 2 with AI: your catalog |
| 42 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 43 | Masterclass | concept | Run it, then check it |
| 44 | Masterclass | ai-prompt | The short version |
| 45 | Wrap-up | summary | Two problems, two tools |
| 46 | Wrap-up | flip-cards | What does this do? |
| 47 | Wrap-up | homework | Homework: v0.1 |
| 48 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 67 buttons, 4 inputs and sliders, 5 quizzes, 3 timers, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- A page is boxes inside boxes — a real restaurant screenshot with component outlines and labels (<Header />, <DishCard /> × 3).
- Props playground, map machine and a copy-paste kitchen that counts the edits.
- Problem photo slide "One card. 25 dishes." (dark wine, champagne photo).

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
