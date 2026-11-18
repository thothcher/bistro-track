# Design brief · “Made to order” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Made to order** (L28 · syllabus L30, 47 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “A cart that counts, filters”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Made to order”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Made to order" — cooked to order, the moment the guest asks. Hot, fast, coral red). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #1c0a12). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 47 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400..700&family=Figtree:ital,wght@0,400..800;1,400..700&family=Fraunces:ital,opsz,wght@0,9..144,500..800;1,9..144,500..800&display=swap">
```

```css
  --f-display: "Fraunces", Georgia, "Times New Roman", serif;
  --f-body: "Figtree", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Fira Code", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Fraunces | 176px | 700 | #d4452f | line-height 0.86, letter-spacing -0.03em; the biggest text in the deck |
| Slide title | Fraunces | 76px | 700 | #2b1a24 | line-height 0.98, letter-spacing -0.03em |
| Statement title | Fraunces | 108px | 700 | #2b1a24 | line-height 0.92, letter-spacing -0.03em; problem and section slides |
| Sub-heading | Figtree | 27px | 700 | #2b1a24 | line-height 1.2, letter-spacing -0.01em |
| Body text | Figtree | 21px | 400 | #675560 | line-height 1.4 |
| Eyebrow / labels | Fira Code | 18px | 500 | #675560 | line-height 1.2, letter-spacing 0.14em, UPPERCASE; above every title, often with a section code |
| Code | Fira Code | 20px | 500 | #fff0e6 | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #faf1ec;
  --surface: #ffffff;
  --surface-2: #f3dfd5;
  --ink: #2b1a24;
  --ink-2: #675560;
  --ink-3: #9d8d96;
  --line: #ead3c8;
  --accent: #d4452f;
  --accent-ink: #ffffff;
  --accent-on-dark: #f0a08a;
  --good: #158a5a;
  --bad: #d12a1f;
  --warn: #b9740a;
  --letterbox: #1c0a12;
  --on-dark: #ffeee6;
  --dark-surface: #3a1e23;
  /* code panels */
  --code-bg: #2b1a22;
  --code-fg: #fff0e6;
  --code-dim: #a58793;
  --tok-keyword: #ff8fa6;
  --tok-string: #9fe6b8;
  --tok-fn: #ffd166;
  --tok-tag: #7fe3da;
  --tok-attr: #ffb48a;
  --tok-num: #ffa27d;
  --tok-punct: #bc9bab;
  --tok-class: #ffd166;
  /* shape and motion */
  --card-r: 26px;
  --pill-r: 999px;
  --tag-r: 999px;
  --btn-r: 999px;
  --code-r: 28px;
  --shadow-1: 0 1px 0 rgba(43, 26, 36, .05), 0 10px 24px -14px rgba(43, 26, 36, .28);
  --shadow-2: 0 1px 0 rgba(43, 26, 36, .06), 0 24px 50px -24px rgba(43, 26, 36, .38);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #d4452f · --wine-deep #b03420 · --night #2a1518 · --brass #2c7973 · --brass-soft #efd08a · --sky #2d6bd1 · --gold #ffd166 · --gold-2 #ffc23a · --gold-soft #ffe6a8 · --accent-wash #fff0c2. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #faf1ec 70% · #ffffff 11.3% · #2a1518 6.5% · #2b1a22 5.4% · #fdfaf2 1.3% · #f6f1e7 1.1%.
**Text** (share of characters): #675560 34.3% · #2b1a24 24.5% · #fff0e6 10.5% · #ffffff 4.3% · #bc9bab 3.1% · #a58793 2.6%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 8px, 26px, 999px, 50%.
- Shadows (most used): `#2b1a24/5% 0px 1px 0px 0px, #2b1a24/28% 0px 10px 24px -14px` and `#2b1a24/6% 0px 1px 0px 0px, #2b1a24/38% 0px 24px 50px -24px`.
- Borders (most used): 1px solid #ddd2bf · 1px solid #ead3c8 · 1px solid #5c1a23.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l28float, l28drop, l28in, l28pop.

## 7. Identity — what makes it recognisable

**Concept:** "Made to order" — cooked to order, the moment the guest asks. Hot, fast, coral red.

- Blush background; titles in a bold soft serif (Fraunces) in coral-tomato red; Figtree body; Fira Code code.
- Red pill tags for eyebrows and the current phase ("SOLUTION 1"); rounded cards (radius ~26px) with soft shadow.
- A restaurant order ticket card ("TABLE 28 · ORDER NO. 0028") lists the topics as order lines with green "new" marks.
- Real food photos in round plate frames; dark warm code panels.

**Cover:** "Hello!" in red italic, lecture pill, a huge two-line red serif title, lead, meta grid. Right: the white order ticket (tilted) and a round plate photo (steak and fries) overlapping it.

**Imagery:** 30 images (30 local photos or screenshots), 103 SVG drawings and icons; dark slides: 4 of 47.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L28") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L28 · State and events"); on the right ‹ › buttons and a counter "07 / 47". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: draw (6×), pop (5×), left (5×), wipe (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| concept | 7 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| recipe | 6 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| quiz | 5 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| live-demo | 5 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| classwork | 3 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| diagram | 3 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| what-would-we-need | 1 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Made to order |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | quiz | Quiz 1 of 2: A child wants to change a prop it received. … |
| 07 | Questions | quiz | Quiz 2 of 2: Which key is right for a list of dishes? |
| 08 | Questions | homework | Homework: show your v0.1 |
| 09 | Problem 1 | statement-dark | Click. Nothing happens. |
| 10 | Problem 1 | live-demo | A variable is not enough |
| 11 | Problem 1 | concept | Why the screen doesn't change |
| 12 | Problem 1 | what-would-we-need | What would React need? |
| 13 | Solution 1 | concept | useState in one line |
| 14 | Solution 1 | concept | Trigger, render, commit |
| 15 | Solution 1 | live-demo | Put a click in order |
| 16 | Solution 1 | concept | Every render is a snapshot |
| 17 | Solution 1 | recipe | Recipe: Add to cart becomes a stepper |
| 18 | Solution 1 | quiz | Which one adds to cart on click? |
| 19 | Solution 1 | recipe | Recipe: open and close the order |
| 20 | Solution 1 | mistakes | When state goes wrong |
| 21 | Solution 1 | quiz | Three clicks in one handler? |
| 22 | Classwork 1 | classwork | Classwork 1 · warm-up: the lab |
| 23 | Classwork 1 | classwork | Classwork 1: make it move |
| 24 | Break | break (dark) | Coffee break |
| 25 | Problem 2 | statement-dark | Two components. One cart. |
| 26 | Problem 2 | live-demo | The Header can't see the cards |
| 27 | Problem 2 | diagram | Where does the cart live? |
| 28 | Solution 2 | diagram | Lift the state up |
| 29 | Solution 2 | recipe | Recipe: App owns the cart |
| 30 | Solution 2 | code | New box, not the same box |
| 31 | Solution 2 | recipe | Recipe: data down, events up |
| 32 | Solution 2 | recipe | Recipe: the Header counts |
| 33 | Solution 2 | live-demo | One cart, one truth |
| 34 | Solution 2 | diagram | Don't store what you can calculate |
| 35 | Solution 2 | recipe | Recipe: filter and search |
| 36 | Solution 2 | live-demo | Try it: the derived menu |
| 37 | Solution 2 | concept | The page at the end of today |
| 38 | Solution 2 | mistakes | Lifting mistakes |
| 39 | Solution 2 | quiz | Where should category live? |
| 40 | Classwork 2 · AI | classwork | Classwork 2 with AI: lift it, filter it |
| 41 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 42 | Masterclass | concept | Run it, then check it |
| 43 | Masterclass | ai-prompt | The short version |
| 44 | Wrap-up | summary | Two problems, two tools |
| 45 | Wrap-up | flip-cards | What does this do? |
| 46 | Wrap-up | homework | Homework: v0.2 |
| 47 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 66 buttons, 1 input or slider, 5 quizzes, 3 timers, 4 click-to-reveal answers, 6 flip cards. Its signature demos:

- Trigger. Render. Commit. — three cards light up in order when you click "+"; counters for qty, renders and DOM nodes changed.
- The Header can’t see the cards — a mini shop with three dish cards and two callouts (warning / blocked).
- Quiz from last time — A–D rows on the right, question in a big serif on the left.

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
