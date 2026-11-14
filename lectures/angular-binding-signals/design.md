# Design brief · “Wiring” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Wiring** (Angular, 43 slides, IT Step). Everything below section 1 was measured from the real deck.

## 1. Your lecture — fill this in

```text
LECTURE TOPIC:
COURSE AND NUMBER:
AUDIENCE:
LENGTH:               2 h, one break
SLIDE LANGUAGE:       English
KEY POINTS (3–6):
RUNNING EXAMPLE:
TWO PROBLEMS TO SOLVE:
```

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: one small project used on every slide). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Wiring”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Wiring" — the class and the template talk through four kinds of wires. Clean lilac product look). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #17121f). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 43 slides for 2 h, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Hanken+Grotesk:wght@400..700&family=Spline+Sans+Mono:wght@400..600&display=swap">
```

```css
  --f-display: "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif;
  --f-body: "Hanken Grotesk", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Spline Sans Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Bricolage Grotesque | 300px | 780 | #17121f | line-height 0.88, letter-spacing -0.026em; the biggest text in the deck |
| Slide title | Bricolage Grotesque | 68px | 720 | #17121f | line-height 1.02, letter-spacing -0.018em |
| Statement title | Bricolage Grotesque | 100px | 720 | #17121f | line-height 0.94, letter-spacing -0.018em; problem and section slides |
| Sub-heading | Bricolage Grotesque | 38px | 760 | #17121f | line-height 1.05, letter-spacing -0.025em |
| Body text | Hanken Grotesk | 22px | 400 | #4f4862 | line-height 1.45 |
| Eyebrow / labels | Spline Sans Mono | 18px | 600 | #4f4862 | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | Spline Sans Mono | 18.9px | 400 | #4f4862 | line-height 1.45; code text |

## 5. Colours

```css
:root {
  --bg: #f2f0f5;
  --surface: #ffffff;
  --surface-2: #e8e4ee;
  --ink: #17121f;
  --ink-2: #4f4862;
  --ink-3: #857d96;
  --accent: #b8157f;
  --accent-ink: #ffffff;
  --accent-on-dark: #ff7cc0;
  --good: #11845a;
  --bad: #d0263f;
  --warn: #b86200;
  --letterbox: #17121f;
  /* code panels */
  --code-bg: #ffffff;
  --code-fg: #241d33;
  --code-dim: #958ca8;
  --tok-keyword: #2c2440;
  --tok-string: #8a4f12;
  --tok-fn: #1f5f8b;
  --tok-tag: #26335a;
  --tok-attr: #6d6383;
  --tok-num: #a3401c;
  --tok-punct: #9a92ab;
  --tok-class: #0e6070;
  /* shape and motion */
  --card-r: 8px;
  --pill-r: 999px;
  --tag-r: 5px;
  --btn-r: 6px;
  --code-r: 10px;
  --shadow-1: 0 1px 1px rgba(23, 18, 31, .04), 0 2px 8px rgba(23, 18, 31, .05), 0 18px 34px -20px rgba(23, 18, 31, .24);
  --shadow-2: 0 2px 6px rgba(23, 18, 31, .06), 0 30px 60px -30px rgba(23, 18, 31, .38);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --in #6a2fe0 · --out #e0243c · --two #b8157f · --sig #0b8a62 · --dir #c46a00 · --cmp #1f5fc4 · --flow #0b7285 · --field #f5f3f8.

Measured use — **backgrounds** (share of painted area): #f2f0f5 74.5% · #ffffff 20.5% · #fbe6f2 0.8% · #f5f3f8 0.8% · #17121f/7% 0.7% · #f9eaf3 0.7%.
**Text** (share of characters): #4f4862 32.3% · #17121f 23.3% · #241d33 7.7% · #857d96 5.3% · #9a92ab 4.3% · #8a4f12 4.3%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 8px, 10px, 5px.
- Shadows (most used): `#17121f/4% 0px 1px 1px 0px, #17121f/5% 0px 2px 8px 0px, #17121f/24% 0px 18px 34px -20px` and `#17121f/6% 0px 2px 6px 0px, #17121f/38% 0px 30px 60px -30px`.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: flash, logIn, pcIn.

## 7. Identity — what makes it recognisable

**Concept:** "Wiring" — the class and the template talk through four kinds of wires. Clean lilac product look.

- Very light lilac-grey background with a dot grid; heavy grotesque titles (Bricolage Grotesque) in near-black; Hanken Grotesk body; Spline Sans Mono labels.
- Binding colours: violet, red and magenta curved wires with small labels ([( )], [ ], ( )); white cards with soft shadow and coloured top borders.
- Pink accent for eyebrows and the active phase; browser mock frames for live previews.

**Cover:** Huge one-word title "Wiring" on the left, lead paragraph and meta (Theme · Angular · Length) on the right; underneath, a class card and a template card connected by four coloured curved wires.

**Imagery:** 1 image (1 local photos or screenshots), 102 SVG drawings and icons; dark slides: 0 of 43.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("NG/BIND") and the lecture phases as a small mono rail (Q&A · Recap · Problem · First look · Classwork · Deep dive · Summary · AI lab); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Angular / Data binding, signals and directives"); on the right ‹ › buttons and a counter "07 / 43". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 13 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| code | 10 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| concept | 5 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| diagram | 3 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| questions | 2 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| quiz | 2 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| mistakes | 1 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Recap → Problem → First look → Classwork → Deep dive → Summary → AI lab.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | Wiring |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Recap | code | A component is a class plus a template |
| 05 | Recap | quiz | Why is the card missing? |
| 06 | Problem | live-demo | Type a name. Then press Reset. |
| 07 | First look | diagram | Four wires |
| 08 | First look | live-demo | Interpolation |
| 09 | First look | live-demo | Property binding |
| 10 | First look | live-demo | disabled=false still disables the button |
| 11 | First look | live-demo | One class, one style, one attribute |
| 12 | First look | live-demo | Event binding |
| 13 | First look | live-demo | Both directions, by hand |
| 14 | First look | code | Banana in a box |
| 15 | First look | concept | One line, two bindings |
| 16 | First look | live-demo | Can't bind to ngModel |
| 17 | First look | quiz | Which line is two-way? |
| 18 | Classwork | classwork | Classwork: a live preview card |
| 19 | Deep dive | diagram | Part 2: what flows through the wires |
| 20 | Deep dive | live-demo | A signal is a value that tells Angular when it changes |
| 21 | Deep dive | code | signal, computed, effect |
| 22 | Deep dive | mistakes | ngModel with a signal |
| 23 | Deep dive | live-demo | ngModel on every kind of input |
| 24 | Deep dive | concept | What is a directive? |
| 25 | Deep dive | live-demo | Directive or not? |
| 26 | Deep dive | concept | Same brackets, three kinds of target |
| 27 | Deep dive | code | Your own directive |
| 28 | Deep dive | code | @if and @for are not directives |
| 29 | Deep dive | live-demo | Two-way binding for your own component |
| 30 | Deep dive | code | Before signals: @Input and @Output |
| 31 | Deep dive | code | Filters 1: the child gets one product |
| 32 | Deep dive | code | Filters 2: signals in, one computed out |
| 33 | Deep dive | code | Filters 3: the template plugs it together |
| 34 | Deep dive | live-demo | Filters 4: watch the signals |
| 35 | Deep dive | classwork | Two fields, one value |
| 36 | Summary | diagram | Every wire from today |
| 37 | Summary | flip-cards | What does this do? |
| 38 | Summary | questions | Exit question |
| 39 | outro | homework | Homework |
| 40 | AI lab | concept | AI lab: today in one prompt |
| 41 | AI lab | concept | AI lab: the prompt |
| 42 | AI lab | code | AI lab: review what came back |
| 43 | outro | closing | Thank you |

## 11. Demos — the heart of the deck

The original has 59 buttons, 23 inputs and sliders, 2 quizzes, 2 timers, 5 click-to-reveal answers, 6 flip cards. Its signature demos:

- Both directions, by hand — inputs and a live preview card with an in-sync table (field / in the class / in the box).
- A directive is a class that gives an element new behaviour — three cards (Component, Attribute directive, *ngIf/*ngFor) with coloured top borders.
- The page is empty — an error message and four answers (recap question).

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
