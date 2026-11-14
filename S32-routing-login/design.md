# Design brief · “Le maître d’” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Le maître d’** (Syllabus L32, 51 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “Pages, a dish page, a login”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Le maître d’”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Le maître d’" — reads your reservation, leads you to your table, keeps the kitchen door shut. Plum and gold, a grand restaurant). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #140a1a). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 51 slides for 2 hours · one break).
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

**Concept:** "Le maître d’" — reads your reservation, leads you to your table, keeps the kitchen door shut. Plum and gold, a grand restaurant.

- Pale lilac background; high-contrast Didone serif titles (Bodoni Moda) in deep plum; gold-orange italic "Bonjour!".
- Nunito Sans body, Source Code Pro code; outlined tag labels; problem slides on a dark plum background with an arched food photo.
- A reservation book card ("RÉSERVATIONS · TABLE 51") with times, paths and handwritten-style names; a purple ribbon bookmark; an address bar.

**Cover:** "Bonjour!", lecture tag, a big plum serif title, lead, meta grid. Right: an address bar ("lebistro.app/menu/5"), the reservation book card and a plate photo with a "TABLE 5" tag.

**Imagery:** 16 images (16 local photos or screenshots), 132 SVG drawings and icons; dark slides: 4 of 51.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L32") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is highlighted. On the right a clock (time since the start) and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L32 · Routing, login and guards"); on the right ‹ › buttons and a counter "07 / 51". A thin progress line in the accent colour.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (11×), left (5×), wipe (1×)); going back hides them again.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 17 | Live demo: controls (buttons, sliders, inputs) on one side, the live result and big number readouts on the other, one sentence that says what to notice. Everything is simulated inside the page. |
| route | 6 | Today’s route: the lecture phases as numbered stops (with minutes) and where the running project is today. |
| concept | 4 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide. |
| quiz | 3 | Quiz: the question large on the left (or on top), 3–4 answer rows A–D on the right; keys 1–4 or click; wrong answers shake red, the right one turns green and shows a one-line explanation; a small "reset" link. |
| classwork | 3 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click. |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Done when" checklist and the due line. |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on a dark background, often with a photo filling one half. |
| what-would-we-need | 2 | "What would we need?": 4–6 pill chips appear one per key press; the last chip is the answer, filled with the accent colour. |
| mistakes | 2 | Mistakes: 2–4 cards, each with the wrong code (red ✗), the error the student will see, and the fix (green ✓). |
| recipe | 2 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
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
| 01 | Hello | cover | Le maître d' |
| 02 | Hello | route | Today's menu |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | quiz | Quiz 1 of 2: useEffect(load) has no second argument, and … |
| 07 | Questions | quiz | Quiz 2 of 2: In development the Network tab shows two req… |
| 08 | Questions | homework | Homework: show your v0.3 |
| 09 | Problem 1 | statement-dark | Send me the link |
| 10 | Problem 1 | live-demo | One address for everything |
| 11 | Problem 1 | live-demo | What an address can say |
| 12 | Problem 1 | what-would-we-need | What would we need? |
| 13 | Solution 1 | route | Why a router? |
| 14 | Solution 1 | live-demo | From a click to the screen |
| 15 | Solution 1 | route | The router reads the address |
| 16 | Solution 1 | live-demo | Link, not a |
| 17 | Solution 1 | live-demo | One frame, many pages |
| 18 | Solution 1 | route | Recipe: the routes |
| 19 | Solution 1 | live-demo | Recipe: the dish page |
| 20 | Solution 1 | live-demo | State in the address |
| 21 | Solution 1 | live-demo | 404, redirects and Back |
| 22 | Solution 1 | live-demo | Refresh on Vercel: 404 |
| 23 | Solution 1 | mistakes | When routing goes wrong |
| 24 | Solution 1 | quiz | Which route matches? |
| 25 | Classwork 1 | classwork | Classwork 1 · warm-up: the lab |
| 26 | Classwork 1 | classwork | Classwork 1: your pages |
| 27 | Break | break (dark) | Pause café |
| 28 | Problem 2 | statement-dark | A door for the staff |
| 29 | Problem 2 | live-demo | Every door is open |
| 30 | Problem 2 | live-demo | The server forgets you |
| 31 | Problem 2 | what-would-we-need | What would we need now? |
| 32 | Solution 2 | concept | Another method: POST |
| 33 | Solution 2 | live-demo | A login is a POST |
| 34 | Solution 2 | live-demo | Inside the token |
| 35 | Solution 2 | recipe | Recipe: the login page |
| 36 | Solution 2 | recipe | Recipe: the session in App |
| 37 | Solution 2 | live-demo | The guard is a doorman |
| 38 | Solution 2 | route | Recipe: RequireAuth |
| 39 | Solution 2 | live-demo | The 2-minute token |
| 40 | Solution 2 | live-demo | A sign on the door, not a lock |
| 41 | Solution 2 | live-demo | Put the login in order |
| 42 | Solution 2 | mistakes | When auth goes wrong |
| 43 | Solution 2 | concept | The house at the end of today |
| 44 | Classwork 2 · AI | classwork | Classwork 2 with AI: a login and a locked page |
| 45 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 46 | Masterclass | concept | Run it, then check it |
| 47 | Masterclass | ai-prompt | The short version |
| 48 | Wrap-up | summary | Two problems, two toolboxes |
| 49 | Wrap-up | flip-cards | What does this do? |
| 50 | Wrap-up | homework | Homework: v0.4 |
| 51 | Wrap-up | closing (dark) | Merci |

## 11. Demos — the heart of the deck

The original has 141 buttons, 7 inputs and sliders, 3 quizzes, 3 timers, 4 click-to-reveal answers, 6 flip cards. Its signature demos:

- The router reads the address — type a path; the route table highlights the match and a side panel shows params.
- A door for the staff — dark plum problem slide with a large arched photo.
- Quiz from last time — A–D rows, question in serif with inline code chips.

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
