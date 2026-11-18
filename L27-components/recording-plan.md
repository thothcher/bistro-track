# L27 · Components: recording plan

The live lecture runs 120 minutes. For recording it is cut into **12 videos** of 5 to 15 minutes each. Slide numbers match `index.html` and `guide.md`. Times are targets for the recorded version (no waiting for students).

**Rules for every video**
- Start on the slide named in "Start", end on the slide named in "End". Pause the recording between videos, not in the middle of a slide.
- First line of each video: "In this video: …". Last line: "Next: …" (both are written below).
- Keep the editor and browser open from video 5 on. The code carries over, so do the videos in order and save after each one.
- Slide 22 (break) is not recorded. Classwork videos are a short brief, then the viewer pauses and works.

| # | Video | Slides | Min | Type |
|---|---|---|---|---|
| 1 | Welcome, Le Bistro and your project | 1–6 | 8 | talk |
| 2 | Warm-up: TypeScript questions | 7–8 | 5 | quiz |
| 3 | The problem: the copy-paste kitchen | 9–11 | 6 | demo |
| 4 | Boxes, the tree, anatomy, JSX rules | 12–16 | 12 | theory |
| 5 | Live: Header, Hero, Footer and App | 17–20 | 15 | **live code** |
| 6 | Classwork 1: your skeleton | 21 | 3 + work | exercise |
| 7 | Props: one card, 25 dishes | 23–27 | 10 | theory |
| 8 | Live: DishCard with props | 28–30 | 12 | **live code** |
| 9 | Live: data file and DishGrid | 31–32 | 10 | **live code** |
| 10 | children, the finished page, mistakes | 33–36 | 8 | theory + quiz |
| 11 | Classwork 2 with AI + Masterclass | 37–41 | 15 + work | exercise + demo |
| 12 | Recap and homework | 42–45 | 5 | wrap |

Total: about 110 minutes of video plus the two classworks.

---

## 1 · Welcome, Le Bistro and your project (slides 1–6)
- **Start:** slide 1 "Everything in its place". **End:** slide 6 "Your project: lecture by lecture".
- **Covers:** today's menu, the five-lecture route, Le Bistro, the four IT Step sites (click each link), the project table (v0.1 to v0.5).
- **Opening:** "Today we turn one big page into small reusable pieces."
- **Next:** "First, a quick warm-up."

## 2 · Warm-up: TypeScript questions (slides 7–8)
- **Start:** slide 7. **End:** slide 8 "Which type fits this dish?".
- **Tip:** ask the viewer to pause on slide 8 and answer before you reveal.
- **Next:** "Now the real problem of today."

## 3 · The problem: the copy-paste kitchen (slides 9–11)
- **Start:** slide 9 "25 dishes. 25 copies.". **End:** slide 11 "What would make this easy?".
- **Covers:** 12 copies, 2 forgotten. The goal: write a piece once, use it everywhere.
- **Next:** "The tool is called a component."

## 4 · Boxes, the tree, anatomy, JSX rules (slides 12–16)
- **Start:** slide 12 "A page is boxes inside boxes". **End:** slide 16 "Order the setup".
- **Covers:** component tree, the three moves (file, function, use), six JSX rules, the order of setup.
- **Shorten:** slide 15 can be a quick pass; viewers can pause on it.
- **Next:** "Let's type it."

## 5 · Live: Header, Hero, Footer and App (slides 17–20)
- **Start:** slide 17 "Recipe: our first component". **End:** slide 20 "Which one is a component?".
- **Type live:** `Header.tsx` in four steps, then `App.tsx`. Copy Hero and Footer from `code/after-L27/src/components/` and say it is the same recipe.
- **Include:** slide 19 "When it goes wrong" (the two-roots error) before the final quiz.
- **Next:** "Your turn."

## 6 · Classwork 1: your skeleton (slide 21)
- **Start/End:** slide 21. Read the task from `classwork.md`: Header, Hero, Footer in your own project, live on Vercel.
- **End line:** "Pause the video. When all three show on screen, press play."
- Do not record the break. Cut straight to video 7.

## 7 · Props: one card, 25 dishes (slides 23–27)
- **Start:** slide 23 "One card. 25 dishes.". **End:** slide 27 "Props on both sides".
- **Covers:** every card says Coq au Vin; a component is a function, props are its inputs; props flow down; the two sides (giving and receiving).
- **Next:** "Now we write DishCard with props."

## 8 · Live: DishCard with props (slides 28–30)
- **Start:** slide 28 "Recipe: a DishCard with props". **End:** slide 30 "Props playground".
- **Type live:** the props type, the parameters, then the JSX (photo, name and price, badge with `&&`, button). Use the playground to show name, price and `isAvailable` changing together.
- **Next:** "One card is done. Now 25."

## 9 · Live: data file and DishGrid (slides 31–32)
- **Start:** slide 31 "From an array to cards". **End:** slide 32 "Recipe: data file and DishGrid".
- **Type live:** the data file, `DishGrid` with `map` and `key={dish.id}`. Say why `key` is the id, not the index.
- **Next:** "One more tool, and then the finished page."

## 10 · children, the finished page, mistakes (slides 33–36)
- **Start:** slide 33 "children: a frame with a hole". **End:** slide 36 "Which line passes the number 32?".
- **Covers:** `Section` with `children`, the page at the end of today, props mistakes, closing quiz.
- **Next:** "Now you build the catalog, with an AI helper."

## 11 · Classwork 2 with AI + Masterclass (slides 37–41)
- **Start:** slide 37 "Prompting with CRAFT". **End:** slide 41 "The short version".
- **Part A (slides 37–38):** CRAFT in five cards, then the task. Viewer pauses, prompts an AI, checks against "Done when". Rule: you must be able to explain one line the AI wrote.
- **Part B (slides 39–41):** the Masterclass, one prompt that rebuilds Le Bistro. Show the parts (39) and the short version (41). Skip the live run if short on time.
- **Option:** split into 11a (37–38) and 11b (39–41) if you prefer shorter files.

## 12 · Recap and homework (slides 42–45)
- **Start:** slide 42 "Two problems, two tools". **End:** slide 45 "Thank you".
- **Covers:** recap, flip cards, homework v0.1, the next problem (L28: state).

---

## Before you record
- [ ] Fresh Vite project open, or `code/after-L27` copied next to it for the copy-paste parts.
- [ ] Browser zoom so code is readable at 1080p (150% in the editor).
- [ ] The four IT Step links and `srms.stepacademy.ge` open in tabs for video 1.
- [ ] Notifications off; deck in full screen; presenter notes on a second screen.
- [ ] Start every video with the title card text from the "Opening" line above.
