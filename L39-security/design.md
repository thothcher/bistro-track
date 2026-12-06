# Design brief · “The back door” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **The back door** (L39 · syllabus L41, 51 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “Le Bistro, audited like a stranger would”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “The back door”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("The back door" — nobody breaks the front door of a restaurant; they come in through the back, where the deliveries arrive. An audit report on bond paper, with redaction bars, stamps and a teal binding). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. No photos are needed: the original uses none (only drawings, icons and typography).
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #061615). All sizes in this brief are px on that stage.
3. About one slide per 2½ minutes of LENGTH (the original has 51 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Honest details:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,400..700,0..100;1,9..144,400..700,0..100&family=Public+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap">
```

```css
  --f-display: "Fraunces", Georgia, "Times New Roman", serif;
  --f-body: "Public Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "JetBrains Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Fraunces | 176px | 600 | #142527 | line-height 0.9, letter-spacing -0.02em, `font-variation-settings: "opsz" 144, "SOFT" 30`; the second word in italic, in teal |
| Slide title | Fraunces | 76px | 600 | #142527 | line-height 1, letter-spacing -0.02em; sentence case, never uppercase |
| Statement title | Fraunces | 176px | 600 | #eef1ea on dark | line-height 0.9; problem and break slides |
| Big question | Fraunces | 84–108px | 600 | #142527 | quizzes, classwork and lab-check titles |
| Sub-heading | Public Sans | 30px | 600 | #142527 | line-height 1.2, letter-spacing -0.01em |
| Lead | Public Sans | 33px | 400 | #4b5c5c | line-height 1.36 |
| Body text | Public Sans | 21–28px | 400 | #4b5c5c | cards and callouts 21px, plain paragraphs 28px |
| Eyebrow / labels | JetBrains Mono | 17px | 600 | #87918d | letter-spacing 0.16em, UPPERCASE; the phase name in a teal block (#0e4c4f, text #fbf9f3) before it |
| Code | JetBrains Mono | 15–17px | 500 | #e8efe9 | line-height 1.55; inside dark teal code panels |
| "Hello!" | Fraunces italic | 60px | 500 | #a87a22 | only on the cover |

## 5. Colours

```css
:root {
  --bg: #f2eee4;
  --surface: #fbf9f3;
  --surface-2: #e7e1d2;
  --ink: #142527;
  --ink-2: #4b5c5c;
  --ink-3: #87918d;
  --line: #d6cfbd;
  --accent: #0e4c4f;
  --accent-ink: #fbf9f3;
  --accent-on-dark: #e3b552;
  --good: #2c6e4f;
  --bad: #a3262e;
  --warn: #a87a22;
  --letterbox: #061615;
  --on-dark: #eef1ea;
  --dark-surface: #0c3133;
  /* code panels */
  --code-bg: #0b2224;
  --code-fg: #e8efe9;
  --code-dim: #6f8a87;
  --tok-keyword: #f0a37a;
  --tok-string: #b7dc9a;
  --tok-fn: #e9c46a;
  --tok-tag: #7fd3c8;
  --tok-attr: #e3b552;
  --tok-num: #f4a96a;
  --tok-punct: #8fa7a3;
  --tok-class: #e9c46a;
  /* shape and motion */
  --card-r: 3px;
  --pill-r: 3px;
  --tag-r: 2px;
  --btn-r: 3px;
  --shadow-1: 0 1px 0 rgba(20, 37, 39, .06), 0 6px 18px -8px rgba(20, 37, 39, .22);
  --shadow-2: 0 1px 0 rgba(20, 37, 39, .08), 0 22px 50px -22px rgba(20, 37, 39, .45);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --brass #a87a22 · --gold #e3b552 · --gold-soft #f1d999 · --night #082426 · --redact #101414 (the redaction bars) · --mark rgba(227, 181, 82, .45) (a highlighter) · --sky #2f6c8c.

Measured use — **backgrounds** (share of painted area): #f2eee4 66.5% · #fbf9f3 14.0% · #082426 5.6% · #0b2224 5.0% · #ffffff 2.5% · #0e4c4f 1.3% · #e7e1d2 0.5%.
**Text** (share of characters): #142527 25.9% · #4b5c5c 18.1% · #e8efe9 11.7% · #87918d 7.8% · #6f8a87 5.6% · #fbf9f3 3.8% · #0b3e40 3.4% · #a87a22 1.7%.
Keep these proportions: warm paper dominates, teal is the one accent, gold appears only on dark slides and as small marks, red and green only for meaning (a finding, a fix).

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 50% (dots and punch holes), 2px, 3px, 1px. Everything else is square: this is a printed report, not an app.
- Shadows (most used): `0 1px 0 rgba(20,37,39,.06), 0 6px 18px -8px rgba(20,37,39,.22)` on cards; `inset 0 0 0 1.5px #d6cfbd` on table cells; a 4px green inset bar on the left of "good" rows.
- Borders (most used): 1px solid #d6cfbd · a 6px solid #a87a22 left edge on takeaways · 1px solid #0e4c4f · a 3px solid #a3262e left edge on bad items.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- No keyframe animations: things move by transitions only (redaction bars sliding away, dots changing colour, rows marked right or wrong).

## 7. Identity — what makes it recognisable

**Concept:** "The back door" — an audit report. Nobody breaks the front door of a restaurant; they come in through the back, where the deliveries arrive and the key sits under the mat. The lecture walks around the shop the way an attacker does, and files what it finds.

- Warm bond-paper background; a teal binding strip down the left edge with round punch holes; a thin gold hairline along the top. Square corners everywhere.
- Fraunces (a soft, high-contrast serif) for titles, with one word in teal italic where it matters; Public Sans body; JetBrains Mono for eyebrows, file numbers and every number.
- **Redaction bars:** black bars (#101414) over facts; press next and they slide away to reveal the text underneath. **Stamps:** rotated, bordered mono labels (FIXED, CHECKED, CONFIDENTIAL) in green, red or gold. **File numbers** in the corner of cards (CASE 01 · 2022). **Severity tags:** small mono pills: critical (red, filled), high, moderate, low, ok.
- Dark slides are deep teal (#082426) with gold accents: the problem pages, the break, the thank-you.

**Cover:** "Hello!" in gold italic, the lecture tag (L39 · React lecture 14 · syllabus L41 · Security Day I) and a "Starting code" pill; the title "The back *door*" in two lines; a lead; a meta grid (theme, today, your project, length). Right: an **audit report card**: five findings, each with a number, the old state struck through in red, the new state, and a green FIXED tag; a rotated CHECKED stamp in the corner.

**Imagery:** no photos; 98 SVG icons and drawings; dark slides: 4 of 51.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L39") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is a filled teal block. On the right a clock and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L39 · Security Day I"); on the right ‹ › buttons and a counter "07 / 51". A thin progress line in brass.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (10×), left (5×), curtain (1×)); classes switched on by step move redaction bars, light up parts of a diagram and colour the dots; going back undoes them.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 13 | Live demo: real controls (buttons, a select, a textarea, a search box, switches) and a live result; a badge says which answers are **measured** (with the date) and which are **from the docs**; one sentence says what to notice. Everything is simulated inside the page; risky code runs only inside a sandboxed iframe |
| concept | 8 | Concept: a title and 2–3 short blocks (a card, a small table, a callout). One idea per slide |
| recipe | 3 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear as you press next |
| mistakes | 2 | Mistakes: four cards, each with the wrong code (red ✗), what goes wrong, and the fix (green ✓) |
| quiz | 2 | Quiz: the question large on top, four answer rows A–D; keys 1–4 or click; wrong answers turn red, the right one green with a one-line explanation |
| statement-dark | 2 | Dark statement slide: the problem in 2–3 short lines of the display font on deep teal, with a real terminal or code on the right |
| what-would-we-need | 2 | "What would we need?": 4–5 mono chips appear one per key press; the last chip is the answer, filled teal |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred "Stuck?" hint that sharpens on click |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Action · Format · Target) with a Copy button |
| case-files | 1 | Four case cards (number, year, name) whose facts sit under black redaction bars; each press lifts one card's bars |
| lab-check | 1 | Two task cards that link to an outside exercise site (one "find the bug", one "build it"), steps on the side, a 7:00 timer |
| order-game | 1 | Put the steps in order: draggable rows, "Check order", "Show answer"; each row types its command into a small terminal |
| sorter | 1 | Nine cards to sort into two bins (browser / server) by clicking; Check marks each card right or wrong and shows why |
| cover | 1 | Title slide — see section 7, "Cover" |
| route | 1 | The project's history as a table of versions; today's row highlighted teal |
| questions | 1 | Questions from last time: three cards whose answers sit under a cover you click to reveal |
| break | 1 | Break: a dark slide with a big "Start the break" button that opens the full-screen countdown |
| flip-cards | 1 | Flip cards: six cards ("What does this do?") with a line of code that turn over on click |
| closing | 1 | Closing: a dark "Thank you" slide with a teaser card for the next lecture |
| homework | 2 | Homework: tasks in tiers (Base · Plus · Pro), a "Before you submit" checklist and a rotated sticker; the homework check at the start uses the same look |
| summary | 2 | Summary: rows of problem → answer, one per press; or a grid of the project's versions with today's card in teal |
| code | 1 | Code slide: a dark code panel of real outputs next to a short recipe and a takeaway |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | The back door |
| 02 | Hello | concept | Contents of this report |
| 03 | Hello | route | Le Bistro, lecture by lecture |
| 04 | Hello | concept | Before and after today (a terminal under a curtain) |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | homework | Show us your v1.2 |
| 07 | Problem 1 | statement-dark | The kitchen door has no lock? |
| 08 | Problem 1 | case-files | Nobody was a genius. Somebody forgot something |
| 09 | Problem 1 | live-demo | What does the server answer? (edit and resend) |
| 10 | Problem 1 | what-would-we-need | What would we need? |
| 11 | Solution 1 | live-demo | Look around, get in, search, take |
| 12 | Solution 1 | concept | Three kinds of hacker, one rule |
| 13 | Solution 1 | live-demo | A guard is a sign, not a lock |
| 14 | Solution 1 | live-demo | A token is a postcard with a wax seal |
| 15 | Solution 1 | sorter | Helpful in the browser, or safe on the server? |
| 16 | Solution 1 | concept | VITE_ means public |
| 17 | Solution 1 | live-demo | Find the key in dist/ |
| 18 | Solution 1 | order-game | A key in git history: rotate first |
| 19 | Solution 1 | live-demo | Text from a stranger, three ways |
| 20 | Solution 1 | code | Escaped, raw, blocked, and not blocked |
| 21 | Solution 1 | live-demo | Where should the token live? |
| 22 | Solution 1 | recipe | Recipe: a shorter life for the token |
| 23 | Solution 1 | mistakes | When the fix does not fix |
| 24 | Solution 1 | quiz | Quick check: the leaked key |
| 25 | Solution 1 | lab-check | The doorman, and the lock behind the door |
| 26 | Classwork 1 | classwork | Audit your own shop |
| 27 | Break | break (dark) | Doors closed |
| 28 | Problem 2 | statement-dark | A delivery at the back door |
| 29 | Problem 2 | live-demo | We asked for 39. We got 587. (one dot per package) |
| 30 | Problem 2 | what-would-we-need | What would we need? |
| 31 | Solution 2 | live-demo | Does it reach the guest? Who brought it? (audit triage) |
| 32 | Solution 2 | recipe | Recipe: the robot reads the audit too |
| 33 | Solution 2 | concept | Same versions, and no surprises at install |
| 34 | Solution 2 | live-demo | Spot the fake name |
| 35 | Solution 2 | concept | Every script on the page has your power |
| 36 | Solution 2 | live-demo | CORS is the browser's rule, not the server's lock |
| 37 | Solution 2 | live-demo | Security headers, measured |
| 38 | Solution 2 | live-demo | Turn the policy on, then read the console |
| 39 | Solution 2 | recipe | Recipe: the headers Vercel sends |
| 40 | Solution 2 | concept | The OWASP Top 10, 2025 edition |
| 41 | Solution 2 | mistakes | When the fix opens another door |
| 42 | Solution 2 | quiz | Quick check: the strongest line |
| 43 | Classwork 2 · AI | classwork | A review form, safe by request |
| 44 | Masterclass | ai-prompt | The whole audit, in one prompt |
| 45 | Masterclass | concept | Run it, then check it |
| 46 | Masterclass | ai-prompt | The short version |
| 47 | Wrap-up | summary | Two problems, two answers |
| 48 | Wrap-up | flip-cards | What does this do? |
| 49 | Wrap-up | homework | Your shop, version 1.3 |
| 50 | Wrap-up | summary | Thirteen lectures, one restaurant |
| 51 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 92 buttons, 4 inputs (a select, a textarea, a search box, a request body), 2 quizzes, 3 timers, 8 click-to-reveal answers, 6 flip cards and 1 sandboxed iframe. Its signature demos:

- **Edit and resend:** a small DevTools Network panel. Pick a request, change the token or the JSON body, press "Send again"; the answer shows a status, a body and why, with a badge: measured (dated) or from the API docs.
- **The postcard:** a real token cut in three coloured parts; one button changes the role inside, and the seal turns red and struck through.
- **Find the key:** a file tree of the built site and a search box that highlights matches; a switch shows what the build does with and without the public prefix.
- **Three ways to show a review:** a textarea with hostile text and four rendering modes; a sandboxed mini page shows what runs, and a grey box shows what the real library printed.
- **One dot per package:** 587 dots, coloured group by group as you press next.
- **Build a policy:** three switches; the violation count and the console lines follow the real runs.

Build 6–10 demos of the same kind for the new topic: each has a heading, real controls, a live result, and one sentence that says what to notice. Simulate everything inside the page (no server, no real network). Say on the slide which numbers were measured, where and when.

## 12. Teaching rules the original follows

- **Problem first.** A new tool appears only after the class has felt the pain it removes (a broken demo, a leaked key, a red audit). Then the bridge slide “What would we need?”. Then the solution.
- One idea per slide; at most about 40 words of body text. The lecturer talks; the slide shows.
- Every concept gets something to touch: a demo, a quiz or a predict-then-click.
- Real, checkable facts. If a number comes from a real website or tool, print the date next to it; if a behaviour comes from documentation, say so.
- **For security topics: attack only your own code.** Demos simulate; nothing in the deck touches a real server.
- A quiz on last lecture at the start, two classwork blocks (before and after the break), homework at the end.
- Labels and code in English; people in examples are “they”.

## 13. Check before you answer

- [ ] The topic from section 1 is used everywhere; nothing is left from the original lecture.
- [ ] Fonts, colours and the cover follow sections 4, 5 and 7.
- [ ] All keys in section 8 work; steps appear one by one and go back.
- [ ] Every slide fits 1920×1080: nothing cut off, no scrollbars; sizes as in section 4 and no text below 14px.
- [ ] Every demo reacts; quizzes mark right and wrong; the timer counts down.
- [ ] Notes on every slide; text contrast at least 4.5 : 1.
