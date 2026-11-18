# Design brief · “Mallory wants your data” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Mallory wants your data** (Syllabus L60 · Security Day II, 55 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “Hearth, a web shop”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Mallory wants your data”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Mallory wants your data." — play both sides: break a shop like an attacker, then fix it like the developer who gets the 3 a.m. call. A classified dossier). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #000000). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 55 slides for two hours).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

Fonts: Big Shoulders Display, IBM Plex Sans, JetBrains Mono, Special Elite (self-hosted in the original; all of them are on Google Fonts).

```css
  --f-display: "Big Shoulders Display", "Arial Narrow", Impact, "Segoe UI", sans-serif;
  --f-body: "IBM Plex Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
  --f-type: "Special Elite", "Courier New", monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Big Shoulders Display | 188px | 900 | #f4f5f6 | line-height 0.9, letter-spacing 0.005em, UPPERCASE; the biggest text in the deck |
| Slide title | Big Shoulders Display | 58px | 800 | #f4f5f6 | line-height 0.95, letter-spacing 0.005em, UPPERCASE |
| Statement title | Big Shoulders Display | 92px | 800 | #f4f5f6 | line-height 0.9, letter-spacing 0.005em, UPPERCASE; problem and section slides |
| Sub-heading | IBM Plex Sans | 25px | 700 | #f4f5f6 | line-height 1.2 |
| Body text | IBM Plex Sans | 18px | 400 | #bdb8ac | line-height 1.3 |
| Eyebrow / labels | JetBrains Mono | 18px | 600 | #ffffff/62% | line-height 1.2, letter-spacing 0.16em, UPPERCASE; above every title, often with a section code |
| Code | JetBrains Mono | 17.2px | 400 | #f4efe4 | line-height 1.4; inside dark code panels |

## 5. Colours

```css
:root {
  --bg: #0b0b0d;
  --bg-2: #101013;
  --surface: #17171b;
  --surface-2: #212127;
  --surface-3: #2d2d35;
  --ink: #f4efe4;
  --ink-2: #bdb8ac;
  --ink-3: #85817a;
  --line: rgba(244,239,228, .17);
  --accent: #35d0ff;
  --accent-ink: #05141a;
  --accent-on-dark: #35d0ff;
  --good: #b4ff3c;
  --bad: #ff3b30;
  --warn: #ffc21a;
  --letterbox: #000000;
  /* code panels */
  --code-bg: #09090b;
  --code-fg: #f2ede0;
  --code-dim: #85817a;
  --tok-keyword: #ff7a6b;
  --tok-string: #c9ff6a;
  --tok-fn: #8fe3ff;
  --tok-tag: #ffd24d;
  --tok-attr: #c9b6ff;
  --tok-num: #ffa56b;
  --tok-punct: #8d8a82;
  --tok-class: #ffd24d;
  /* shape and motion */
  --card-r: 0;
  --pill-r: 0;
  --tag-r: 0;
  --btn-r: 0;
  --code-r: 0;
  --shadow-1: none;
  --shadow-2: none;
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --atk #ff3b30 · --atk-2 #ff9a90 · --def #b4ff3c · --def-2 #dcff95 · --net #35d0ff · --net-2 #a6e9ff · --vio #b69cff · --lime #c8f43a · --orange #ff8a3d · --topic #35d0ff · --paper #f1ebdd · --paper-2 #e2dac6 · --paper-ink #1a170f.

Measured use — **backgrounds** (share of painted area): #0b0b0d 79.1% · #17171b 8.9% · #08080a 4.4% · #f1ebdd 1% · #212127 0.9% · #b4ff3c 0.8%.
**Text** (share of characters): #bdb8ac 28.9% · #f4f5f6 13.3% · #f4efe4 12.4% · #f2ede0 7.2% · #85817a 5.4% · #0b0b0d 3.8%.
Keep these proportions: the background colour dominates, one accent is used sparingly, good/bad/warn only for meaning.

## 6. Shapes, depth and motion

- Corner radius (most used, measured): square corners.
- Shadows (most used): `#212127 6px 6px 0px 0px` and `#f4efe4 6px 6px 0px 0px`.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Keyframe animations defined by this deck: live, wireflow, owned, ring, shackle, steam, halo, blink, kb, gl-a, gl-b, tape, pinbeat.

## 7. Identity — what makes it recognisable

**Concept:** "Mallory wants your data." — play both sides: break a shop like an attacker, then fix it like the developer who gets the 3 a.m. call. A classified dossier.

- Near-black background on every slide; condensed UPPERCASE display (Big Shoulders Display); IBM Plex Sans body; JetBrains Mono code; Special Elite typewriter for dossier notes.
- Three meaning colours: attacker red, defender lime, network cyan. Square corners everywhere (radius 0), no shadows.
- Duotone photos (green or grey tinted) as full-bleed slide backgrounds; a red "CLASSIFIED" stamp label; lime "DEFENDER VIEW" tags.
- A yellow-black caution tape across the cover listing the attacks; code lines highlighted red (bad) and green (fixed).

**Cover:** A red "CLASSIFIED" label, a four-line uppercase title with the last word in red, lead, two meta items. Right: a hooded figure with a glowing mask. Bottom: a yellow caution tape marquee: STOLEN KEYS × POISONED PACKAGES × CROSS-SITE SCRIPTING × …

**Imagery:** 0 images, 250 SVG drawings and icons; dark slides: 55 of 55.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("SEC") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Security Day · OWASP Top 10, secrets, input validation"); on the right ‹ › buttons and a counter "07 / 55". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: left (45×), draw (26×), pop (22×), zoom (8×), curtain (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| statement-dark | 17 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| live-demo | 11 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| diagram | 7 | Diagram: boxes and arrows or wires that build one step at a time; labels in the mono font. |
| quiz | 3 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| route | 2 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| recipe | 2 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Ask · Format · Tone) with a Copy button, then "run it, then check it" checks. |
| cover | 1 | Title slide — see section 7, "Cover". |
| questions | 1 | Questions from last time: 2–3 cards whose answers sit under a cover you click to reveal. |
| what-would-we-need | 1 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| break | 1 | Break: a calm slide with a big "Start the break" button that opens the full-screen countdown. |
| mistakes | 1 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| flip-cards | 1 | Flip cards: about six cards ("What does this do?") that turn over on click to show the answer. |
| closing | 1 | Closing: a dark "Thank you" slide with a one-line teaser that plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover (dark) | Mallory wants your data |
| 02 | Hello | statement-dark | Mission briefing |
| 03 | Hello | statement-dark | Three kinds of hackers |
| 04 | Hello | statement-dark | Your shop, version by version |
| 05 | Hello | statement-dark | Before and after today |
| 06 | Questions | questions (dark) | Questions from last time |
| 07 | Questions | homework (dark) | Homework: show your shop and its Network tab |
| 08 | Problem 1 | statement-dark | The internet never closes |
| 09 | Problem 1 | diagram (dark) | Anatomy of a heist |
| 10 | Problem 1 | diagram (dark) | Who is connected to what |
| 11 | Problem 1 | diagram (dark) | Where it can go wrong |
| 12 | Problem 1 | what-would-we-need (dark) | What would we need? |
| 13 | Solution 1 | statement-dark | The OWASP Top 10 |
| 14 | Solution 1 | live-demo (dark) | A01: change one number |
| 15 | Solution 1 | route (dark) | A01: deny by default |
| 16 | Solution 1 | live-demo (dark) | A05: text becomes code (SQL) |
| 17 | Solution 1 | recipe (dark) | A05: parameters, not glue |
| 18 | Solution 1 | diagram (dark) | A05: a script in the page (XSS) |
| 19 | Solution 1 | live-demo (dark) | A05: text, HTML, or sanitized |
| 20 | Solution 1 | statement-dark | A05: four layers against XSS |
| 21 | Solution 1 | quiz (dark) | Quick check: where is the hole? |
| 22 | Solution 1 | live-demo (dark) | A04: the coffee-shop Wi-Fi |
| 23 | Solution 1 | live-demo (dark) | A04: if the database leaks |
| 24 | Solution 1 | live-demo (dark) | A07: guess, guess, guess |
| 25 | Solution 1 | diagram (dark) | A03: a poisoned package |
| 26 | Solution 1 | statement-dark | A03: know what you ship |
| 27 | Solution 1 | live-demo (dark) | A02: lock the doors |
| 28 | Solution 1 | statement-dark | The other four |
| 29 | Solution 1 | quiz (dark) | Quick check: the webhook |
| 30 | Classwork 1 | classwork (dark) | Classwork 1: audit your own shop |
| 31 | Break | break (dark) | Break |
| 32 | Problem 2 | statement-dark | A key worth a fortune |
| 33 | Problem 2 | live-demo (dark) | Secret or public? |
| 34 | Problem 2 | diagram (dark) | Four ways a secret gets out |
| 35 | Problem 2 | statement-dark | View source: ten seconds |
| 36 | Solution 2 | live-demo (dark) | Keys live on the server |
| 37 | Solution 2 | route (dark) | Recipe: env, server-only, route |
| 38 | Solution 2 | live-demo (dark) | If it leaks: rotate first |
| 39 | Problem 2 | statement-dark | The form that lies |
| 40 | Problem 2 | live-demo (dark) | Edit and resend |
| 41 | Solution 2 | diagram (dark) | The trust boundary |
| 42 | Solution 2 | recipe (dark) | Recipe: validate on the server with Zod |
| 43 | Solution 2 | statement-dark | Where does the text go? |
| 44 | Solution 2 | mistakes (dark) | Four validation mistakes |
| 45 | Solution 2 | quiz (dark) | Quick check: validation |
| 46 | Solution 2 | statement-dark | Layers: the Swiss cheese |
| 47 | Classwork 2 · AI | classwork (dark) | Classwork 2 with AI: a secure checkout |
| 48 | Masterclass | ai-prompt (dark) | Masterclass: harden Hearth in one prompt |
| 49 | Masterclass | statement-dark | Run it, then attack it |
| 50 | Masterclass | ai-prompt (dark) | The short version |
| 51 | Wrap-up | statement-dark | Three problems, three habits |
| 52 | Wrap-up | flip-cards (dark) | Which OWASP item is it? |
| 53 | Wrap-up | statement-dark | Ten rules for a shop that sleeps well |
| 54 | Wrap-up | homework (dark) | Homework: the security pass |
| 55 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 95 buttons, 5 inputs and sliders, 3 quizzes, 2 timers, 3 click-to-reveal answers, 6 flip cards. Its signature demos:

- Parameters, not string glue — four numbered steps beside code with the vulnerable line in red and the fix in green, plus a psql panel.
- Attack simulations — a shop page you attack (XSS, leaked keys, broken access) with live result panels.
- Audit your own shop — classwork tiers, a 15:00 timer, a "Done when" checklist and a yellow "Stuck?" command card.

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
