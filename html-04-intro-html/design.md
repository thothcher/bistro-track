# Design brief · “The Document” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **The Document** (H/04, 25 slides, IT Step). Everything below section 1 was measured from the real deck.

## 1. Your lecture — fill this in

```text
LECTURE TOPIC:
COURSE AND NUMBER:
AUDIENCE:
LENGTH:               2 hours, one break
SLIDE LANGUAGE:       English
KEY POINTS (3–6):
RUNNING EXAMPLE:
TWO PROBLEMS TO SOLVE:
```

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “A restaurant menu page”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “The Document”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original (A clean technical sheet: the document as a precise object. Calm, grid-paper, very readable). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #0a0e13). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 25 slides for 2 hours, one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Instrument+Sans:ital,wdth,wght@0,75..100,400..700;1,75..100,400..700&family=JetBrains+Mono:wght@400..700&display=swap">
```

```css
  --f-display: "Bricolage Grotesque", "Segoe UI", system-ui, sans-serif;
  --f-body: "Instrument Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Bricolage Grotesque | 140.8px | 740 | #0a0e13 | line-height 0.88, letter-spacing -0.032em; the biggest text in the deck |
| Slide title | Bricolage Grotesque | 68px | 700 | #0a0e13 | line-height 1.04, letter-spacing -0.02em |
| Statement title | Bricolage Grotesque | 96px | 700 | #0a0e13 | line-height 0.98, letter-spacing -0.026em; problem and section slides |
| Sub-heading | Bricolage Grotesque | 44px | 650 | #0a0e13 | line-height 1.12, letter-spacing -0.015em |
| Body text | Instrument Sans | 22px | 400 | #4a5563 | line-height 1.45 |
| Eyebrow / labels | JetBrains Mono | 18px | 600 | #4a5563 | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | JetBrains Mono | 18px | 500 | #dfe7f1 | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #eceff3;
  --surface: #ffffff;
  --surface-2: #dfe4ea;
  --ink: #0a0e13;
  --ink-2: #4a5563;
  --ink-3: #8792a0;
  --accent: #c84718;
  --accent-ink: #ffffff;
  --accent-on-dark: #f07a4e;
  --good: #137a43;
  --bad: #c92a2a;
  --warn: #b55c00;
  --letterbox: #0a0e13;
  /* code panels */
  --code-bg: #0d1520;
  --code-fg: #dfe7f1;
  --code-dim: #63758a;
  --tok-keyword: #c79bf2;
  --tok-string: #a6e3a1;
  --tok-fn: #89b4fa;
  --tok-tag: #f07a4e;
  --tok-attr: #f9cc6c;
  --tok-num: #fab387;
  --tok-punct: #8a9bb0;
  --tok-class: #f9cc6c;
  /* shape and motion */
  --card-r: 0px;
  --pill-r: 999px;
  --tag-r: 0px;
  --shadow-1: 0 1px 1px rgba(16, 18, 20, .03), 0 2px 6px rgba(16, 18, 20, .04), 0 14px 32px -12px rgba(16, 18, 20, .12);
  --shadow-2: 0 1px 1px rgba(16, 18, 20, .04), 0 8px 18px rgba(16, 18, 20, .06), 0 40px 80px -32px rgba(16, 18, 20, .28);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

Measured use — **backgrounds** (share of painted area): #eceff3 70.6% · #ffffff 17% · #0d1520 3.3% · #0d1218 3.2% · #0a0e13 1.4% · #faeeea 1%.
**Text** (share of characters): #4a5563 54.6% · #0a0e13 20.4% · #eceff3 4.6% · #8792a0 4.1% · #a6e3a1 3% · #c84718 2.8%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 16px, 50%.
- Shadows (most used): `#101214/3% 0px 1px 1px 0px, #101214/4% 0px 2px 6px 0px, #101214/12% 0px 14px 32px -12px` and `#101214/4% 0px 1px 1px 0px, #101214/6% 0px 8px 18px 0px, #101214/28% 0px 40px 80px -32px`.
- Borders (most used): 2px solid #0a0e13/18% · 2px solid #c84718/45% · 2px solid #137a43/45%.
- Slide content area: padding 136px 0px 118px 144px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).

## 7. Identity — what makes it recognisable

**Concept:** A clean technical sheet: the document as a precise object. Calm, grid-paper, very readable.

- Cool light-grey background with a faint square grid; white cards with a 1px hairline and almost no radius (cards are square).
- Very heavy, tightly tracked grotesque titles (Bricolage Grotesque ~700–740) in near-black; body in Instrument Sans grey.
- Every slide starts with a mono UPPERCASE eyebrow that carries a section code in the accent colour, e.g. "S/04 THE VIEWPORT META", "E/03 HIERARCHY MATTERS".
- One burnt-orange accent, used sparingly (eyebrow codes, markers, the active phase in the top rail). Good/bad callouts are pale green / pale peach blocks.
- Code lives in dark navy panels with a small file-name tab ("index.html").

**Cover:** Huge two-line title on the left (about 140px), a grey lead line under it, a 2×2 meta grid (Theme · Project · Elements today · Length), and a dark code window that rises from the bottom edge showing the first lines of the topic code.

**Imagery:** 0 images, 18 SVG drawings and icons; dark slides: 1 of 25.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("H/04") and the lecture phases as a small mono rail (Q&A · Problem · Structure · Elements · Btn vs Link · Summary); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("HTML & CSS / Lecture 04 / Document structure and content elements"); on the right ‹ › buttons and a counter "07 / 25". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (a short fade-and-rise); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| code | 9 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| concept | 5 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| live-demo | 2 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| cover | 1 | Title slide — see section 7, "Cover". |
| route | 1 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| quiz | 1 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Q&A → Problem → Structure → Elements → Btn vs Link → Summary.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | intro | cover | The Document |
| 02 | intro | route | Today's route |
| 03 | Q&A | questions | Questions from last time |
| 04 | Problem | concept | A page with no structure |
| 05 | Structure | code | The minimal valid document |
| 06 | Structure | quiz | What DOCTYPE does |
| 07 | Structure | concept | What goes in the head |
| 08 | Structure | code | The viewport meta tag |
| 09 | Structure | concept | Document anatomy |
| 10 | Structure | live-demo | Head or body? |
| 11 | Structure | classwork | Classwork 1 · The skeleton |
| 12 | Elements | concept | Content elements |
| 13 | Elements | code | Headings h1–h6 |
| 14 | Elements | concept | Heading hierarchy |
| 15 | Elements | code | Lists: ul, ol, dl |
| 16 | Elements | code | Links: the a element |
| 17 | Elements | code | Images: the img element |
| 18 | Elements | code | How attributes work |
| 19 | Btn vs Link | code | Button or link? |
| 20 | Btn vs Link | code | The button type attribute |
| 21 | Btn vs Link | live-demo | Quiz: button or link? |
| 22 | Btn vs Link | classwork | Classwork 2 · Restaurant menu page |
| 23 | Summary | flip-cards | Summary |
| 24 | Summary | homework | Homework |
| 25 | outro | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 19 buttons, 0 inputs and sliders, 1 quiz, 13 click-to-reveal answers, 6 flip cards. Its signature demos:

- Head or body? — six cards with code, each with a grey "ANSWER" cover the lecturer clicks to reveal.
- Good outline vs broken outline — two side-by-side panels with indented code, the broken lines marked in the accent colour.
- With / without — two stacked callouts (pale peach = without, pale green = with) next to the code that makes the difference.
- Button or link? — a quick quiz with A–D options.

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
