# Design brief · “La brigade” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **La brigade** (Between L32 and L33, 43 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “A map, three cracks, four repairs”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “La brigade”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("La brigade" — every cook has one station and one job. An architect’s floor plan of the app; blueprint blue). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #07111d). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 43 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=IBM+Plex+Sans:ital,wght@0,400..700;1,400..600&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap">
```

```css
  --f-display: "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif;
  --f-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "IBM Plex Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Bricolage Grotesque | 150px | 700 | #1d4f91 | line-height 0.92, letter-spacing -0.03em; the biggest text in the deck |
| Slide title | Bricolage Grotesque | 70px | 700 | #14263a | line-height 1, letter-spacing -0.03em |
| Statement title | Bricolage Grotesque | 92px | 700 | #14263a | line-height 0.98, letter-spacing -0.03em; problem and section slides |
| Sub-heading | Bricolage Grotesque | 40px | 700 | #14263a | line-height 1.08, letter-spacing -0.02em |
| Body text | IBM Plex Sans | 20.5px | 400 | #14263a | line-height 1.32 |
| Eyebrow / labels | IBM Plex Mono | 18px | 600 | #4d6278 | line-height 1.2, letter-spacing 0.14em, UPPERCASE; above every title, often with a section code |
| Code | IBM Plex Mono | 20.6px | 400 | #4d6278 | line-height 1.45; code text |

## 5. Colours

```css
:root {
  --bg: #edf2f6;
  --surface: #fbfdfe;
  --surface-2: #dbe5ee;
  --ink: #14263a;
  --ink-2: #4d6278;
  --ink-3: #8ea0b3;
  --line: #cfdbe6;
  --accent: #1d4f91;
  --accent-ink: #ffffff;
  --accent-on-dark: #f6b98a;
  --good: #2e7d5b;
  --bad: #c0392b;
  --warn: #b8741a;
  --letterbox: #07111d;
  --on-dark: #e6eef7;
  --dark-surface: #1a3352;
  /* code panels */
  --code-bg: #0f2137;
  --code-fg: #e8f0f8;
  --code-dim: #8aa0b8;
  --tok-keyword: #ff9ec7;
  --tok-string: #a8e6c0;
  --tok-fn: #ffd28a;
  --tok-tag: #8fd8ff;
  --tok-attr: #ffb88a;
  --tok-num: #ffa27d;
  --tok-punct: #9fb3c8;
  --tok-class: #ffd28a;
  /* shape and motion */
  --card-r: 8px;
  --pill-r: 999px;
  --tag-r: 4px;
  --btn-r: 8px;
  --code-r: 8px;
  --shadow-1: 0 1px 0 rgba(20, 38, 58, .06), 0 6px 16px -10px rgba(20, 38, 58, .35);
  --shadow-2: 0 1px 0 rgba(20, 38, 58, .06), 0 20px 44px -24px rgba(20, 38, 58, .5);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #1d4f91 · --wine-deep #143a6e · --night #0f2238 · --brass #c2571a · --brass-soft #f6cfae · --sky #3a63b8 · --gold #f6b98a · --gold-2 #ee9b5e · --gold-soft #fbdcc2 · --accent-wash #fdeadb. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #edf2f6 71% · #fbfdfe 11.3% · #0f2238 7.7% · #0f2137 4.5% · #ffffff 1.5% · #1d4f91 0.9%.
**Text** (share of characters): #4d6278 32.7% · #14263a 29.9% · #e8f0f8 8.7% · #ffffff 3.4% · #1d4f91 3% · #9fb3c8 2.8%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 4px, 8px, 6px, 50%.
- Shadows (most used): `#14263a/6% 0px 1px 0px 0px, #14263a/35% 0px 6px 16px -10px` and `#14263a/6% 0px 1px 0px 0px, #14263a/50% 0px 20px 44px -24px`.
- Borders (most used): 1px solid #cfdbe6 · 1px solid #1d4f91 · 1px solid #ffffff/28%.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l32open, l32in, l32pop, bpIn, lbUp, ckShim.

## 7. Identity — what makes it recognisable

**Concept:** "La brigade" — every cook has one station and one job. An architect’s floor plan of the app; blueprint blue.

- Cool light-grey background with a square grid; heavy grotesque titles (Bricolage Grotesque) in deep blueprint blue; orange "Bonjour!".
- IBM Plex Sans body, IBM Plex Mono labels; outlined mono tags; white rows with soft shadow.
- A dark navy "floor plan" card (SRC/ · 45 FILES) listing folders as floors, with a rule "imports only go down".

**Cover:** "Bonjour!", lecture tag, a big blue title, lead, meta grid (Theme · The app today · Your project · Length). Right: the dark floor-plan card.

**Imagery:** 7 images (7 local photos or screenshots), 75 SVG drawings and icons; dark slides: 4 of 43.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L32b") and the lecture phases as a small mono rail (Hello · Quiz · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L32b · Architecture and custom hooks"); on the right ‹ › buttons and a counter "07 / 43". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (10×), draw (7×), left (5×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| quiz | 6 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| concept | 5 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| live-demo | 4 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| recipe | 4 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| classwork | 4 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| code | 3 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| summary | 2 | Summary: rows of problem → tool, one line each. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| diagram | 1 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| mistakes | 1 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| ai-prompt | 1 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Quiz → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | La brigade |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Today's goal |
| 05 | Quiz | quiz | Quiz 1 of 4: the address |
| 06 | Quiz | quiz | Quiz 2 of 4: refresh on Vercel |
| 07 | Quiz | quiz | Quiz 3 of 4: replace |
| 08 | Quiz | quiz | Quiz 4 of 4: where does the fetch start? |
| 09 | Quiz | questions | Questions from last time |
| 10 | Problem 1 | statement-dark | 48 files, no map |
| 11 | Problem 1 | live-demo | Where does it live? |
| 12 | Problem 1 | what-would-we-need | What would we need? |
| 13 | Solution 1 | concept | The map of our app |
| 14 | Solution 1 | quiz | Quick check: the rule |
| 15 | Solution 1 | concept | Trace 1: a guest opens the menu |
| 16 | Solution 1 | summary | Trace 2: a guest clicks Add |
| 17 | Solution 1 | recipe | Read a page |
| 18 | Classwork 1 | classwork | Classwork 1 · part A: the lab |
| 19 | Classwork 1 | classwork | Classwork 1 · part B: your own map |
| 20 | Break | break (dark) | Pause café |
| 21 | Problem 2 | statement-dark | Three cracks in the wall |
| 22 | Problem 2 | live-demo | Crack 1 and 2: three deliveries, an empty cart |
| 23 | Problem 2 | diagram | Why? Each caller gets its own state |
| 24 | Problem 2 | live-demo | Crack 3: every letter is a request |
| 25 | Problem 2 | what-would-we-need | What would we need now? |
| 26 | Solution 2 | code | A custom hook in one picture |
| 27 | Solution 2 | recipe | Read useApi, line by line |
| 28 | Solution 2 | live-demo | The race, with and without a cleanup |
| 29 | Solution 2 | recipe | Recipe: a cart that survives F5 |
| 30 | Solution 2 | recipe | Recipe: a search that waits |
| 31 | Solution 2 | code | useRef: a box React does not watch |
| 32 | Solution 2 | code | You might not need an effect |
| 33 | Solution 2 | quiz | Quick check: which one needs an effect? |
| 34 | Solution 2 | concept | The better plan |
| 35 | Solution 2 | mistakes | When hooks go wrong |
| 36 | Classwork 2 · AI | classwork | Classwork 2 · part A: the lab |
| 37 | Classwork 2 · AI | classwork | Classwork 2 · part B, with AI: a saved cart and a calm search |
| 38 | Masterclass | ai-prompt | Masterclass: an architecture review in one prompt |
| 39 | Masterclass | concept | Run it, then check it |
| 40 | Wrap-up | summary | Two problems, two toolboxes |
| 41 | Wrap-up | flip-cards | What does this do? |
| 42 | Wrap-up | homework | Homework: v0.4b |
| 43 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 64 buttons, 1 input or slider, 6 quizzes, 4 timers, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- The map of our app — one row per floor (entry, pages, components, hooks, context, lib, the API) revealed one at a time.
- Every letter is a request — a search box with key and request counters; "every letter" vs "wait 400 ms".
- Quiz from last time — A–D rows on the right.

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
