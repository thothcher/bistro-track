# Design brief · “The back office” style

> **How to use:** copy this whole file into an AI tool (Claude, ChatGPT, Gemini…). Fill in only the box in section 1, then send it.
> The AI builds a new lecture deck in the same style as **The back office** (L40 · syllabus L42, 53 slides, IT Step). Everything below section 1 was measured from the real deck.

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

*Only LECTURE TOPIC is required. RUNNING EXAMPLE is the project the class builds or uses (the original: “Le Bistro Admin, the managers' back office, built in a one-week sprint by two developers”). TWO PROBLEMS: what goes wrong without today’s tools — the lecture opens each half with one of them.*

## 2. Your task

You are a senior front-end developer and an experienced lecturer. Build a complete slide deck for the lecture in section 1.

- **Content** comes from section 1. If LECTURE TOPIC is empty, stop and ask for it. If another field is empty, choose a sensible default and say which one you chose.
- **Look, slide types and behaviour** come from sections 4–11. Follow them closely: the result must look like a sibling of “The back office”, not like a generic template.
- **Invent a new metaphor** for the new topic in the same spirit as the original ("The back office" — the room behind the kitchen that guests never see, run like a modern product team: a whiteboard with a dot grid, sticky notes with tape and story points, a sprint board, indigo as the one accent). Keep the visual system; change the words, the images and the examples.

## 3. What to deliver

1. One file, `index.html`, with HTML, CSS and vanilla JavaScript inside. No framework, no build step, no CDN except the Google Fonts link below. Photos are optional: the original shows only screenshots of the app it builds (5 images), everything else is drawings, icons and typography.
2. A fixed 1920×1080 stage, scaled to fit any window (keep 16:9, fill the bars with #0e0f20). All sizes in this brief are px on that stage.
3. About one slide per 2¼ minutes of LENGTH (the original has 53 slides for 2 hours · one break).
4. Speaker notes on every slide in `<aside class="notes">` (hidden on the slide), with lines that start **Say:**, **Do:**, **Ask:**, **Honest details:**.
5. It works offline once loaded, shows no console errors, and every button does something.
6. Answer with the whole file in one code block, then a short list: number of slides, the demos you built, anything you could not do.

## 4. Fonts

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Geist+Mono:wght@400;500;600;700&display=swap">
```

```css
  --f-display: "Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif;
  --f-body: "Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif;
  --f-mono: "Geist Mono", ui-monospace, Consolas, monospace;
```

| Role | Font | Size | Weight | Colour | Details |
|---|---|---|---|---|---|
| Cover title | Plus Jakarta Sans | 168px | 800 | #191a2e | line-height 0.92, letter-spacing -0.035em; the second line in indigo |
| Slide title | Plus Jakarta Sans | 72px | 800 | #191a2e | line-height 1.02, letter-spacing -0.035em; sentence case, never uppercase |
| Big title | Plus Jakarta Sans | 96px | 800 | #191a2e | quizzes, classwork, lab checks, "What would we need?" (66–82px when the question is long) |
| Statement title | Plus Jakarta Sans | 126–168px | 800 | #191a2e, or #e8e9f7 on dark | line-height 0.92; problem, break and thank-you slides |
| Card heading | Plus Jakarta Sans | 40px (big cards) / 22–28px | 800 / 700 | #191a2e | letter-spacing -0.03em |
| Lead | Plus Jakarta Sans | 32px | 400 | #4d5170 | line-height 1.36 |
| Body text | Plus Jakarta Sans | 18–24px | 400–500 | #4d5170 | cards and callouts 18–21px, plain paragraphs 24px |
| Eyebrow / labels | Geist Mono | 17px | 500 | #7d81a0 | letter-spacing 0.08em, UPPERCASE; the phase name in a filled indigo **pill** (#4f46e5, white text, radius 999px) before it |
| Code | Geist Mono | 12.5–17px | 500 | #e7e8f6 | line-height 1.55; inside dark navy code panels (#17182e, radius 16px) |
| Numbers in demos | Geist Mono | 28–58px | 700 | #4f46e5 or #191a2e | counters, points, "0 / 3", "Page 2 of 3": always mono, `tabular-nums` |
| "Hello!" | Plus Jakarta Sans | 58px | 800 | #4f46e5 | only on the cover, next to a "Starting code" pill |

## 5. Colours

```css
:root {
  --bg: #f5f5fb;
  --surface: #ffffff;
  --surface-2: #eceef8;
  --ink: #191a2e;
  --ink-2: #4d5170;
  --ink-3: #7d81a0;
  --line: #e0e2ef;
  --accent: #4f46e5;
  --accent-ink: #ffffff;
  --accent-on-dark: #a5b4fc;
  --good: #0f7b5b;
  --bad: #c42a3c;
  --warn: #b45309;
  --letterbox: #0e0f20;
  --on-dark: #e8e9f7;
  --dark-surface: #1f2040;
  /* code panels */
  --code-bg: #17182e;
  --code-fg: #e7e8f6;
  --code-dim: #7c80a6;
  --tok-keyword: #c4b5fd;
  --tok-string: #a7f3d0;
  --tok-fn: #fcd34d;
  --tok-tag: #93c5fd;
  --tok-attr: #fdba74;
  --tok-num: #fda4af;
  --tok-punct: #9ca0c4;
  --tok-class: #fcd34d;
  /* sticky notes */
  --note-y: #ffe27a;
  --note-p: #ffc6dd;
  --note-m: #b9f0d5;
  --note-b: #c3dcff;
  --note-o: #ffd2a6;
  /* shape and motion */
  --card-r: 16px;
  --pill-r: 999px;
  --tag-r: 8px;
  --btn-r: 12px;
  --shadow-1: 0 1px 2px rgba(25, 26, 46, .06), 0 8px 24px -12px rgba(25, 26, 46, .22);
  --shadow-2: 0 2px 4px rgba(25, 26, 46, .06), 0 30px 60px -28px rgba(49, 46, 129, .45);
  --ease: cubic-bezier(.2, .7, .2, 1);
}
```

More named colours of this deck: --night #15162b (dark slides) · --gold #ffe27a · --gold-soft #fff1b8 · --mark rgba(255, 226, 122, .7) (a highlighter) · --sky #2563eb · --brass #c2410c.

Measured use — **backgrounds** (share of painted area): #f5f5fb 67.0% · #ffffff 14.7% · #15162b 5.6% · #17182e 5.1% · #4f46e5 0.9% · #eceef8 0.9% · #eceafe 0.7% · #ffe27a 0.6%.
**Text** (share of characters): #191a2e 26.7% · #4d5170 16.3% · #e7e8f6 12.2% · #7d81a0 11.1% · #2a2414 4.1% (ink on sticky notes) · #ffffff 3.3% · #3730a3 2.8% · #7c80a6 2.6%.
Keep these proportions: a cool, almost white whiteboard dominates, indigo is the one accent, sticky-note pastels only on notes and board cards, red and green only for meaning (a bug, a passing check).

## 6. Shapes, depth and motion

- Corner radius (most used, measured): 999px (pills, chips, avatars), 6px (inline code, small tags), 16px (cards, code panels), 12px (buttons, inputs), 8px, 10px. Big panels (the cover board, the chat) 24–26px. This is a modern SaaS tool: everything is rounded, nothing is square.
- Shadows (most used): `0 1px 2px rgba(25,26,46,.06), 0 8px 24px -12px rgba(25,26,46,.22)` on cards; `0 2px 4px rgba(25,26,46,.06), 0 30px 60px -28px rgba(49,46,129,.45)` (an indigo-tinted lift) on code panels and the cover board; sticky notes have a short dark drop shadow `0 1px 1px rgba(0,0,0,.08), 0 14px 22px -14px rgba(0,0,0,.45)`.
- Borders (most used): 1px solid #e0e2ef on almost everything · 1px solid #4f46e5 on the selected item · a 3px solid #c42a3c left edge on bad items · 2px dashed for empty drop zones.
- **The page:** #f5f5fb with a dot grid (dots of rgba(25,26,46,.11), 1.3px, every 32px) and two soft glows: indigo at the top right, gold at the bottom left. Dark slides: #15162b with white dots at 8% and an indigo glow.
- Slide content area: padding 136px 144px 118px on the 1920×1080 stage.
- Slide change: a quick fade with a small vertical move; respect `prefers-reduced-motion` (then: fade only).
- Two small keyframe animations only: a **shake** (a full column refuses a card, a wrong move) and a **flash** (the part of the page that just changed). Everything else moves by transitions: bars growing, cards sliding between columns, ticks appearing.

## 7. Identity — what makes it recognisable

**Concept:** "The back office" — the room behind the kitchen that guests never see, where the managers count the money and fix the menu. It is built like a product team builds: a whiteboard, sticky notes, a sprint board, a stand-up, pull requests. The first half is about the team and the app's frame; the second half is about one big table.

- A whiteboard: cool near-white background with a dot grid, rounded white cards, one indigo accent.
- **Sticky notes:** yellow, pink, mint, blue and orange squares, slightly tilted (−2° to +2°), with a strip of translucent tape on top and a small mono **points badge** in the corner (a white circle with "5"). They carry stories, questions from last time, team rules.
- **The sprint board:** four columns (To do · Doing · Review · Done) with counters in pills; the Doing column says "max 2"; cards show a story id and a branch name in mono, and in Review a small pull-request line with three check marks (lint, test, build).
- Plus Jakarta Sans 800 for every title (tight letter-spacing), Geist Mono for eyebrows, ids, branch names, numbers and code.
- Status pills: small rounded labels in green (passing, on the menu), amber (running, hidden), red (failed); "measured 2026-…" / "documented" / "simulation" source badges in the top right of every demo.
- Dark slides are deep navy (#15162b) with a dot grid and an indigo glow: the two problem pages, the break, the thank-you.

**Cover:** "Hello!" in indigo and a "Starting code" pill; a lecture tag (L40 · React lecture 15 · syllabus L42 · Admin Dashboard, sprint 1); the title "The back / office" in two lines, the second in indigo; a lead; a meta grid (theme, today, your project, length). Right: a **mini sprint board** on a white panel tilted 0.6°: seven sticky-note stories in To do, Doing and Done, each with points, and a burn-down line at the bottom ("10 of 20 points done · Wed").

**Imagery:** 5 screenshots of the app being built (inside a browser frame with tabs on the goal slide); 128 SVG icons and drawings; dark slides: 4 of 53.

## 8. Slide frame and controls

- Top bar: on the left the lecture code ("L40") and the lecture phases as a small mono rail (Hello · Questions · Problem 1 · Solution 1 · Classwork 1 · Break · Problem 2 · Solution 2 · Classwork 2 · AI · Masterclass · Wrap-up); the current phase is a filled indigo pill. On the right a clock and a "Break" button.
- Bottom bar: footer text on the left ("Le Bistro track · L40 · Admin Dashboard, sprint 1"); on the right ‹ › buttons and a counter "07 / 53". A thin progress line in indigo.
- Keys: → / Space / PageDown = next step, then next slide · ← / PageUp = back · Home / End · F fullscreen · N notes drawer · P presenter window (current slide, next slide, notes, timer) · O overview of all slides · B coffee break.
- Steps: elements marked as step 1, 2, 3… appear one per key press (effects used in this deck: pop (12×), left (5×)); classes switched on by step light up parts of a sticky note, a diagram or lines of code; going back undoes them.
- The URL hash keeps the slide number (#12), so a reload stays on the same slide.
- Typing, clicking or dragging inside a demo never moves the slide.

## 9. Slide types — use these

| Type | In the original | How it looks |
|---|---|---|
| live-demo | 17 | Live demo: real controls (buttons, selects, a search box, checkboxes, segmented switches) and a live result; a badge says which numbers are **measured** (with the date), **documented**, or a **simulation**; one sentence says what to notice. The table demos run a real headless table engine inside the page |
| concept | 7 | Concept: a title and 2–4 short blocks (cards, a measured comparison of real sites, bars). One idea per slide |
| recipe | 4 | Recipe: numbered steps on the left (about 560px wide), the code they produce on the right; the lines of each step appear as you press next |
| code | 2 | Code slide: two dark code panels side by side (old vs new), or a code panel whose lines light up one by one next to what a tool printed |
| mistakes | 2 | Mistakes: four cards, each with the wrong code (red ✗), what goes wrong (often the real test or compiler message), and the fix (green ✓) |
| quiz | 2 | Quiz: the question large on top, four answer rows A–D; keys 1–4 or click; wrong answers turn red, the right one green |
| statement-dark | 2 | Dark statement slide: the problem in 2–4 short lines of the display font on navy; on the right a chat (messages with round avatars) or the raw data the problem is about |
| what-would-we-need | 2 | "What would we need?": 5–6 rounded chips appear one per key press; the last chip is the answer, filled indigo |
| lab-check | 2 | Two task cards that link to an outside exercise site (one "build it", one "fix it"), steps on the side, a 7:00 timer |
| classwork | 2 | Classwork: task cards in three tiers (Base · Plus · Pro), a 15:00 timer with play and reset, a "Done when" checklist, and a blurred hint that sharpens on click |
| ai-prompt | 2 | AI prompt: a prompt box split into labelled, coloured parts (Context · Role · Action · Format · Target) with a Copy button |
| summary | 2 | Summary: rows of problem → answer, one per press; or a grid of the project's versions with today's card in indigo |
| cover | 1 | Title slide — see section 7, "Cover" |
| route | 1 | The project's history as a git line of version dots, today's branch splitting off to a new card |
| questions | 1 | Questions from last time: a "parking lot" of three sticky notes whose answers sit under a cover you click to reveal |
| break | 1 | Break: a dark slide with a big "Start the break" button that opens the full-screen countdown, and a sticky note with a team rule |
| flip-cards | 1 | Flip cards: six cards ("What does this do?") with a line of code that turn over on click |
| homework | 1 | Homework: tasks in tiers (Base · Plus · Pro), a "Before you submit" checklist and a rotated sticker ("Done = merged") |
| closing | 1 | Closing: a dark "Thank you" slide with a teaser card for the next lecture |

## 10. The flow of the original (copy the rhythm, not the words)

Phases: Hello → Questions → Problem 1 → Solution 1 → Classwork 1 → Break → Problem 2 → Solution 2 → Classwork 2 · AI → Masterclass → Wrap-up.

| # | Phase | Type | Original title |
|---|---|---|---|
| 01 | Hello | cover | The back office |
| 02 | Hello | concept | Today's sprint (the menu: parts, minutes, points) |
| 03 | Hello | route | Le Bistro, and a new branch |
| 04 | Hello | concept | A back office in one sprint (four tabs of app screenshots) |
| 05 | Questions | questions | Questions from last time |
| 06 | Questions | live-demo | Six lines from a SECURITY.md (approve or request changes) |
| 07 | Problem 1 | statement-dark | "A back office by Friday?" (the manager's chat) |
| 08 | Problem 1 | live-demo | The same week, twice |
| 09 | Problem 1 | what-would-we-need | What would we need? |
| 10 | Solution 1 | live-demo | Fill the sprint: 20 points, five wishes |
| 11 | Solution 1 | concept | A story, taken apart |
| 12 | Solution 1 | live-demo | Stand-up, and pairs (two timers, swap the keyboard) |
| 13 | Solution 1 | live-demo | The board: one card, one branch, one PR |
| 14 | Solution 1 | live-demo | Contract first: eight answers |
| 15 | Solution 1 | live-demo | One frame, many pages |
| 16 | Solution 1 | live-demo | Who goes where |
| 17 | Solution 1 | recipe | Recipe: one frame for every page |
| 18 | Solution 1 | recipe | Recipe: doors that know your role |
| 19 | Solution 1 | live-demo | Two minutes, two requests (the refresh race) |
| 20 | Solution 1 | recipe | Recipe: refresh quietly, once |
| 21 | Solution 1 | concept | Real frames: does it survive a click? (measured) |
| 22 | Solution 1 | mistakes | When the door is not a door |
| 23 | Solution 1 | quiz | A waiter changes the role and opens /. What happens? |
| 24 | Solution 1 | lab-check | The frame that stays, and a key left at home |
| 25 | Classwork 1 | classwork | Your back office: the plan and the doors |
| 26 | Break | break (dark) | Coffee, then the table |
| 27 | Problem 2 | statement-dark | 28 dishes. Four questions. |
| 28 | Problem 2 | live-demo | A table by hand: find three bugs |
| 29 | Problem 2 | what-would-we-need | What would we need? |
| 30 | Solution 2 | live-demo | 28 dishes, four steps, one page |
| 31 | Solution 2 | code | Version 9, not 8 |
| 32 | Solution 2 | live-demo | Columns: what to read, how to draw |
| 33 | Solution 2 | live-demo | Sorting: which way first? |
| 34 | Solution 2 | live-demo | Filtering: one box, two lists |
| 35 | Solution 2 | live-demo | Pages, and the empty page that never comes |
| 36 | Solution 2 | live-demo | Ticks that stay on the dish |
| 37 | Solution 2 | concept | All at once, or page by page? |
| 38 | Solution 2 | recipe | Recipe: the dishes table |
| 39 | Solution 2 | live-demo | The pager that never moves |
| 40 | Solution 2 | concept | Real tables, real choices (measured) |
| 41 | Solution 2 | code | What a screen reader hears |
| 42 | Solution 2 | mistakes | When the table lies |
| 43 | Solution 2 | quiz | Coq au Vin is ticked… What is ticked now? |
| 44 | Solution 2 | lab-check | A filter in the address, rows that are calculated |
| 45 | Classwork 2 · AI | classwork | A users table, in version 9 |
| 46 | Masterclass | ai-prompt | Sprint 1, in one prompt |
| 47 | Masterclass | concept | Run it, then check it |
| 48 | Masterclass | ai-prompt | The short version |
| 49 | Wrap-up | summary | Two problems, two answers |
| 50 | Wrap-up | flip-cards | What does this do? |
| 51 | Wrap-up | homework | Sprint 1 of your back office |
| 52 | Wrap-up | summary | Fourteen lectures, two apps |
| 53 | Wrap-up | closing (dark) | Thank you |

## 11. Demos — the heart of the deck

The original has 119 buttons, 53 inputs (search boxes, selects, checkboxes), 2 quizzes, 6 timers, 6 click-to-reveal answers and 6 flip cards. Its signature demos:

- **Fill the sprint:** fifteen story cards; click to move them into the sprint; a points meter fills up to 20 and turns red beyond it; five wishes tick as their stories go in; warnings appear for a missing dependency and for the story nobody asked for but everybody needs.
- **The board:** four columns; a click moves a card one column right; a full "Doing" column shakes; a card in Review runs its checks for a second before it may be merged; a git line under the board shows the branch commands.
- **Contract first:** a list of eight requests; click one to see its status and recorded answer, with a badge (measured with the date, or documented) and one line: which screen and story need it.
- **One frame, many pages:** a small app window; clicking its sidebar flashes only the page, counters show "frame mounted 1×" and "pages mounted 4"; a phone switch turns the sidebar into a sheet.
- **The race:** three lanes on a timeline (two requests and the API); "Play" shows events one by one; two modes end in two different outcomes.
- **A table by hand:** a working but naive table with three hidden bugs; each found bug turns its card red with the explanation; a score "0 / 3".
- **The real engine:** the same 28 rows through a real headless table library: a pipeline of four counters, sortable headers with a log, filters with the live state as JSON, a pager with a log that shows the reset "a tick later", and two tables side by side that disagree after a new fetch.

Build 8–10 demos of the same kind for the new topic: each has a heading, real controls, a live result, and one sentence that says what to notice. Simulate everything inside the page (no server, no real network). Say on the slide which numbers were measured, where and when.

## 12. Teaching rules the original follows

- **Problem first.** A new tool appears only after the class has felt the pain it removes (a week that fails, a hand-made table with bugs). Then the bridge slide “What would we need?”. Then the solution.
- One idea per slide; at most about 40 words of body text. The lecturer talks; the slide shows.
- Every concept gets something to touch: a demo, a quiz or a predict-then-click.
- Real, checkable facts. If a number comes from a real website or tool, print the date next to it; if a behaviour comes from documentation, say so; if a picture only draws a measured result, say "a drawing".
- Mistakes come with evidence: the real compiler error or the real failing test.
- A review of last lecture's homework at the start, two classwork blocks (before and after the break), homework at the end.
- Labels and code in English; people in examples are “they”.

## 13. Check before you answer

- [ ] The topic from section 1 is used everywhere; nothing is left from the original lecture.
- [ ] Fonts, colours and the cover follow sections 4, 5 and 7.
- [ ] All keys in section 8 work; steps appear one by one and go back.
- [ ] Every slide fits 1920×1080: nothing cut off, no scrollbars; sizes as in section 4 and no text below 12px.
- [ ] Every demo reacts; quizzes mark right and wrong; the timers count down.
- [ ] Notes on every slide; text contrast at least 4.5 : 1.
