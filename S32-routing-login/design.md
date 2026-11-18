# Design brief · “Pages and addresses” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Pages and addresses** (Syllabus L32, 42 slides, IT Step). Everything below section 1 was measured from the real deck: fonts, colours and shapes on 14 Nov 2026 (when it still had the login half, 51 slides), the slide list, counts and demos on 16 Nov 2026.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “Pages, a dish page, a 404”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Pages and addresses”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Pages and addresses" — a host reads your booking and walks you to your table, as a router reads an address. Plum and gold, a grand restaurant). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #140a1a). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 42 slides for 2 hours · one break).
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
| Cover title | Bodoni Moda | 168px | 600 | #5f2a73 | line-height 0.9, letter-spacing -0.02em; the biggest text in the deck |
| Slide title | Bodoni Moda | 46px | 600 | #2a1c33 | line-height 1.06, letter-spacing -0.02em |
| Statement title | Bodoni Moda | 70px | 600 | #2a1c33 | line-height 1, letter-spacing -0.02em; problem and section slides |
| Sub-heading | Nunito Sans | 26px | 700 | #2a1c33 | line-height 1.2 |
| Body text | Nunito Sans | 20px | 500 | #2a1c33 | line-height 1.45 |
| Eyebrow / labels | Source Code Pro | 18px | 600 | #66587a | line-height 1.2, letter-spacing 0.14em, UPPERCASE; above every title, often with a section code |
| Code | Source Code Pro | 15px | 500 | #f1e9f6 | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #f4eff6;
  --surface: #fdfbfe;
  --surface-2: #e7dced;
  --ink: #2a1c33;
  --ink-2: #66587a;
  --ink-3: #a193ab;
  --line: #dfd2e6;
  --accent: #5f2a73;
  --accent-ink: #ffffff;
  --accent-on-dark: #f6b98a;
  --good: #2e7d5b;
  --bad: #c0392b;
  --warn: #b8741a;
  --letterbox: #140a1a;
  --on-dark: #f3eaf8;
  --dark-surface: #3a2149;
  /* code panels */
  --code-bg: #26152f;
  --code-fg: #f1e9f6;
  --code-dim: #9f88ad;
  --tok-keyword: #ff9ec7;
  --tok-string: #a8e6c0;
  --tok-fn: #ffd28a;
  --tok-tag: #8fd8ff;
  --tok-attr: #ffb88a;
  --tok-num: #ffa27d;
  --tok-punct: #b39cc2;
  --tok-class: #ffd28a;
  /* shape and motion */
  --card-r: 8px;
  --pill-r: 999px;
  --tag-r: 4px;
  --btn-r: 8px;
  --code-r: 8px;
  --shadow-1: 0 1px 0 rgba(42, 28, 51, .06), 0 6px 16px -10px rgba(42, 28, 51, .35);
  --shadow-2: 0 1px 0 rgba(42, 28, 51, .06), 0 20px 44px -24px rgba(42, 28, 51, .5);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #5f2a73 · --wine-deep #451c55 · --night #24122e · --brass #b4571f · --brass-soft #f6cfae · --sky #3a63b8 · --gold #f6b98a · --gold-2 #ee9b5e · --gold-soft #fbdcc2 · --accent-wash #fdeadb. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #f4eff6 69.2% · #fdfbfe 7.6% · #24122e 5.9% · #26152f 5.8% · #ffffff 5.5% · #fbf7f0 1.6%.
**Text** (share of characters): #2a1c33 32.1% · #66587a 27.7% · #f1e9f6 10.4% · #9f88ad 3.3% · #5f2a73 3.1% · #ffffff 2.6%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 4px, 8px, 6px, 999px.
- Shadows (most used): `#2a1c33/6% 0px 1px 0px 0px, #2a1c33/35% 0px 6px 16px -10px` and `#2a1c33/6% 0px 1px 0px 0px, #2a1c33/50% 0px 20px 44px -24px`.
- Borders (most used): 1px solid #dfd2e6 · 1px solid #5f2a73 · 1px solid #ddd2bf.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l32caret, l32open, l32in, l32pop, s32shim, s32up, s32flash, rfpress, rfflash, rfbump, rfread, rfreload, rfswap, rfpage.

## 7. Identity — what makes it recognisable

**Concept:** "Pages and addresses" — a host reads your booking and walks you to your table, as a router reads an address. Plum and gold, a grand restaurant. All titles in plain English.

- Pale lilac background; high-contrast Didone serif titles (Bodoni Moda) in deep plum; gold-orange italic "Hello!".
- Nunito Sans body, Source Code Pro code; outlined tag labels; problem slides on a dark plum background with an arched food photo.
- A booking card ("BOOKINGS · TABLE 32", "Tonight's routes") with times, paths and handwritten-style names; a purple ribbon bookmark; an address bar.

**Cover:** "Hello!", lecture tag, a big plum serif title ("Pages and addresses"), lead, meta grid. Right: an address bar ("lebistro.app/menu/5"), the booking card and a plate photo with a "TABLE 5" tag.

**Imagery:** 16 images (local photos and screenshots), about 100 SVG icons; dark slides: 4 of 42.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L32") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L32 · Pages and addresses"); on the right ‹ › buttons and a counter "07 / 42". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (12×), left (5×), wipe (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 9 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| route | 5 | Today’s plan, the road of the course, and the zoom-ins of the router (an FAQ accordion, a route table you type into, a recipe). |
| quiz | 4 | Quiz: the question large on the left, 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| lab-check | 3 | Lab check: right after an explanation, one React Flow Lab task as a big card (it opens the task in a new tab), a 4–6 minute timer, four how-to steps, and a dark box: "No shortcut: the lab asks for the order, not for code you could paste from an AI." |
| concept | 3 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. The second one is written with an AI (CRAFT prompt parts). |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, a photo in an arched frame. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| mistakes | 2 | Mistakes: 4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Action · Format · Target) with a Copy button, then the same prompt as one paragraph. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 4 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| flip-cards | 1 | Flip cards: six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you!" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Pages and addresses |
| 02 | Hello | route | Today's plan |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | quiz | Quiz 1 of 2: useEffect(load) has no second argument, and … |
| 07 | Questions | quiz | Quiz 2 of 2: In development the Network tab shows two req… |
| 08 | Questions | homework | Homework: show your v0.3 |
| 09 | Problem 1 | statement-dark | Back leaves the site |
| 10 | Problem 1 | live-demo | One address for everything |
| 11 | Problem 1 | what-would-we-need | What would we need? |
| 12 | Solution 1 | route | Why a router? |
| 13 | Solution 1 | live-demo | From a click to the screen |
| 14 | Solution 1 | route | The router reads the address |
| 15 | Solution 1 | live-demo | Link, not a |
| 16 | Solution 1 | live-demo | One frame, many pages |
| 17 | Solution 1 | route | Recipe: the routes |
| 18 | Solution 1 | mistakes | When routing goes wrong |
| 19 | Solution 1 | quiz | Which route matches? |
| 20 | Classwork 1 | lab-check | Lab check: from an address to a page |
| 21 | Classwork 1 | classwork | Classwork 1: your pages |
| 22 | Break | break (dark) | Coffee break |
| 23 | Problem 2 | statement-dark | Send me the link |
| 24 | Problem 2 | live-demo | What an address can say |
| 25 | Problem 2 | what-would-we-need | What would we need now? |
| 26 | Solution 2 | live-demo | Recipe: the dish page |
| 27 | Solution 2 | lab-check | Lab check: this dish isn't on the menu |
| 28 | Solution 2 | live-demo | State in the address |
| 29 | Solution 2 | lab-check | Lab check: a filter you can send |
| 30 | Solution 2 | live-demo | 404, redirects and Back |
| 31 | Solution 2 | live-demo | Refresh on Vercel: 404 |
| 32 | Solution 2 | mistakes | When the address goes wrong |
| 33 | Solution 2 | quiz | What does useParams give? |
| 34 | Solution 2 | concept | The house at the end of today |
| 35 | Classwork 2 · AI | classwork | Classwork 2 with AI: a product page and a filter in the address |
| 36 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 37 | Masterclass | concept | Run it, then check it |
| 38 | Masterclass | ai-prompt | The short version |
| 39 | Wrap-up | summary | Two problems, two toolboxes |
| 40 | Wrap-up | flip-cards | What does this do? |
| 41 | Wrap-up | homework | Homework: v0.4 part 1 |
| 42 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 111 buttons, 5 inputs, 4 quizzes, 5 timers, 4 click-to-reveal answers, 6 flip cards and 3 lab checks. Its signature demos:

- The router reads the address — type a path; the route table highlights the match and a side panel shows params.
- From a click to the screen — a link, the address with its history, the route tree and a little monitor; a dot travels along SVG wires, press by press.
- Lab checks — a React Flow Lab task right after each explanation; the lab checks the order of the blocks itself.
- Quiz from last time — A–D rows, question in serif with inline code chips.

Build 4–6 demos of the same kind for the new topic: each has a heading, real controls, a live result with number readouts, and one sentence that says what to notice. Simulate everything inside the page (no server, no real network).

## 12. Teaching rules the original follows

- **Problem first.** A new tool appears only after the class has felt the pain it removes (a broken demo, a slow page, a bug). Then the bridge slide “What would we need?”. Then the solution.
- One idea per slide; at most about 40 words of body text. The lecturer talks; the slide shows.
- Every concept gets something to touch: a demo, a quiz or a predict-then-click.
- Real, checkable facts. If a number comes from a real website or tool, print the date next to it.
- A quiz on last lecture at the start, two classwork blocks (before and after the break), homework at the end.
- After each explanation a short lab check in React Flow Lab: the student builds the flow, the lab checks it, and an AI can't do it for them.
- Labels and code in English; people in examples are “they”.

## 13. Check before you answer

- [ ] The topic from section 1 is used everywhere; nothing is left from the original lecture.
- [ ] Fonts, colours and the cover follow sections 4, 5 and 7.
- [ ] All keys in section 8 work; steps appear one by one and go back.
- [ ] Every slide fits 1920×1080: nothing cut off, no scrollbars; sizes as in section 4 and no text below 14px.
- [ ] Every demo reacts; quizzes mark right and wrong; the timer counts down.
- [ ] Notes on every slide; text contrast at least 4.5 : 1.
