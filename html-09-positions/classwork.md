# H/09 · Classwork

Two classworks, ~12 and ~14 minutes. The first one dresses a menu card with absolute overlays inside one relative anchor. The second one builds a menu page that scrolls well (sticky headings, a fixed button, a dropdown above the hero), with an AI for Pro.

---

## Classwork 1 · Dress a menu card (slide 13, before the break)

Create `index.html` and `style.css` in a new folder. Put two dish photos next to `index.html` (any photo, at least 520 × 300), named `coq.jpg` and `ratatouille.jpg`.

### Starter HTML

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Le Bistro · Menu cards</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="cards">
    <article class="card">
      <div class="photo">
        <img src="coq.jpg" alt="Coq au vin in a white bowl">
        <span class="shade"></span>
        <span class="badge">New</span>
        <span class="price">€18</span>
      </div>
      <h2>Coq au vin</h2>
      <p>Braised in red wine, with mushrooms.</p>
    </article>
    <article class="card">
      <div class="photo">
        <img src="ratatouille.jpg" alt="Ratatouille with basil">
        <span class="shade"></span>
        <span class="badge">Vegan</span>
        <span class="price">€14</span>
      </div>
      <h2>Ratatouille <span class="veg">V<span class="tip">Vegetarian</span></span></h2>
      <p>Summer vegetables from the garden.</p>
    </article>
  </main>
</body>
</html>
```

### Base (everyone): badge and price tag

1. Start with the reset (`box-sizing: border-box`), `body { margin: 0; }`, and the two cards side by side with flex (H/08): `.cards { display: flex; gap: 24px; padding: 24px; }` and `.card { flex: 1; }`.
2. Make the photo fill its card: `.photo img { display: block; width: 100%; height: 220px; object-fit: cover; }` (`object-fit: cover` keeps the photo's proportions).
3. Make `.photo` the anchor: `position: relative`.
4. The badge: `position: absolute`, 12px from the top-right corner.
5. The price: `position: absolute`, 12px from the bottom-left corner.
6. Check both cards: each badge sits on its own photo.

### Plus: a hover overlay

- `.shade` covers the whole photo with `position: absolute; inset: 0;` and a dark, see-through background (`rgba(0, 0, 0, .35)`).
- It is invisible (`opacity: 0`) until the mouse is over the photo: `.photo:hover .shade { opacity: 1; }`.
- The badge and the price stay above the shade. Why, without any `z-index`?

### Pro: a centred tooltip

- `.veg` is a small round "V" next to the dish name. Make it the anchor of its tooltip.
- `.tip` sits just above the "V" (`bottom: 100%`), centred over it (`left: 50%` plus a `translate`), on one line (`white-space: nowrap`).
- Hide it until `.veg:hover`.

### Done when

- [ ] Each badge is 12px from its own photo's top-right corner
- [ ] Each price is 12px from its photo's bottom-left corner
- [ ] Only `.photo` (and `.veg` for Pro) has `position: relative`
- [ ] The shade covers the photo on hover, the badge and price stay visible (Plus)
- [ ] The tooltip is centred above the "V" (Pro)

### A good answer

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; }

.cards { display: flex; gap: 24px; padding: 24px; }
.card { flex: 1; border: 2px solid #13233a; }
.card h2, .card p { margin: 12px 16px; }

/* Base */
.photo { position: relative; } /* the containing block of everything below */
.photo img { display: block; width: 100%; height: 220px; object-fit: cover; }
.badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 10px;
  background: #ff8a3d;
}
.price {
  position: absolute;
  bottom: 12px;
  left: 12px;
  padding: 6px 10px;
  background: #13233a;
  color: #fff;
}

/* Plus: .shade comes first in the HTML, so the badge and the price paint above it */
.shade {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, .35);
  opacity: 0;
}
.photo:hover .shade { opacity: 1; }

/* Pro */
.veg {
  position: relative; /* the anchor of the tooltip */
  display: inline-block;
  width: 24px;
  line-height: 24px;
  border-radius: 50%;
  background: #3a8f8a;
  color: #fff;
  text-align: center;
  font-size: 13px;
}
.tip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 6px;
  white-space: nowrap;
  padding: 4px 8px;
  background: #13233a;
  color: #fff;
  display: none;
}
.veg:hover .tip { display: block; }
```

### Common problems (for the lecturer)

| Problem | Fix |
|---|---|
| Both badges fly to the top-right corner of the page | `position: relative` is missing on `.photo`, or it was written on `.badge` |
| The badge sits under the photo, not on it | `position: absolute` is missing on `.badge` |
| The shade hides the badge | `.shade` must come before the badge and the price in the HTML (or give those two `z-index: 1`) |
| The tooltip is off to the right | `left: 50%` places its left edge in the middle; add `transform: translateX(-50%)` |
| The tooltip is cut off | Somebody wrote `overflow: hidden` on the card. Remove it |
| A gap under the image | Images are inline by default: `display: block` on the `img` |

---

## Classwork 2 · A menu page that scrolls well, with an AI (slide 22, after the break)

### Starter HTML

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

The designer already wrote this rule. Keep it as it is:

```css
/* given: the hero has a decorative layer */
.hero { position: relative; z-index: 2; min-height: 50vh; background: #3a8f8a; color: #fff; padding: 40px 24px; }
```

### The task

- **Base:** Each `h2` sticks to the top while its section scrolls past. A fixed "Book a table" button sits 16px from the bottom-right corner of the window, and the last dish and the footer are never hidden under it.
- **Plus:** The header sticks to the top too, and the headings stick just under it. The dropdown (`.menu`, shown on `.dropdown:hover`) opens over the hero. Use the smallest `z-index` values that work, and write your scale in a comment.
- **Pro:** Write a CRAFT prompt for the whole page, let an AI write the CSS, then check every `position` and `z-index` in DevTools (Computed tab). List each thing the AI got wrong.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| C | **Context** | Your HTML, the designer's `.hero` rule, and what should happen when the page scrolls. |
| R | **Role** | "A CSS teacher who explains every `position` and `z-index` in a one-line comment." |
| A | **Action** | "Write the CSS for the sticky header, the sticky headings, the fixed button and the dropdown." |
| F | **Format** | "One `style.css`. Above each `position` rule, a comment that names its containing block." |
| T | **Target** | "Third CSS week. Flexbox is fine for the header row. `z-index` only from the scale 1, 10, 100. No `!important`." |

### A sample prompt

```text
CONTEXT
My HTML is below. The designer's rule must stay:
.hero { position: relative; z-index: 2; ... }
When the page scrolls, the header should stay at the top, each h2 should stick
just under the header while its section is on screen, and a "Book a table" link
should stay 16px from the bottom-right corner of the window. The dropdown .menu
must open over the hero.
(HTML pasted here)

ROLE
A CSS teacher who explains every position and z-index in a one-line comment.

ACTION
Write the CSS for the sticky header, the sticky headings, the fixed button
and the dropdown.

FORMAT
One style.css. Above each position rule, a comment that names its
containing block.

TARGET
Third CSS week. Flexbox is fine for the header row. z-index only from the
scale 1, 10, 100. No !important.
```

### The rules

1. **Predict first.** Before you run the AI's CSS, say which box each positioned element measures from.
2. **Run it, then scroll.** Slowly, to the end of the page. Watch every heading and the button.
3. **Check in DevTools.** Computed tab: `position`, `top`, `z-index` for the header, an `h2`, the menu, the hero.
4. **Log it in `AI.md`:** your prompt, what the AI got wrong, what you changed.

### Done when

- [ ] Each heading sticks inside its own section, then leaves with it
- [ ] The button never hides the last dish or the footer
- [ ] The dropdown opens over the hero (Plus)
- [ ] No `z-index` above 100, and the scale is written in a comment (Plus)
- [ ] `AI.md` lists at least one thing the AI got wrong (Pro)

### What the AI tends to get wrong here (for the lecturer)

| The AI writes | The follow-up prompt |
|---|---|
| `z-index: 9999` on the menu, still under the hero | "Raise the header's z-index above the hero's (2), not the menu's. Explain the stacking context." |
| `position: fixed` for the headings | "The headings must stay inside their sections. Use sticky, not fixed." |
| `position: sticky` without `top` | "Add `top`. Sticky needs an offset." |
| The headings slide under the sticky header | "Give the `h2` a `top` equal to the header's height." |
| `overflow: hidden` on `main` or `body` | "Remove it: an ancestor with `overflow: hidden` stops sticky." |
| The fixed button covers the footer | "Add `padding-bottom` to `body`: the button's height plus 16px." |
| `!important` to win a fight | "No `!important`. Fix the selector or the z-index scale." |

### What a good answer looks like

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; padding-bottom: 80px; } /* room for the button */

/* z-index scale: 1 = small overlaps, 10 = sticky header, 100 = modals */

/* containing block: the window (it sticks inside body) */
.top {
  position: sticky;
  top: 0;
  z-index: 10; /* beats the hero's 2, and takes its dropdown along */
  display: flex;
  align-items: center;
  gap: 24px;
  height: 56px;
  padding: 0 24px;
  background: #13233a;
  color: #fff;
}
.top a { color: inherit; }

/* containing block of .menu */
.dropdown { position: relative; }

/* containing block: .dropdown; painted as part of the header (10) */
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

/* sticks just under the header, only inside its own section */
h2 {
  position: sticky;
  top: 56px;
  margin: 0;
  padding: 8px 24px;
  background: #fff;
}
main p { margin: 0; padding: 10px 24px; }

/* containing block: the window */
.book {
  position: fixed;
  right: 16px;
  bottom: 16px;
  padding: 12px 16px;
  background: #ff8a3d;
  color: #13233a;
}
```

| Level | A good answer |
|---|---|
| Base | Sticky `h2` with `top`, a fixed button, `padding-bottom` on `body` |
| Plus | A sticky header with a `z-index` above the hero's 2, headings with `top` equal to the header height, a scale comment |
| Pro | `AI.md` with the prompt and every wrong value, each checked in DevTools |

### Common problems

| Problem | Fix |
|---|---|
| A heading does not stick | No `top`, or an ancestor has `overflow: hidden` (check `main`, `section` and `body` in Computed) |
| The heading sticks behind the header | `top` must be the header's height (56px here), not 0 |
| The dropdown is under the hero | The header needs a `z-index` above 2. The menu's own number does not matter |
| The dropdown opens at the left of the page | `position: relative` is missing on `.dropdown` |
| The button hides the footer text | `padding-bottom` on `body` |
