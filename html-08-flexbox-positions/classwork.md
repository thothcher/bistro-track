# H/08 · Classwork

Two classworks, ~12 and ~14 minutes. The first one (before the break) builds the Le Bistro top bar, a centred hero and a row of cards with flexbox. The second one (after the break) pins badges and price tags on the dish photos and makes the menu scroll well, with an AI for Pro.

---

## Classwork 1 · Build the Le Bistro top bar (slide 17, before the break)

Create `index.html` and `style.css` in a new folder. Only flexbox: `display: flex`, the two axes, `justify-content`, `align-items`, `gap`, `flex-wrap` and `flex`. No floats, no margins between items.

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
- Centre its heading, text and buttons in both directions with flex. Hint: the three children are stacked, so the main axis is vertical.
- The two links in `.actions` sit in a row with a gap of 16px.

### Pro: three equal cards

- `.cards` puts the three cards in one row with a 24px gap.
- The three cards are equally wide, whatever their text: `flex: 1`.
- The cards are the same height without writing any `height` (which default gives you that?).
- Each card is a flex column, and the price sits at the bottom of every card. Hint: each card has exactly two children.
- Make one description much longer and check that all three prices still line up.

### Done when

- [ ] Logo, links and button are on one line, vertically centred
- [ ] No margins between the links, only `gap`
- [ ] The hero text is centred both ways (Plus)
- [ ] Three equal cards, all prices on one line at the bottom (Pro)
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
  flex: 1;                        /* equal shares of the row */
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* first child at the top, price at the bottom */
  padding: 16px;
  border: 2px solid #13233a;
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
| The long card is wider than the others | `flex: 1` is missing: without it, each card starts from its content width |
| Cards have different heights | Somebody wrote a `height` on a card, or changed `align-items` on `.cards` |

---

## Classwork 2 · Pin the badges, then scroll well (slide 31, after the break)

### Starter HTML

Keep the top bar and the hero from Classwork 1, and give the header a dropdown. Put two dish photos next to `index.html` (any photo, at least 520 × 300), named `coq.jpg` and `ratatouille.jpg`.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Le Bistro · Menu</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="top">
    <a class="logo" href="#">Le Bistro</a>
    <div class="dropdown">
      <span>Menu ▾</span>
      <ul class="menu">
        <li><a href="#starters">Starters</a></li>
        <li><a href="#mains">Mains</a></li>
        <li><a href="#desserts">Desserts</a></li>
      </ul>
    </div>
  </header>

  <section class="hero"><h1>Bonjour.</h1></section>

  <section class="cards">
    <article class="card">
      <div class="photo">
        <img src="coq.jpg" alt="Coq au vin in a white bowl">
        <span class="badge">New</span>
        <span class="price">€18</span>
      </div>
      <h2>Coq au vin</h2>
    </article>
    <article class="card">
      <div class="photo">
        <img src="ratatouille.jpg" alt="Ratatouille with basil">
        <span class="badge">Vegan</span>
        <span class="price">€14</span>
      </div>
      <h2>Ratatouille</h2>
    </article>
  </section>

  <main>
    <section id="starters">
      <h2>Starters</h2>
      <p>Soup of the day · €7</p><p>Escargots · €12</p><p>Salade niçoise · €14</p><p>Oysters · €16</p>
    </section>
    <section id="mains">
      <h2>Mains</h2>
      <p>Coq au vin · €18</p><p>Ratatouille · €14</p><p>Steak frites · €21</p><p>Bouillabaisse · €24</p>
    </section>
    <section id="desserts">
      <h2>Desserts</h2>
      <p>Crème brûlée · €6</p><p>Tarte Tatin · €7</p><p>Mousse au chocolat · €6</p><p>Cheese board · €9</p>
    </section>
  </main>

  <footer>© Le Bistro · Tbilisi</footer>
  <a class="book" href="#reserve">Book a table</a>
</body>
</html>
```

The designer already wrote this rule. Keep it as it is (it matters for Pro):

```css
/* given: the hero has a decorative layer */
.hero { position: relative; z-index: 2; min-height: 50vh; background: #3a8f8a; color: #fff; padding: 40px 24px; }
```

### The task

- **Base, badge and price:** the two cards side by side (flex, as in Classwork 1). Each `.photo` is the anchor. The badge sits 12px from the photo's top-right corner, the price 12px from its bottom-left corner. Check both cards: every badge sits on its own photo.
- **Plus, a menu that scrolls well:** each `h2` in `main` sticks to the top while its section scrolls past. A fixed "Book a table" button sits 16px from the bottom-right corner of the window, and the last dish and the footer are never hidden under it.
- **Pro, with an AI:** the header sticks to the top too (the `main` headings stick just under it), and the dropdown (`.menu`, shown on `.dropdown:hover`) opens over the hero. Write a CRAFT prompt, let an AI write that CSS, then check every `position` and `z-index` in DevTools (Computed tab). List each thing the AI got wrong.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| C | **Context** | Your HTML, the designer's `.hero` rule, and what should happen when the page scrolls. |
| R | **Role** | "A CSS teacher who explains every `position` and `z-index` in a one-line comment." |
| A | **Action** | "Write the CSS for the sticky header, the sticky headings and the dropdown." |
| F | **Format** | "One `style.css`. Above each `position` rule, a comment that names its containing block." |
| T | **Target** | "Second week of layout. Flexbox is fine for the header row. `z-index` only from the scale 1, 10, 100. No `!important`." |

### A sample prompt

```text
CONTEXT
My HTML is below. The designer's rule must stay:
.hero { position: relative; z-index: 2; ... }
When the page scrolls, the header should stay at the top and each h2 in main
should stick just under the header while its section is on screen.
The dropdown .menu must open over the hero.
(HTML pasted here)

ROLE
A CSS teacher who explains every position and z-index in a one-line comment.

ACTION
Write the CSS for the sticky header, the sticky headings and the dropdown.

FORMAT
One style.css. Above each position rule, a comment that names its
containing block.

TARGET
Second week of layout. Flexbox is fine for the header row. z-index only from
the scale 1, 10, 100. No !important.
```

### The rules

1. **Predict first.** Before you run any CSS, say which box each positioned element measures from.
2. **Run it, then scroll.** Slowly, to the end of the page. Watch every heading and the button.
3. **Check in DevTools.** Computed tab: `position`, `top`, `z-index` for the header, an `h2`, the menu, the hero.
4. **Log it in `AI.md`:** your prompt, what the AI got wrong, what you changed.

### Done when

- [ ] Every badge is 12px from its own photo's top-right corner, every price 12px from its bottom-left
- [ ] Only `.photo` (and `.dropdown` for Pro) has `position: relative`
- [ ] Each heading sticks inside its own section, then leaves with it (Plus)
- [ ] The button never hides the last dish or the footer (Plus)
- [ ] The dropdown opens over the hero, no `z-index` above 100, `AI.md` lists at least one AI mistake (Pro)

### What the AI tends to get wrong here (for the lecturer)

| The AI writes | The follow-up prompt |
|---|---|
| `z-index: 9999` on the menu, still under the hero | "Raise the header's z-index above the hero's (2), not the menu's. Explain the stacking context." |
| `position: fixed` for the headings | "The headings must stay inside their sections. Use sticky, not fixed." |
| `position: sticky` without `top` | "Add `top`. Sticky needs an offset." |
| The headings slide under the sticky header | "Give the `h2` a `top` equal to the header's height." |
| `overflow: hidden` on `main` or `body` | "Remove it: an ancestor with `overflow: hidden` stops sticky." |
| `!important` to win a fight | "No `!important`. Fix the selector or the z-index scale." |

### What a good answer looks like

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; padding-bottom: 80px; } /* room for the button */

/* z-index scale: 1 = small overlaps, 10 = sticky header, 100 = modals */

/* Base: the cards, one anchor per photo */
.cards { display: flex; gap: 24px; padding: 24px; }
.card { flex: 1; border: 2px solid #13233a; }
.card h2 { margin: 12px 16px; }
.photo { position: relative; } /* the containing block of the badge and the price */
.photo img { display: block; width: 100%; height: 220px; object-fit: cover; }
.badge { position: absolute; top: 12px; right: 12px; padding: 6px 10px; background: #ff8a3d; }
.price { position: absolute; bottom: 12px; left: 12px; padding: 6px 10px; background: #13233a; color: #fff; }

/* Plus: each heading sticks under the header (56px), only inside its own section */
main h2 {
  position: sticky;
  top: 56px;
  margin: 0;
  padding: 8px 24px;
  background: #fff;
}
main p { margin: 0; padding: 10px 24px; }

/* Plus: the window is the containing block */
.book {
  position: fixed;
  right: 16px;
  bottom: 16px;
  padding: 12px 16px;
  background: #ff8a3d;
  color: #13233a;
}

/* Pro: sticks to the top of the window; 10 beats the hero's 2, and takes its dropdown along */
.top {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 24px;
  height: 56px;
  padding: 0 24px;
  background: #13233a;
  color: #fff;
}
.top a { color: inherit; }
.dropdown { position: relative; } /* the containing block of .menu */
.menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin: 0;
  padding: 8px 0;
  list-style: none;
  background: #fff;
  border: 2px solid #13233a;
  display: none;
}
.menu a { display: block; padding: 6px 16px; color: #13233a; }
.dropdown:hover .menu { display: block; }
```

| Level | A good answer |
|---|---|
| Base | `.photo` relative, badge and price absolute, both cards correct |
| Plus | Sticky `h2` with `top`, a fixed button, `padding-bottom` on `body` |
| Pro | A sticky header with a `z-index` above the hero's 2, `AI.md` with the prompt and every wrong value |

### Common problems

| Problem | Fix |
|---|---|
| Both badges fly to the top-right corner of the page | `position: relative` is missing on `.photo`, or it was written on `.badge` |
| The badge sits under the photo, not on it | `position: absolute` is missing on `.badge` |
| A gap under the image | Images are inline by default: `display: block` on the `img` |
| A heading does not stick | No `top`, or an ancestor has `overflow: hidden` (check `main`, `section` and `body` in Computed) |
| The heading sticks behind the header | `top` must be the header's height (56px here), not 0 |
| The dropdown is under the hero | The header needs a `z-index` above 2. The menu's own number does not matter |
| The dropdown opens at the left of the page | `position: relative` is missing on `.dropdown` |
| The button hides the footer text | `padding-bottom` on `body` |
