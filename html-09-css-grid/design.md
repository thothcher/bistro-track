# Design brief · “CSS Grid & semantic tables” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **CSS Grid & semantic tables** (H/09, 41 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “The landing page”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “CSS Grid & semantic tables”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (A French poster-and-blueprint mix: "Grid for the page, table for the data." Elegant serif, royal blue, pastel layout blocks). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #0b1230). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 41 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500..800;1,6..96,500..800&family=Nunito+Sans:ital,opsz,wght@0,6..12,400..800;1,6..12,400..700&family=Source+Code+Pro:wght@400;500;600;700&display=swap">
```

```css
  --f-display: "Bodoni Moda", "Didot", Georgia, "Times New Roman", serif;
  --f-body: "Nunito Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Source Code Pro", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Bodoni Moda | 100px | 600 | #2446c2 | line-height 0.9, letter-spacing -0.02em; the biggest text in the deck |
| Slide title | Bodoni Moda | 70px | 600 | #1b1d22 | line-height 1, letter-spacing -0.02em |
| Statement title | Bodoni Moda | 100px | 600 | #1b1d22 | line-height 0.96, letter-spacing -0.02em; problem and section slides |
| Sub-heading | Nunito Sans | 26px | 700 | #1b1d22 | line-height 1.2 |
| Body text | Nunito Sans | 32px | 400 | #575c66 | line-height 1.4 |
| Eyebrow / labels | Source Code Pro | 18px | 600 | #575c66 | line-height 1.2, letter-spacing 0.14em, UPPERCASE; above every title, often with a section code |
| Code | Source Code Pro | 18.1px | 400 | #575c66 | line-height 1.4; code text |

## 5. Colours

```css
:root {
  --bg: #f1eee6;
  --surface: #fbfaf6;
  --surface-2: #e3ddcf;
  --ink: #1b1d22;
  --ink-2: #575c66;
  --ink-3: #9a9da5;
  --line: #d3ccba;
  --accent: #2446c2;
  --accent-ink: #ffffff;
  --accent-on-dark: #ffcf4a;
  --good: #2f7d4f;
  --bad: #c2352b;
  --warn: #b97a12;
  --letterbox: #0b1230;
  --on-dark: #eef2ff;
  --dark-surface: #1a2a5e;
  /* code panels */
  --code-bg: #141a2e;
  --code-fg: #e8edfb;
  --code-dim: #7f8bb0;
  --tok-keyword: #ff9d86;
  --tok-string: #b5e8a0;
  --tok-fn: #ffd166;
  --tok-tag: #8fb8ff;
  --tok-attr: #ffb86b;
  --tok-num: #ff9e7a;
  --tok-punct: #9aa6c8;
  --tok-class: #ffd166;
  /* shape and motion */
  --card-r: 8px;
  --pill-r: 999px;
  --tag-r: 4px;
  --btn-r: 8px;
  --code-r: 8px;
  --shadow-1: 0 1px 0 rgba(27, 29, 34, .06), 0 6px 16px -10px rgba(27, 29, 34, .35);
  --shadow-2: 0 1px 0 rgba(27, 29, 34, .06), 0 20px 44px -24px rgba(27, 29, 34, .5);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #2446c2 · --wine-deep #1a3396 · --night #0f1a3f · --brass #d9532a · --brass-soft #ffd7c4 · --sky #2446c2 · --gold #ffcf4a · --gold-2 #f5b82e · --gold-soft #ffe9a8 · --accent-wash #dfe7ff. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #f1eee6 70.4% · #fbfaf6 8.4% · #0f1a3f 7.6% · #ffffff 5.6% · #141a2e 4% · #dfe7ff 1.3%.
**Text** (share of characters): #575c66 35.5% · #1b1d22 26.7% · #e8edfb 12.3% · #2446c2 4.5% · #ffffff 3.5% · #8f2a1a 2.5%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 4px, 8px, 6px, 999px.
- Shadows (most used): `#1b1d22/6% 0px 1px 0px 0px, #1b1d22/35% 0px 6px 16px -10px` and `#1b1d22/6% 0px 1px 0px 0px, #1b1d22/50% 0px 20px 44px -24px`.
- Borders (most used): 1px solid #d3ccba · 1px solid #2446c2 · 6px solid #2446c2.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: cgopen, cgin, cgpop.

## 7. Identity — what makes it recognisable

**Concept:** A French poster-and-blueprint mix: "Grid for the page, table for the data." Elegant serif, royal blue, pastel layout blocks.

- Warm linen-beige background; titles in a high-contrast Didone serif (Bodoni Moda) in royal blue; orange italic "Bonjour!" script line.
- Nunito Sans body, Source Code Pro code; pastel layout blocks (blue header, peach side, pale blue main, sand footer).
- Outlined mono tag labels ("PLAT · SOLUTION 1", "ATELIER · CLASSWORK 1"); white cards with soft shadow; a 15:00 timer pill.
- A real photo (pink doors) in an arched frame with a small "3 × 1FR" tag.

**Cover:** "Bonjour!" in orange italic, a lecture tag, a three-line blue serif title, lead, meta grid (Theme · Track · Your project · Length). Right: a dark code card (grid-template-columns) above a wireframe page (header / side / main / footer) and an arched photo overlapping its corner.

**Imagery:** 5 images (5 local photos or screenshots), 40 SVG drawings and icons; dark slides: 4 of 41.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L9") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS · L9 · CSS Grid and semantic tables"); on the right ‹ › buttons and a counter "07 / 41". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (12×), left (5×), wipe (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 8 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| summary | 4 | Summary: rows of problem → tool, one line each. |
| concept | 3 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| quiz | 3 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| recipe | 3 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Grid for the page, table for the data |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | homework | Homework: show your landing page |
| 07 | Problem 1 | statement-dark | Nine dishes, three columns |
| 08 | Problem 1 | live-demo | Three ways to line up nine dishes |
| 09 | Problem 1 | concept | Engineering evolution |
| 10 | Problem 1 | code | Why a table is the wrong layout tool |
| 11 | Problem 1 | what-would-we-need | What would we need? |
| 12 | Solution 1 | summary | Lines, tracks and cells |
| 13 | Solution 1 | live-demo | The grid playground |
| 14 | Solution 1 | quiz | Quiz: predict the middle column |
| 15 | Solution 1 | live-demo | auto-fit or auto-fill? |
| 16 | Solution 1 | live-demo | Place the card: span and lines |
| 17 | Solution 1 | live-demo | Name the regions: grid-template-areas |
| 18 | Solution 1 | recipe | Recipe: the menu grid |
| 19 | Solution 1 | mistakes | When the grid goes wrong |
| 20 | Solution 1 | summary | Flexbox (1D) vs Grid (2D) |
| 21 | Solution 1 | quiz | Quick check: which tool? |
| 22 | Solution 1 | summary | Real sites, measured today |
| 23 | Classwork 1 | classwork | Classwork 1: a grid page |
| 24 | Break | break (dark) | Pause café |
| 25 | Problem 2 | statement-dark | Who ordered what? |
| 26 | Problem 2 | live-demo | Same look, different sound |
| 27 | Problem 2 | what-would-we-need | What would we need now? |
| 28 | Solution 2 | recipe | The parts of a table |
| 29 | Solution 2 | recipe | Recipe: the orders table |
| 30 | Solution 2 | live-demo | A table on a narrow screen |
| 31 | Solution 2 | live-demo | Data table or layout grid? |
| 32 | Solution 2 | mistakes | When tables go wrong |
| 33 | Solution 2 | quiz | Quick check: where does the total go? |
| 34 | Classwork 2 · AI | classwork | Classwork 2 with AI: a bakery page and its orders |
| 35 | Masterclass | ai-prompt | Masterclass: Crumb in one prompt |
| 36 | Masterclass | concept | Run it, then check it |
| 37 | Masterclass | ai-prompt | The short version |
| 38 | Wrap-up | summary | Two problems, two toolboxes |
| 39 | Wrap-up | flip-cards | What does this do? |
| 40 | Wrap-up | homework | Homework: your landing page, grid |
| 41 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 61 buttons, 4 inputs and sliders, 3 quizzes, 2 timers, 4 click-to-reveal answers, 6 flip cards. Its signature demos:

- Lines, tracks and cells — a numbered grid with "span 2" and a lines callout; definitions on the left.
- What would we need? — answer chips; the last one solid blue: "That is a grid: CSS Grid".
- Classwork with tiers — Base / Plus / Pro cards, a running 15:00 timer, a "Done when" checklist and a "Stuck?" code hint.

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
