# Design brief · “Le coup de feu” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Le coup de feu** (L38 · syllabus L40, 54 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “803 orders on the pass”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Le coup de feu”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Le coup de feu" — the rush hour when every ticket arrives at once. A dark ops dashboard with hazard stripes). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #04070a). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 54 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap">
```

```css
  --f-display: "Barlow Condensed", "Arial Narrow", system-ui, sans-serif;
  --f-body: "Barlow", system-ui, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Barlow Condensed | 210px | 700 | #e9eff6 | line-height 0.8, letter-spacing -0.005em, UPPERCASE; the biggest text in the deck |
| Slide title | Barlow Condensed | 86px | 700 | #e9eff6 | line-height 0.92, letter-spacing -0.005em, UPPERCASE |
| Statement title | Barlow Condensed | 124px | 700 | #e9eff6 | line-height 0.88, letter-spacing -0.005em, UPPERCASE; problem and section slides |
| Sub-heading | Barlow | 26px | 700 | #e9eff6 | line-height 1.2 |
| Body text | Barlow | 16px | 400 | #e9eff6 |  |
| Eyebrow / labels | JetBrains Mono | 18px | 500 | #70839a | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | JetBrains Mono | 18.1px | 400 | #bfe6ff | line-height 1.45; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #0e1319;
  --surface: #151c25;
  --surface-2: #1c2531;
  --ink: #e9eff6;
  --ink-2: #a8b6c6;
  --ink-3: #70839a;
  --line: #2b3746;
  --accent: #ffb020;
  --accent-ink: #0e1319;
  --accent-on-dark: #ffb020;
  --good: #3ddc97;
  --bad: #ff5d6c;
  --warn: #ffb020;
  --letterbox: #04070a;
  --on-dark: #e9eff6;
  --dark-surface: #0a0f14;
  /* code panels */
  --code-bg: #0a0f14;
  --code-fg: #e4ecf5;
  --code-dim: #66788d;
  --tok-keyword: #ff8f6b;
  --tok-string: #8be8b4;
  --tok-fn: #ffc857;
  --tok-tag: #5cc8ff;
  --tok-attr: #ffb020;
  --tok-num: #ffa56b;
  --tok-punct: #8497ad;
  --tok-class: #ffc857;
  /* shape and motion */
  --card-r: 4px;
  --pill-r: 3px;
  --tag-r: 2px;
  --btn-r: 3px;
  --shadow-1: 0 0 0 1px #2b3746, 0 10px 26px rgba(0, 0, 0, .38);
  --shadow-2: 0 0 0 1px #35445a, 0 18px 44px rgba(0, 0, 0, .5);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #ffb020 · --wine-deep #c98600 · --night #080c10 · --brass #ffb020 · --brass-soft #ffc857 · --sky #5cc8ff · --gold #ffc857 · --gold-2 #ffb020 · --gold-soft #ffe2a3 · --accent-wash rgba(255, 176, 32, .12). (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #0e1319 69.3% · #151c25 14.9% · #0a0f14 6.5% · #080c10 5.5% · #ffb020 0.5% · #312e24 0.5%.
**Text** (share of characters): #a8b6c6 27.8% · #e9eff6 22.1% · #e4ecf5 11.8% · #70839a 11.7% · #66788d 5.9% · #bfe6ff 5.2%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 3px, 2px, 1px, 4px.
- Shadows (most used): `#2b3746 0px 0px 0px 1px, #000000/38% 0px 10px 26px 0px` and `#2b3746 0px 0px 0px 1px inset`.
- Borders (most used): 1px solid #2b3746 · 3px solid #70839a · 6px solid #70839a.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: pit-spin, tm-pulse, pe-pulse.

## 7. Identity — what makes it recognisable

**Concept:** "Le coup de feu" — the rush hour when every ticket arrives at once. A dark ops dashboard with hazard stripes.

- Charcoal background with a faint grid and a yellow-black hazard stripe along the top edge.
- Condensed UPPERCASE titles (Barlow Condensed, bold) in white with the second line in amber; Barlow body; JetBrains Mono numbers.
- Amber tags and numbered amber squares; dark cards; metrics shown as before → after numbers (red → green) with hatched bars.

**Cover:** "Bonjour!", lecture tag, a two-line uppercase title (white / amber), lead, meta grid. Right: a session dashboard card with three before → after metrics (letters lost 6 → 0, JS 196 → 160 kB, main thread 425 → 82 ms).

**Imagery:** 2 images (2 local photos or screenshots), 46 SVG drawings and icons; dark slides: 4 of 54.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L38") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L38 · Speed and resilience"); on the right ‹ › buttons and a counter "07 / 54". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: left (5×), curtain (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| concept | 13 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| live-demo | 11 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| recipe | 5 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| code | 3 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| quiz | 2 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| summary | 2 | Summary: rows of problem → tool, one line each. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Le coup de feu |
| 02 | Hello | route | Today's menu |
| 03 | Hello | concept | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | homework | Homework: show your v1.1 |
| 07 | Problem 1 | statement-dark | The search box that eats letters |
| 08 | Problem 1 | concept | Try it: the box that loses letters |
| 09 | Problem 1 | concept | It is real: measured on Le Bistro |
| 10 | Problem 1 | what-would-we-need | What would we need? |
| 11 | Solution 1 | concept | What is a render? |
| 12 | Solution 1 | concept | Why did it render? A mini React Scan |
| 13 | Solution 1 | concept | The same four actions on the real Le Bistro |
| 14 | Solution 1 | live-demo | Reading a flame graph |
| 15 | Solution 1 | code | Two tools to see it |
| 16 | Solution 1 | recipe | Recipe: move the state down |
| 17 | Solution 1 | live-demo | The React Compiler |
| 18 | Solution 1 | recipe | Recipe: turn the compiler on |
| 19 | Solution 1 | live-demo | memo, useMemo, useCallback: when still? |
| 20 | Solution 1 | concept | Four cases where you still write it |
| 21 | Solution 1 | mistakes | Mistakes of the first half |
| 22 | Solution 1 | quiz | Quick check: the biggest saving |
| 23 | Classwork 1 | classwork | Classwork 1: measure your own shop |
| 24 | Break | break (dark) | Pit stop |
| 25 | Problem 2 | statement-dark | Friday night |
| 26 | Problem 2 | live-demo | How heavy are real pages? |
| 27 | Problem 2 | what-would-we-need | What would we need? |
| 28 | Solution 2 | live-demo | Who is in the first file? |
| 29 | Solution 2 | code | One import away |
| 30 | Solution 2 | recipe | Recipe: lazy pages |
| 31 | Solution 2 | live-demo | The waterfall: what arrives when |
| 32 | Solution 2 | live-demo | What a guest downloads again |
| 33 | Solution 2 | code | The heaviest thing is not the code |
| 34 | Solution 2 | live-demo | A budget, and a robot that enforces it |
| 35 | Solution 2 | concept | Where does the damage stop? |
| 36 | Solution 2 | recipe | Recipe: three boundaries |
| 37 | Solution 2 | live-demo | Does a boundary catch it? |
| 38 | Solution 2 | live-demo | A deploy while a guest is on the page |
| 39 | Solution 2 | concept | Two kinds of urgent |
| 40 | Solution 2 | recipe | Recipe: the kitchen page |
| 41 | Solution 2 | concept | Draw only what you see |
| 42 | Solution 2 | live-demo | The kitchen, six ways |
| 43 | Solution 2 | concept | Long lists in the wild |
| 44 | Solution 2 | mistakes | Mistakes of the second half |
| 45 | Solution 2 | quiz | Quick check: where do you look first? |
| 46 | Classwork 2 · AI | classwork | Classwork 2 with AI: a faster shop |
| 47 | Masterclass | ai-prompt | Masterclass: Le Bistro on Friday night |
| 48 | Masterclass | concept | Run it, then check it |
| 49 | Masterclass | ai-prompt | The short version |
| 50 | Wrap-up | summary | Two problems, two answers |
| 51 | Wrap-up | flip-cards | What does this do? |
| 52 | Wrap-up | homework | Homework: v1.2 |
| 53 | Wrap-up | summary | Twelve lectures, one restaurant |
| 54 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 84 buttons, 0 inputs and sliders, 2 quizzes, 2 timers, 9 click-to-reveal answers, 6 flip cards. Its signature demos:

- The text lives next to the box — recipe steps beside before/after code and "the rule" callout.
- lazy() and Suspense — recipe steps beside code and the real build output sizes.
- Three things — numbered amber squares with short rules.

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
