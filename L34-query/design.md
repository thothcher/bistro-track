# Design brief · “La chambre froide” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **La chambre froide** (L34 · syllabus L36, 43 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “One cache for the menu, the profile, the queue”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “La chambre froide”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("La chambre froide" — the cold room: every box has a label and a date; fresh enough? use it; too old? fetch again. Classic Bistro look). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #160507). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 43 slides for 2 hours · one break).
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
| Cover title | Cormorant Garamond | 150px | 600 | #5c1a23 | line-height 0.88, letter-spacing -0.012em; the biggest text in the deck |
| Slide title | Cormorant Garamond | 74px | 600 | #2e2a26 | line-height 1, letter-spacing -0.012em |
| Statement title | Cormorant Garamond | 104px | 600 | #2e2a26 | line-height 0.95, letter-spacing -0.012em; problem and section slides |
| Sub-heading | Karla | 26px | 700 | #2e2a26 | line-height 1.2 |
| Body text | Karla | 21px | 400 | #2e2a26 | line-height 1.4 |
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

Measured use — **backgrounds** (share of painted area): #f6f1e7 67.5% · #fdfaf2 13.7% · #1d1816 7.3% · #24090d 6.9% · #ece4d3 0.8% · #5c1a23/8% 0.6%.
**Text** (share of characters): #2e2a26 26.4% · #6e645a 25.9% · #f0e7da 13.2% · #a98545 7% · #8b7d70 4.4% · #a3988a 3%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 10px, 999px, 8px.
- Shadows (most used): `#2e2a26/4% 0px 1px 1px 0px, #2e2a26/5% 0px 3px 8px 0px, #2e2a26/20% 0px 14px 30px -14px` and `#2e2a26/5% 0px 1px 1px 0px, #2e2a26/8% 0px 10px 22px 0px, #2e2a26/35% 0px 40px 80px -30px`.
- Borders (most used): 1px solid #ddd2bf · 1px solid #5c1a23 · 1px solid #ffffff/7%.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: rflash, shimmer.

## 7. Identity — what makes it recognisable

**Concept:** "La chambre froide" — the cold room: every box has a label and a date; fresh enough? use it; too old? fetch again. Classic Bistro look.

- Warm cream paper background, like a menu card; the deck feels like a quiet French bistro, not a tech conference.
- Big wine-red serif titles (Cormorant Garamond) set in sentence case, tight line height; small brass mono eyebrows in UPPERCASE with wide letter spacing ("SOLUTION 1 · RECIPE").
- A brass italic "Bonjour!" sits above the cover title. Body text is calm Karla in warm grey.
- White-cream cards with a soft two-step shadow and a thin wine left rule for numbered parts; code in a very dark brown-black panel with warm token colours.
- Problem slides: full-bleed dark wine photo slides with a white serif statement and a photo on the right half.
- "What would we need?" slide: a row of pale pill chips, the last one is the answer chip in solid wine with a small dot.

**Cover:** Left: "Bonjour!" (brass italic), a mono eyebrow with the lecture code, a two-line serif title in wine, one lead paragraph, then a 2×2 meta grid (Theme · Le Bistro today · Your project · Length) with tiny uppercase mono labels. Right: a round food photo inside a cream plate rim with a soft shadow, and a small tilted paper label with an italic quote.

**Imagery:** 24 images (24 local photos or screenshots), 71 SVG drawings and icons; dark slides: 4 of 43.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L34") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L34 · TanStack Query, reading data"); on the right ‹ › buttons and a counter "07 / 43". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (11×), draw (7×), left (5×), curtain (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 8 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| recipe | 6 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| concept | 3 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| summary | 3 | Summary: rows of problem → tool, one line each. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| quiz | 2 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| diagram | 1 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | La chambre froide |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | code | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | homework | Homework: show your v0.7 |
| 07 | Problem 1 | statement-dark | Three pages. One menu. Three requests. |
| 08 | Problem 1 | live-demo | Home, Menu, a dish: count the requests |
| 09 | Problem 1 | recipe | The cache we have: useApi |
| 10 | Problem 1 | what-would-we-need | What would we need? |
| 11 | Solution 1 | diagram | A cache between the pages and the server |
| 12 | Solution 1 | concept | useQuery in one picture |
| 13 | Solution 1 | recipe | Recipe: the cache and its provider |
| 14 | Solution 1 | recipe | Recipe: the dishes, asked by key |
| 15 | Solution 1 | live-demo | Fresh, stale, inactive, gone |
| 16 | Solution 1 | live-demo | The key is the address |
| 17 | Solution 1 | summary | The DevTools |
| 18 | Solution 1 | mistakes | When a cache goes wrong |
| 19 | Solution 1 | quiz | Which key is wrong? |
| 20 | Classwork 1 | classwork | Classwork 1: your product list in a cache |
| 21 | Break | break (dark) | Pause café |
| 22 | Problem 2 | statement-dark | Three seconds of nothing |
| 23 | Problem 2 | live-demo | Click a category, wait |
| 24 | Problem 2 | summary | The queue is as old as the page |
| 25 | Problem 2 | what-would-we-need | What would we need now? |
| 26 | Solution 2 | recipe | Recipe: keep the old dishes |
| 27 | Solution 2 | recipe | Recipe: prefetch on hover |
| 28 | Solution 2 | live-demo | Two settings, no blank screen |
| 29 | Solution 2 | recipe | Recipe: data that changes |
| 30 | Solution 2 | live-demo | The queue refreshes itself |
| 31 | Solution 2 | live-demo | Retry what can recover |
| 32 | Solution 2 | live-demo | Two guests, one cache |
| 33 | Solution 2 | concept | The page at the end of today |
| 34 | Solution 2 | mistakes | Cache mistakes, part two |
| 35 | Solution 2 | quiz | What does staleTime: 60000 mean? |
| 36 | Classwork 2 · AI | classwork | Classwork 2 with AI: a cache with settings |
| 37 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 38 | Masterclass | concept | Run it, then check it |
| 39 | Masterclass | ai-prompt | The short version |
| 40 | Wrap-up | summary | Two problems, two answers |
| 41 | Wrap-up | flip-cards | What does this do? |
| 42 | Wrap-up | homework | Homework: v0.8 |
| 43 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 73 buttons, 6 inputs and sliders, 2 quizzes, 2 timers, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- One cache, one provider — recipe steps beside terminal and code panels.
- The queue is as old as the page — a kitchen queue, counters (orders at the server vs on the page) and a network log.
- What would we need? — chips ending in "That is a server-state cache".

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
