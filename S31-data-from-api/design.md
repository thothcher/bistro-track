# Design brief · “La livraison” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **La livraison** (Syllabus L31, 48 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “The real menu, from the API”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “La livraison”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("La livraison" — a courier brings the vegetables; the dining room is laid before the courier arrives. Teal and gold). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #071618). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 48 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Public+Sans:ital,wght@0,400..800;1,400..700&family=Playfair+Display:ital,wght@0,500..800;1,500..800&display=swap">
```

```css
  --f-display: "Playfair Display", Georgia, "Times New Roman", serif;
  --f-body: "Public Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "IBM Plex Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Playfair Display | 172px | 700 | #0d6b6b | line-height 0.9, letter-spacing -0.025em; the biggest text in the deck |
| Slide title | Playfair Display | 72px | 700 | #12292b | line-height 1, letter-spacing -0.025em |
| Statement title | Playfair Display | 104px | 700 | #12292b | line-height 0.95, letter-spacing -0.025em; problem and section slides |
| Sub-heading | Public Sans | 26px | 700 | #12292b | line-height 1.22, letter-spacing -0.01em |
| Body text | Public Sans | 16px | 400 | #12292b |  |
| Eyebrow / labels | IBM Plex Mono | 18px | 500 | #4e6567 | line-height 1.2, letter-spacing 0.14em, UPPERCASE; above every title, often with a section code |
| Code | IBM Plex Mono | 17px | 500 | #e4f3ee | line-height 1.55; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #eef4f1;
  --surface: #fbfdfc;
  --surface-2: #dce9e4;
  --ink: #12292b;
  --ink-2: #4e6567;
  --ink-3: #8aa09f;
  --line: #cfe0da;
  --accent: #0d6b6b;
  --accent-ink: #ffffff;
  --accent-on-dark: #f2c15c;
  --good: #2a7d4f;
  --bad: #c2412d;
  --warn: #a9710b;
  --letterbox: #071618;
  --on-dark: #e9f6f2;
  --dark-surface: #17383a;
  /* code panels */
  --code-bg: #0f2b2d;
  --code-fg: #e4f3ee;
  --code-dim: #7fa29d;
  --tok-keyword: #ffb86b;
  --tok-string: #9be3b0;
  --tok-fn: #7fdbd0;
  --tok-tag: #7fdbd0;
  --tok-attr: #ffd27a;
  --tok-num: #ffa27d;
  --tok-punct: #8fb3ad;
  --tok-class: #ffd27a;
  /* shape and motion */
  --card-r: 16px;
  --pill-r: 999px;
  --tag-r: 6px;
  --btn-r: 12px;
  --code-r: 16px;
  --shadow-1: 0 1px 0 rgba(18, 41, 43, .05), 0 8px 20px -12px rgba(18, 41, 43, .3);
  --shadow-2: 0 1px 0 rgba(18, 41, 43, .06), 0 22px 46px -24px rgba(18, 41, 43, .42);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --wine #0d6b6b · --wine-deep #08504f · --night #0c2426 · --brass #a46500 · --brass-soft #f2d48a · --sky #2b6cb0 · --gold #f2c15c · --gold-2 #e9ab2b · --gold-soft #fbe3a6 · --accent-wash #fff1c9. (Names such as wine or brass come from a shared kit; the values are what this deck really uses.)

Measured use — **backgrounds** (share of painted area): #eef4f1 70% · #fbfdfc 7.9% · #0c2426 6.4% · #0f2b2d 5.5% · #ffffff 3.1% · #f6f1e7 1.4%.
**Text** (share of characters): #12292b 54.4% · #4e6567 20.5% · #e4f3ee 5.8% · #ffffff 3.4% · #7fa29d 1.7% · #f4f5f6 1.5%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 6px, 16px, 8px, 999px.
- Shadows (most used): `#12292b/5% 0px 1px 0px 0px, #12292b/30% 0px 8px 20px -12px` and `#12292b/6% 0px 1px 0px 0px, #12292b/42% 0px 22px 46px -24px`.
- Borders (most used): 1px solid #cfe0da · 1px solid #ddd2bf · 4px solid #e9ab2b.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: l31ride, l31shim, l31gone, l31arrive, l31drop, l31in, l31pop, s31shim, s31flash, s31pulse, s31in-up.

## 7. Identity — what makes it recognisable

**Concept:** "La livraison" — a courier brings the vegetables; the dining room is laid before the courier arrives. Teal and gold.

- Pale mint-grey background; deep teal serif titles (Playfair Display); gold italic "Bonjour!".
- Public Sans body, IBM Plex Mono labels; gold tag labels; teal pill for the current phase.
- A paper delivery note ("BON DE LIVRAISON") lists the topics as delivery lines; a croissant photo with a "200 OK" tag.
- Mistake cards: pale red row with ✗ and the wrong code, pale green row with ✓ and the fix.

**Cover:** "Bonjour!", lecture tag, big teal serif title, lead, meta grid (Theme · Le Bistro today · Your project · Length). Right: the tilted delivery note and a photo card overlapping it.

**Imagery:** 23 images (23 local photos or screenshots), 111 SVG drawings and icons; dark slides: 4 of 48.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L31") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L31 · Data from the API"); on the right ‹ › buttons and a counter "07 / 48". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (6×), left (5×), draw (2×), wipe (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 15 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| concept | 5 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| quiz | 3 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| recipe | 3 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| classwork | 3 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| flip-cards | 2 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| mistakes | 1 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| code | 1 | Code slide: a dark code panel with a file-name tab and a Copy button; the important lines highlighted per step; a short explanation beside it. |
| summary | 1 | Summary: rows of problem → tool, one line each. |
| closing | 1 | Closing: a dark "Thank you / Merci" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | La livraison |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | quiz | Quiz 1 of 2: cart.push(dish); setCart(cart); The screen d… |
| 07 | Questions | quiz | Quiz 2 of 2: The cart total is shown in the header. Where… |
| 08 | Questions | homework | Homework: show your v0.2 |
| 09 | Problem 1 | concept | How a request travels |
| 10 | Problem 1 | statement-dark | Our menu is a photocopy |
| 11 | Problem 1 | live-demo | Two sites, one kitchen |
| 12 | Problem 1 | live-demo | Ask the kitchen: GET |
| 13 | Problem 1 | live-demo | Choose the endpoints |
| 14 | Problem 1 | live-demo | React draws first, the answer comes later |
| 15 | Problem 1 | live-demo | Where does the fetch go? |
| 16 | Problem 1 | live-demo | Fetch in the component body |
| 17 | Problem 1 | what-would-we-need | What would we need? |
| 18 | Solution 1 | concept | useEffect in one picture |
| 19 | Solution 1 | live-demo | CORS and the proxy |
| 20 | Solution 1 | recipe | Recipe: the whole menu comes from the API |
| 21 | Solution 1 | live-demo | Every request has more than one ending |
| 22 | Solution 1 | recipe | Recipe: the categories too, and the file is gone |
| 23 | Solution 1 | live-demo | The dependency array decides |
| 24 | Solution 1 | live-demo | The life of an effect |
| 25 | Solution 1 | live-demo | Why two requests? |
| 26 | Solution 1 | mistakes | When effects go wrong |
| 27 | Solution 1 | quiz | Which dependencies? |
| 28 | Solution 1 | live-demo | A click or an appearance? |
| 29 | Classwork 1 | classwork | Classwork 1 · warm-up: the lab |
| 30 | Classwork 1 | classwork | Classwork 1: products from DummyJSON |
| 31 | Break | break (dark) | Pause café |
| 32 | Problem 2 | statement-dark | The slow courier wins |
| 33 | Problem 2 | code | The menu grew |
| 34 | Problem 2 | live-demo | The race condition |
| 35 | Problem 2 | what-would-we-need | What would we need now? |
| 36 | Solution 2 | recipe | Recipe: call back the old courier |
| 37 | Solution 2 | live-demo | Same clicks, new result |
| 38 | Solution 2 | live-demo | You might not need an effect |
| 39 | Solution 2 | concept | The page at the end of today |
| 40 | Classwork 2 · AI | classwork | Classwork 2 with AI: a safe request |
| 41 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 42 | Masterclass | concept | Run it, then check it |
| 43 | Masterclass | ai-prompt | The short version |
| 44 | Wrap-up | summary | Two problems, two toolboxes |
| 45 | Wrap-up | flip-cards | Vocabulary: the words of today |
| 46 | Wrap-up | flip-cards | What does this do? |
| 47 | Wrap-up | homework | Homework: v0.3 |
| 48 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 111 buttons, 1 input or slider, 3 quizzes, 3 timers, 13 click-to-reveal answers, 18 flip cards. Its signature demos:

- React draws first. The answer comes later — a browser frame plus a timeline: what React renders at 0 ms, +1 ms, +0.5 s…
- When effects go wrong — four mistake cards (async effect, missing dependency, object dependency, trusting fetch).
- HTTP lab — a 3D drum of GET / POST / PUT / DELETE sending packets between a server and devices.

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
