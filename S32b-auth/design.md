# Design brief · “Login and guards” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **Login and guards** (Syllabus L32 · part 2, 42 slides, IT Step). Everything below section 1 comes from the real deck (its CSS, its slides and a count of its controls on 16 Nov 2026).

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “A login page, a kitchen for the staff”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “Login and guards”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("Who are you?" — a staff key card taps the reader on the kitchen door and the light turns green. Sage paper, badge green, key brass, lock red). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos: Unsplash image URLs, or a labelled placeholder box if you cannot link one.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #08110e). All sizes in this brief are px on that stage.
3. About one slide per 3 minutes of LENGTH (the original has 42 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Expect:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500..800&family=Albert+Sans:ital,wght@0,400..800;1,400..600&family=Chivo+Mono:wght@400..700&display=swap">
```

```css
  --f-display: "Sora", "Segoe UI", system-ui, sans-serif;
  --f-body: "Albert Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Chivo Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Sora | 150px | 700 | #14201c, second line #0f6a50 | line-height 0.95, letter-spacing -0.035em; the biggest text in the deck |
| Statement title | Sora | 64px | 700 | #14201c | line-height 1.04, letter-spacing -0.035em; most slide titles |
| Slide title (recipes) | Sora | 44px | 700 | #14201c | line-height 1.08 |
| Lead | Albert Sans | 31px | 400 | #4b5c55 | line-height 1.42 |
| Body text | Albert Sans | 20px | 500 | #14201c | line-height 1.45 |
| Eyebrow / labels | Chivo Mono | 18px | 600 | #4b5c55 | letter-spacing 0.12em, UPPERCASE; the tag before it is a green pill with a glowing LED dot |
| Code | Chivo Mono | 15–17px | 500 | #e3eee8 | line-height 1.55; inside dark green code panels |

No italic titles: every heading is upright.

## 5. Colours

```css
:root {
  --bg: #edf1ed;
  --surface: #fbfcfa;
  --surface-2: #dde6df;
  --ink: #14201c;
  --ink-2: #4b5c55;
  --ink-3: #8a9a93;
  --line: #ccd8d0;
  --accent: #0f6a50;
  --accent-ink: #ffffff;
  --accent-on-dark: #f2c14e;
  --good: #1e8a55;
  --bad: #cf3f29;
  --warn: #b8741a;
  --letterbox: #08110e;
  --night: #0d1a16;
  --brass: #b9781a;
  --gold: #f2c14e;
  --accent-wash: #dff0e6;
  /* code panels */
  --code-bg: #0f1d19;
  --code-fg: #e3eee8;
  --code-dim: #7f978d;
  --tok-keyword: #7fe0b6;
  --tok-string: #f6c977;
  --tok-fn: #8cc8ff;
  --tok-tag: #ff9f8a;
  --tok-attr: #f6c977;
  --tok-num: #ffb36b;
  --tok-punct: #8fa69c;
  /* shape and motion */
  --card-r: 16px;
  --pill-r: 999px;
  --tag-r: 999px;
  --btn-r: 999px;
  --code-r: 16px;
  --shadow-1: 0 1px 0 rgba(20, 32, 28, .05), 0 8px 18px -12px rgba(20, 32, 28, .35);
  --shadow-2: 0 1px 0 rgba(20, 32, 28, .05), 0 26px 50px -28px rgba(20, 32, 28, .55);
}
```

The paper has a faint dot grid (1px dots every 28px, green at 7%), like the security print of a badge. Dark slides use #0d1a16 with gold dots.
Keep these proportions: the sage background dominates, badge green is the one accent, brass marks keys and tokens, red only for locks and errors.

## 6. Shapes, depth and motion

- Round like a badge: cards 16px, the plan card 26px, faces of the prism 24px; every tag, chip and button is a pill (999px).
- A punched slot (a sunken pill, 70–120px wide) at the top of cards that stand for badges: the cover's key card, today's plan, each form on the prism.
- Shadows: `--shadow-1` for cards, `--shadow-2` for code panels and the big pieces.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Things rise from below (24px) and titles settle with a tiny scale (0.985 → 1), once per slide; respect `prefers-reduced-motion` (then: no motion).
- The cover's key card slides in and taps the reader; the reader's LED turns from red to green.

## 7. Identity — what makes it recognisable

**Concept:** "Who are you?" — a staff key card (the token) taps the reader (the guard) on the kitchen door.

- Sage paper with a dot grid; wide geometric titles (Sora) in near-black with one word in badge green.
- Pill tags with a glowing LED dot (green on light slides, red on dark ones); the current phase in the top bar is a filled green pill.
- A staff key card: green band, a punched slot, a round avatar with initials, a gold chip, the role as a pill, and a JWT printed at the bottom in three colours (header red, payload green, signature brass) with "EXP 120 S".
- A dark green "STAFF ONLY" door with a card reader and an LED.
- Problem photos are rounded cards with a "LOCKED" pill and a red LED.

**Cover:** "Hello again!" in brass, the lecture tag, "Who are / you?" (second line green), lead, meta grid. Right: an address pill with a red lock ("lebistro.app/kitchen"), the door, the reader and the key card.

**Imagery:** 10 images (local photos and screenshots), about 100 SVG icons; dark slides: 4 of 42.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L32B") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is a filled pill. On the right a clock and a "Break" button, in a pill.
- Bottom bar: footer text on the left ("Le Bistro track · L32 · part 2 · Login and guards"); on the right ‹ › buttons and a counter "07 / 42". A thin progress line from green to good-green.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window · O overview · B coffee break: a full-screen 10-minute countdown · C hide the bars · ? help · 1–4 answer the quiz on screen.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used: pop (10×), left (5×), wipe (1×)); going back hides them again.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 8 | Live demo: controls on one side, the live result and readouts on the other (a mini browser, a DevTools panel, a JSON readout), one sentence that says what to notice. Everything is simulated inside the page. |
| recipe | 3 | Recipe: numbered steps on the left (about 450px wide), the code they produce on the right; the lines of each step appear and highlight as you press next. |
| quiz | 3 | Quiz: the question large on the left, 3–4 answer rows A–D on the right; keys 1–4 or click; a one-line explanation. |
| mistakes | 2 | Mistakes: 4 cards, each with the wrong code (red ✗), the error the student will see (real error text), and the fix (green ✓). |
| lab-check | 2 | Lab check: right after an explanation, two React Flow Lab task cards (a build task and a "find the bug" task), a 7-minute timer, four how-to steps, and a dark box: "No shortcut" — why an AI can't do it for you. |
| prism | 1 | The six forms of a login (sign in, sign up, change password, forgot, code, new password) on a six-sided prism that turns left by itself; tabs below; each form validates for real; the endpoint of the open form lights up in a grid of the API's endpoints; a login round trip plays step by step beside it. |
| real-sites | 1 | Real sites, measured with a date: a list of sites on the left; click one and a mini browser shows the typed address, then where the site really sends a signed-out visitor, with the "come back here" parameter highlighted. |
| route | 2 | Today’s plan (a shift sheet with a punched slot) and the road of the course. |
| concept | 4 | Concept: a title and 2–3 short blocks. One idea per slide. |
| classwork | 2 | Classwork: tiers (Base · Plus · Pro), a timer, "Done when", a blurred hint. The second one is written with an AI (CRAFT prompt parts). |
| homework | 2 | Homework: tiers, a checklist, the due line. |
| statement-dark | 2 | Dark statement: the problem in 2 short lines of the display font, a rounded photo with a "LOCKED" pill. |
| what-would-we-need | 2 | 4–5 pill chips appear one per key press; the last one is the answer, filled green. |
| ai-prompt | 2 | AI prompt in coloured CRAFT parts with a Copy button, then the same prompt as one paragraph. |
| cover, questions, break, summary, flip-cards, closing | 1 each | As in the other decks of the track; the closing slide says "Thank you!" and plants the next lecture’s problem. |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | Login and guards |
| 02 | Hello | route | Today's plan |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | quiz | Quiz 1 of 2: the address /menu?category=drinks |
| 07 | Questions | quiz | Quiz 2 of 2: a redirect without replace |
| 08 | Questions | homework | Homework: show your v0.4 part 1 |
| 09 | Problem 1 | statement-dark | Who are you? |
| 10 | Problem 1 | live-demo | The server forgets you |
| 11 | Problem 1 | what-would-we-need | What would we need? |
| 12 | Solution 1 | concept | Another method: POST |
| 13 | Solution 1 | prism | Every form a login needs |
| 14 | Solution 1 | live-demo | A login is a POST |
| 15 | Solution 1 | live-demo | Inside the token |
| 16 | Solution 1 | recipe | Recipe: the login page |
| 17 | Solution 1 | recipe | Recipe: the session in App |
| 18 | Solution 1 | mistakes | When the login goes wrong |
| 19 | Classwork 1 | lab-check | Lab check: a login and a token |
| 20 | Classwork 1 | classwork | Classwork 1: your login page |
| 21 | Break | break (dark) | Coffee break |
| 22 | Problem 2 | statement-dark | Staff only |
| 23 | Problem 2 | live-demo | Every door is open |
| 24 | Problem 2 | what-would-we-need | What would we need now? |
| 25 | Solution 2 | live-demo | The guard is a doorman |
| 26 | Solution 2 | recipe | Recipe: RequireAuth |
| 27 | Solution 2 | real-sites | The doorman on real sites |
| 28 | Solution 2 | live-demo | Put the login in order |
| 29 | Solution 2 | live-demo | The 2-minute token |
| 30 | Solution 2 | live-demo | A sign on the door, not a lock |
| 31 | Solution 2 | mistakes | When the guard goes wrong |
| 32 | Solution 2 | quiz | Quick check: a student at the kitchen |
| 33 | Solution 2 | lab-check | Lab check: the doorman |
| 34 | Solution 2 | concept | The house at the end of today |
| 35 | Classwork 2 · AI | classwork | Classwork 2 with AI: a locked page |
| 36 | Masterclass | ai-prompt | Masterclass: Le Bistro in one prompt |
| 37 | Masterclass | concept | Run it, then check it |
| 38 | Masterclass | ai-prompt | The short version |
| 39 | Wrap-up | summary | Two problems, two toolboxes |
| 40 | Wrap-up | flip-cards | What does this do? |
| 41 | Wrap-up | homework | Homework: v0.4 part 2 |
| 42 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 99 buttons, 19 inputs, 3 quizzes, 4 timers, 4 click-to-reveal answers, 6 flip cards and 2 lab checks. Its signature demos:

- Every form a login needs — the six-sided prism of real, validating forms (an empty email is refused, a weak password lights one bar of the meter, the code "000000" gets a server-style error), with the API's endpoints lighting up below.
- The doorman on real sites — GitHub's `return_to`, Google's `continue`, Netflix's `nextpage`, measured with a date, next to our own `state.from`.
- A sign on the door, not a lock — edit the role in a simulated localStorage, the guard opens the page, the server still answers 403.

Build 4–6 demos of the same kind for the new topic: each has a heading, real controls, a live result with readouts, and one sentence that says what to notice. Simulate everything inside the page (no server, no real network). Never send real credentials or forged tokens anywhere.

## 12. Teaching rules the original follows

- **Problem first.** A new tool appears only after the class has felt the pain it removes. Then the bridge slide “What would we need?”. Then the solution.
- One idea per slide; at most about 40 words of body text. The lecturer talks; the slide shows.
- Every concept gets something to touch: a demo, a quiz or a predict-then-click.
- After each explanation a short lab check in React Flow Lab: the student builds the flow, the lab checks it, and an AI can't do it for them.
- Real, checkable facts. If a number or an answer comes from a real website or API, print the date next to it; mark what the course's API does not have ("not ours").
- Honest about security: what the browser does is a sign on the door; the server's check is the lock.
- Labels and code in English; people in examples are “they”.

## 13. Check before you answer

- [ ] The topic from section 1 is used everywhere; nothing is left from the original lecture.
- [ ] Fonts, colours and the cover follow sections 4, 5 and 7; no italic titles.
- [ ] All keys in section 8 work; steps appear one by one and go back.
- [ ] Every slide fits 1920×1080: nothing cut off, no scrollbars; no text below 14px.
- [ ] Every demo reacts; quizzes mark right and wrong; the timer counts down.
- [ ] Notes on every slide; text contrast at least 4.5 : 1.
