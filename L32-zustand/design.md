# Design brief · “Le garde-manger” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Le garde-manger** (L32 · syllabus L34, 47 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “A cart and a session in stores”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Le garde-manger”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Le garde-manger" — the pantry where the stock waits; any cook takes what they need. Loud sunflower yellow, sticker-like). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #0a0a0a). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 47 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500..900&family=Outfit:wght@400..700&family=DM+Mono:wght@400;500&display=swap">
```

```css
  --f-display: "Unbounded", "Arial Black", system-ui, sans-serif;
  --f-body: "Outfit", "Segoe UI", system-ui, sans-serif;
  --f-mono: "DM Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Unbounded | 116px | 800 | #1c1c1c | line-height 0.98, letter-spacing -0.045em; the biggest text in the deck |
| Slide title | Unbounded | 36px | 800 | #111111 | line-height 1.12, letter-spacing -0.045em |
| Statement title | Unbounded | 54px | 800 | #111111 | line-height 1.06, letter-spacing -0.045em; problem and section slides |
| Sub-heading | Outfit | 26px | 700 | #111111 | line-height 1.2 |
| Body text | Outfit | 19px | 400 | #44412f | line-height 1.4 |
| Eyebrow / labels | DM Mono | 18px | 500 | #111111 | line-height 1.2, letter-spacing 0.1em, UPPERCASE; above every title, often with a section code |
| Code | DM Mono | 17px | 500 | #f7f5e8 | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #f6f1d4;
  --surface: #ffffff;
  --surface-2: #f1e28a;
  --ink: #111111;
  --ink-2: #44412f;
  --ink-3: #8a8668;
  --line: #111111;
  --accent: #3447c9;
  --accent-ink: #ffffff;
  --accent-on-dark: #f0d34a;
  --good: #12904d;
  --bad: #e04038;
  --warn: #d97a00;
  --letterbox: #0a0a0a;
  --on-dark: #f7f5e8;
  --dark-surface: #1d1d1d;
  /* code panels */
  --code-bg: #111111;
  --code-fg: #f7f5e8;
  --code-dim: #8f8c78;
  --tok-keyword: #ff7ab8;
  --tok-string: #7dffa6;
  --tok-fn: #f0d34a;
  --tok-tag: #6fe3ff;
  --tok-attr: #ffb86b;
  --tok-num: #ff9a8a;
  --tok-punct: #a29f8a;
  --tok-class: #f0d34a;
  /* shape and motion */
  --card-r: 16px;
  --pill-r: 999px;
  --tag-r: 10px;
  --btn-r: 12px;
  --code-r: 16px;
  --shadow-1: 0 0 0 2px #1c1c1c, 4px 4px 0 #1c1c1c;
  --shadow-2: 0 0 0 2px #1c1c1c, 7px 7px 0 #1c1c1c;
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #3447c9 · --wine-deep #2536a3 · --night #111111 · --brass #d94a7d · --brass-soft #f0d34a · --sky #3447c9 · --gold #f0d34a · --gold-2 #ffd000 · --gold-soft #fff0a0 · --accent-wash #f1e28a. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #f6f1d4 67.6% · #111111 12.5% · #ffffff 10.5% · #f0d34a 2.3% · #f1e28a 1.1% · #fdfaf2 1.1%.
**Text** (share of characters): #111111 30.9% · #44412f 28.3% · #f7f5e8 12.3% · #f0d34a 4.5% · #ffffff 2.6% · #a29f8a 2.5%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 16px, 8px, 12px.
- Shadows (most used): `#1c1c1c 0px 0px 0px 2px, #1c1c1c 4px 4px 0px 0px` and `#1c1c1c 0px 0px 0px 2px, #1c1c1c 7px 7px 0px 0px`.
- Borders (most used): 1px solid #ddd2bf · 1px solid #5c1a23 · 1px solid #111111.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l32wobble, l32pop, l32in, rflash, shake.

## 7. Identity — what makes it recognisable

**Concept:** "Le garde-manger" — the pantry where the stock waits; any cook takes what they need. Loud sunflower yellow, sticker-like.

- The cover is solid sunflower yellow; content slides are pale butter yellow. Titles in a heavy wide display (Unbounded) in black.
- Outfit body, DM Mono labels; black 2px outlines with hard black offset shadows (neo-brutalist); black tag labels with yellow text.
- Sticker labels ("cart · items · total", "session · who is in", "theme · light · dark") on a tilted bread photo.
- Black code panels with a yellow file header.

**Cover:** "Bonjour!", lecture tag, a three-line heavy black title, lead, meta grid — all on full yellow. Right: a tilted bread photo with three white sticker labels.

**Imagery:** 37 images (37 local photos or screenshots), 88 SVG drawings and icons; dark slides: 4 of 47.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L32") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L32 · Zustand and where state lives"); on the right ‹ › buttons and a counter "07 / 47". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: draw (14×), pop (9×), left (5×), curtain (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| concept | 6 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| recipe | 6 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| live-demo | 5 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| quiz | 4 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| code | 3 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| classwork | 3 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| diagram | 2 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Le garde-manger |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | code | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | quiz | Quiz 1 of 2: A component calls useCart() and the page goe… |
| 07 | Questions | quiz | Quiz 2 of 2: The value of the cart context changes. Which… |
| 08 | Questions | homework | Homework: show your v0.5 |
| 09 | Problem 1 | statement-dark | Twenty-five cards. One click. |
| 10 | Problem 1 | live-demo | Add one espresso, count the renders |
| 11 | Problem 1 | what-would-we-need | What would we need? |
| 12 | Solution 1 | diagram | A store lives outside React |
| 13 | Solution 1 | concept | create() in one picture |
| 14 | Solution 1 | recipe | Recipe: the cart store |
| 15 | Solution 1 | recipe | Recipe: components read the store |
| 16 | Solution 1 | live-demo | Who re-renders? |
| 17 | Solution 1 | recipe | Recipe: remove the providers |
| 18 | Solution 1 | recipe | Recipe: persist |
| 19 | Solution 1 | live-demo | Watch it save |
| 20 | Solution 1 | code | A store works outside React |
| 21 | Solution 1 | mistakes | When a store goes wrong |
| 22 | Solution 1 | quiz | Which line re-renders on every change? |
| 23 | Classwork 1 | classwork | Classwork 1: your cart in a store |
| 24 | Break | break (dark) | Pause café |
| 25 | Problem 2 | statement-dark | Everything goes in the store |
| 26 | Problem 2 | live-demo | The store that knows too much |
| 27 | Problem 2 | what-would-we-need | What would we need now? |
| 28 | Solution 2 | concept | Five homes for state |
| 29 | Solution 2 | diagram | Ask four questions |
| 30 | Solution 2 | concept | Client state and server state |
| 31 | Solution 2 | concept | Where does it live? The game |
| 32 | Solution 2 | recipe | Recipe: the session store |
| 33 | Solution 2 | recipe | Recipe: api.ts signs the guest out |
| 34 | Solution 2 | live-demo | The token expires |
| 35 | Solution 2 | code | Redux Toolkit, the older sibling |
| 36 | Solution 2 | concept | The page at the end of today |
| 37 | Solution 2 | mistakes | Pantry mistakes |
| 38 | Solution 2 | quiz | Where does the search text live? |
| 39 | Classwork 2 · AI | classwork | Classwork 2 · warm-up: the lab |
| 40 | Classwork 2 · AI | classwork | Classwork 2 with AI: a store and a state map |
| 41 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 42 | Masterclass | concept | Run it, then check it |
| 43 | Masterclass | ai-prompt | The short version |
| 44 | Wrap-up | summary | Two problems, two answers |
| 45 | Wrap-up | flip-cards | What does this do? |
| 46 | Wrap-up | homework | Homework: v0.6 |
| 47 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 84 buttons, 0 inputs and sliders, 4 quizzes, 3 timers, 4 click-to-reveal answers, 6 flip cards. Its signature demos:

- The cart, in a store — four numbered recipe steps beside cartStore.ts.
- A copy of the server, going stale — the server card vs your store copy, a "Kitchen: switch it off" button and three warning cards.
- Quiz from last time — A–D rows with black outlines.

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
