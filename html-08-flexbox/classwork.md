# H/08 · Classwork

Two classworks, ~12 and ~14 minutes. The first one builds the Le Bistro top bar, a centred hero and a row of cards with today's alignment properties. The second one reads a real website's top bar in DevTools and rebuilds it, with an AI for Pro.

---

## Classwork 1 · Build the Le Bistro top bar (slide 13, before the break)

Create `index.html` and `style.css` in a new folder. Only today's first-half properties: `display: flex`, `flex-direction`, `justify-content`, `align-items`, `gap`. No floats, no margins between items.

### Starter HTML

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Le Bistro</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="bar">
    <a class="logo" href="#">Le Bistro</a>
    <nav aria-label="Main">
      <ul class="links">
        <li><a href="#menu">Menu</a></li>
        <li><a href="#reserve">Reserve</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
    <a class="book" href="#reserve">Book a table</a>
  </header>

  <section class="hero">
    <h1>Bonjour.</h1>
    <p>French classics in the heart of Tbilisi.</p>
    <div class="actions">
      <a class="book" href="#reserve">Book a table</a>
      <a href="#menu">See the menu</a>
    </div>
  </section>

  <section class="cards" id="menu">
    <article class="card">
      <div>
        <h2>Soup of the day</h2>
        <p>Ask the waiter.</p>
      </div>
      <p class="price">€7</p>
    </article>
    <article class="card">
      <div>
        <h2>Coq au vin</h2>
        <p>Chicken braised in red wine, with mushrooms, lardons and a slice of country bread.</p>
      </div>
      <p class="price">€18</p>
    </article>
    <article class="card">
      <div>
        <h2>Crème brûlée</h2>
        <p>Vanilla custard under burnt sugar.</p>
      </div>
      <p class="price">€6</p>
    </article>
  </section>
</body>
</html>
```

### Base (everyone): the top bar

1. Start `style.css` with the reset from H/07 (`box-sizing: border-box` for everything) and `body { margin: 0; }`.
2. Put the logo, the navigation and the button in one row: `display: flex` on **`.bar`**, the parent.
3. Centre them vertically: `align-items: center` on `.bar`.
4. Logo on the left, button on the right: `justify-content: space-between` on `.bar`.
5. The three links in a row with 24px between them: `display: flex; gap: 24px` on `.links`, and remove the list look (`list-style: none; margin: 0; padding: 0`).

### Plus: a centred hero

- `.hero` gets `min-height: 60vh`.
- Centre its heading, text and buttons in both directions with flex. Hint: the three children should be stacked, so the main axis is vertical.
- The two links in `.actions` sit in a row with a gap of 16px.

### Pro: three cards, one height

- `.cards` puts the three cards in one row with a 24px gap. Give each card `width: 280px`.
- The cards are the same height without writing any `height` (which property gives you that for free?).
- Each card is a flex column, and the price sits at the bottom of every card. Hint: each card has exactly two children.
- Make one description much longer and check that all three prices still line up.

### Done when

- [ ] Logo, links and button are on one line, vertically centred
- [ ] No margins between the links, only `gap`
- [ ] The hero text is centred both ways (Plus)
- [ ] All three prices sit on one line at the bottom of the cards (Pro)
- [ ] Nothing has a fixed `height`

### A good answer

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; }

/* Base */
.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
}
.links {
  display: flex;
  gap: 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Plus */
.hero {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center; /* vertical: the main axis is now top to bottom */
  align-items: center;     /* horizontal */
  text-align: center;
}
.actions { display: flex; gap: 16px; }

/* Pro */
.cards { display: flex; gap: 24px; padding: 24px; }
.card {
  width: 280px;
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* first child at the top, price at the bottom */
  padding: 16px;
  border: 2px solid #131a33;
}
/* equal heights come from align-items: stretch, the default on .cards */
```

### Common problems (for the lecturer)

| Problem | Fix |
|---|---|
| `display: flex` on `.links`, the bar still stacks | Flex goes on the parent of the things that should line up: `.bar` |
| Bullets and an indent next to the links | `list-style: none; margin: 0; padding: 0` on the `ul` |
| `align-items` written on the logo or the button | It is a container property: write it on `.bar` |
| The hero text is not centred vertically | The container needs a height (`min-height: 60vh`). In a column, `justify-content` is the vertical one |
| Gap has no effect | `gap` was written on the items. It belongs on the container |
| Cards have different heights | Somebody wrote a `height` on a card, or changed `align-items` on `.cards` |

---

## Classwork 2 · Read a real top bar, then rebuild it with an AI (slide 23, after the break)

### The task

- **Base:** Pick a public website. Open DevTools (F12), find the top bar's flex container (the `flex` badge in Elements) and write down: `justify-content`, `align-items`, `gap`, and which child grows (`flex-grow`) or has an auto margin. **Write the date you measured.**
- **Plus:** Build the Le Bistro bar with the same technique. Add a search field (`<input type="search">`) if the site's bar has one. Check it at 1440px and at 360px wide (Device toolbar, Ctrl+Shift+M): nothing may stick out at 360px.
- **Pro:** Write a CRAFT prompt from your notes, let an AI write the CSS, then check every property in DevTools. List each thing the AI got wrong.

Slide 22 shows six bars measured on 2026-10-30. You may pick one of them, but then compare your numbers with the slide: sites change.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| C | **Context** | Your dated measurements of the bar, and your HTML. |
| R | **Role** | "A CSS teacher who explains each flex property in a short comment." |
| A | **Action** | "Write the CSS for the Le Bistro top bar so it shares the space like the bar I measured." |
| F | **Format** | "One `style.css`. A one-line comment above each rule. Nothing else." |
| T | **Target** | "Second flexbox lesson. Use flex, gap, `flex-grow` or an auto margin. No floats, no `position`, no grid, no fixed pixel widths on the bar items." |

### A sample prompt

```text
CONTEXT
I measured the top bar of en.wikipedia.org on 2026-10-30 (window 1440px):
the header is display: flex; align-items: center; gap: 16px.
Its right part has flex-grow: 1, and inside it the search box has flex-grow: 1.
My HTML:
<header class="bar">
  <a class="logo" href="#">Le Bistro</a>
  <input class="search" type="search" placeholder="Search the menu" aria-label="Search the menu">
  <nav aria-label="Main"><ul class="links">…three links…</ul></nav>
</header>

ROLE
A CSS teacher who explains each flex property in a short comment.

ACTION
Write the CSS for this bar so the search box takes all the free space,
the logo and the links keep their natural size, and everything is
vertically centred.

FORMAT
One style.css with a one-line comment above each rule.

TARGET
Second flexbox lesson. Use flex, gap and flex-grow. No floats, no position,
no grid, no fixed pixel widths on the bar items.
```

### The rules

1. **Measure first, prompt second.** The AI only knows what you write in Context.
2. **Run it** and compare with DevTools: the bar's `justify-content`, `gap`, and the growing item's `flex-grow`.
3. **One step at a time.** Ask for the bar first, then for the narrow screen.
4. **Log it in `AI.md`:** your prompt, what the AI got wrong, what you changed.

### Done when

- [ ] A dated table with the bar's properties, found in DevTools
- [ ] Your bar uses the same technique (grow or auto margin)
- [ ] Nothing sticks out at 360px
- [ ] `AI.md` lists at least one thing the AI got wrong (Pro)

### What the AI tends to get wrong here (for the lecturer)

| The AI writes | The follow-up prompt |
|---|---|
| `justify-content: space-between` plus fixed widths | "Let the search box grow with `flex-grow: 1` instead of fixed widths." |
| `float: left` or `position: absolute` for the logo | "Only flexbox. No floats, no `position`." |
| `margin-right` on every link | "Use `gap` on the container instead of margins on the items." |
| `flex: 1` on every item | "Only the search box should grow. The logo and the links keep their size." |
| No `align-items`, so the input is stretched tall | "Centre the items on the cross axis with `align-items: center`." |
| `width: 100vw` on the header | "Remove `100vw`. A block header already fills its parent." |
| The search box pushes the links off screen at 360px | "Add `min-width: 0` to the search box so it can shrink." |

### What a good answer looks like

```css
/* one row, vertically centred, 16px between the parts */
.bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 24px;
}

/* the search box takes the free space and may shrink below its default size */
.search {
  flex-grow: 1;
  min-width: 0;
}

/* links in a row, spaced by gap, not by margins */
.links {
  display: flex;
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}
```

| Level | A good answer |
|---|---|
| Base | A dated table: `justify-content`, `align-items`, `gap`, who grows or has an auto margin |
| Plus | The same technique in your bar, checked at 1440px and 360px |
| Pro | `AI.md` with the prompt and every wrong value, each checked in DevTools |

### Common problems

| Problem | Fix |
|---|---|
| The `flex` badge is not visible | It sits next to the opening tag in Elements. Look one or two levels up from the links |
| The numbers differ from slide 22 | Sites change, and the window size matters. Write your own date and width |
| The bar wraps into two lines at 360px | The links are too wide: smaller gap, or let the search box shrink (`min-width: 0`) |
| The input is as tall as the bar | `align-items: center` is missing on the bar |
