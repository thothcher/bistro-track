# Design brief · “La maison” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **La maison** (L30 · syllabus L32 (first version), 41 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “Pages, a dish page, login”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “La maison”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("La maison" — a house has rooms with their own doors, and some doors are for staff only. Bright royal blue). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #060b1c). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 41 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400..700&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Instrument+Serif:ital@0;1&display=swap">
```

```css
  --f-display: "Space Grotesk", "Segoe UI", system-ui, sans-serif;
  --f-body: "Space Grotesk", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Space Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Space Grotesk | 184px | 700 | #2b4bd0 | line-height 0.84, letter-spacing -0.045em; the biggest text in the deck |
| Slide title | Space Grotesk | 50px | 700 | #0d1b3d | line-height 1.02, letter-spacing -0.045em |
| Statement title | Space Grotesk | 78px | 700 | #0d1b3d | line-height 0.96, letter-spacing -0.045em; problem and section slides |
| Sub-heading | Space Grotesk | 26px | 700 | #0d1b3d | line-height 1.2 |
| Body text | Space Grotesk | 22px | 400 | #485a82 | line-height 1.45 |
| Eyebrow / labels | Space Mono | 18px | 500 | #485a82 | line-height 1.2, letter-spacing 0.12em, UPPERCASE; above every title, often with a section code |
| Code | Space Mono | 20px | 500 | #e6ecff | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #eef1f7;
  --surface: #ffffff;
  --surface-2: #dde3f1;
  --ink: #0d1b3d;
  --ink-2: #485a82;
  --ink-3: #8793b3;
  --line: #cdd6e7;
  --accent: #2b4bd0;
  --accent-ink: #ffffff;
  --accent-on-dark: #9db4f5;
  --good: #11926a;
  --bad: #de3047;
  --warn: #c07700;
  --letterbox: #060b1c;
  --on-dark: #e8eeff;
  --dark-surface: #17224f;
  /* code panels */
  --code-bg: #0e1736;
  --code-fg: #e6ecff;
  --code-dim: #7384b8;
  --tok-keyword: #ff8fb1;
  --tok-string: #8ee9b3;
  --tok-fn: #9db8ff;
  --tok-tag: #62deff;
  --tok-attr: #ffc27a;
  --tok-num: #ffa27a;
  --tok-punct: #8696c9;
  --tok-class: #ffd479;
  /* shape and motion */
  --card-r: 18px;
  --pill-r: 999px;
  --tag-r: 999px;
  --btn-r: 999px;
  --code-r: 14px;
  --shadow-1: 0 0 0 1px rgba(13, 27, 61, .07), 0 10px 24px -14px rgba(13, 27, 61, .3);
  --shadow-2: 0 0 0 1px rgba(13, 27, 61, .08), 0 26px 52px -26px rgba(13, 27, 61, .42);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #2b4bd0 · --wine-deep #1d37a6 · --night #0e1633 · --brass #d4553f · --brass-soft #f2a897 · --sky #1b78d1 · --gold #ffb09c · --gold-2 #ff9279 · --gold-soft #ffd3c7 · --accent-wash #ffe6df. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #eef1f7 67.8% · #ffffff 10.4% · #0e1633 7.3% · #0e1736 6.1% · #f6f1e7 1.8% · #fdfaf2 0.8%.
**Text** (share of characters): #485a82 31.1% · #0d1b3d 21.5% · #e6ecff 12.9% · #ffffff 4.2% · #8696c9 3.1% · #8ee9b3 2.6%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 8px, 18px, 999px, 999px 999px 999px 4px.
- Shadows (most used): `#0d1b3d/7% 0px 0px 0px 1px, #0d1b3d/30% 0px 10px 24px -14px` and `#0d1b3d/8% 0px 0px 0px 1px, #0d1b3d/42% 0px 26px 52px -26px`.
- Borders (most used): 1px solid #ddd2bf · 1px solid #ffffff/7% · 1px solid #5c1a23.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l30open, l30in, urlflash.

## 7. Identity — what makes it recognisable

**Concept:** "La maison" — a house has rooms with their own doors, and some doors are for staff only. Bright royal blue.

- Very light blue-grey background; titles in a bold geometric grotesque (Space Grotesk) in royal blue; coral italic serif "Bonjour!".
- Space Mono labels; navy pill tags; white cards with soft shadow; dark navy code panels with a file tab and Copy button.
- A browser address pill ("lebistro.app/maison"); an arched photo with a "ROOMS AND DOORS Nº 30" plaque; a vertical route line through the lectures with the current one in coral.

**Cover:** "Bonjour!", lecture pill, big blue title, lead, meta grid. Right: an address-bar pill above an arched food photo and a vertical lecture timeline (L27 Components → L31 Context) with "you are here".

**Imagery:** 22 images (22 local photos or screenshots), 85 SVG drawings and icons; dark slides: 4 of 41.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L30") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L30 · Routing, login, guards"); on the right ‹ › buttons and a counter "07 / 41". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (9×), left (7×), draw (3×), right (2×), curtain (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| route | 6 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| concept | 5 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| live-demo | 5 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| recipe | 3 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| quiz | 2 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| diagram | 1 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | La maison |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | homework | Homework: show your v0.3 |
| 07 | Problem 1 | statement-dark | Send me the link to Coq au Vin |
| 08 | Problem 1 | live-demo | One address for everything |
| 09 | Problem 1 | what-would-we-need | What would we need? |
| 10 | Solution 1 | route | The router reads the address |
| 11 | Solution 1 | live-demo | One frame, many pages |
| 12 | Solution 1 | route | Recipe: install the router |
| 13 | Solution 1 | route | Recipe: the routes |
| 14 | Solution 1 | live-demo | Link, not a |
| 15 | Solution 1 | recipe | Recipe: the dish page |
| 16 | Solution 1 | live-demo | State in the address |
| 17 | Solution 1 | diagram | Refresh on Vercel: 404 |
| 18 | Solution 1 | mistakes | When routing goes wrong |
| 19 | Solution 1 | quiz | Which route matches? |
| 20 | Classwork 1 | classwork | Classwork 1: your pages |
| 21 | Break | break (dark) | Pause café |
| 22 | Problem 2 | statement-dark | Staff only |
| 23 | Problem 2 | what-would-we-need | Who may open which door? |
| 24 | Solution 2 | concept | How a login works |
| 25 | Solution 2 | recipe | Recipe: the login page |
| 26 | Solution 2 | recipe | Recipe: the session in App |
| 27 | Solution 2 | live-demo | The guard is a doorman |
| 28 | Solution 2 | route | Recipe: RequireAuth |
| 29 | Solution 2 | code | The 2-minute token |
| 30 | Solution 2 | concept | A sign on the door, not a lock |
| 31 | Solution 2 | concept | The house at the end of today |
| 32 | Solution 2 | mistakes | Auth mistakes |
| 33 | Solution 2 | quiz | Where does the guest land? |
| 34 | Classwork 2 · AI | classwork | Classwork 2 with AI: a login and a locked page |
| 35 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 36 | Masterclass | concept | Run it, then check it |
| 37 | Masterclass | ai-prompt | The short version |
| 38 | Wrap-up | summary | Two problems, two tools |
| 39 | Wrap-up | flip-cards | What does this do? |
| 40 | Wrap-up | homework | Homework: v0.4 |
| 41 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 61 buttons, 1 input or slider, 2 quizzes, 2 timers, 5 click-to-reveal answers, 6 flip cards. Its signature demos:

- Install React Router and wrap the app — a numbered recipe on the left, terminal + code on the right.
- Who may open which door? — a table of pages × roles with ✓ and ✗ → /login.
- What would we need? — chips, the answer chip in solid blue.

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
