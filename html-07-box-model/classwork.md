# H/07 · Classwork

Two classworks, ~12 and ~14 minutes. The first one builds a card and proves its size with numbers. The second one inspects a real website and is finished with an AI.

---

## Classwork 1 · Build and measure one card (slide 12, before break)

Create `card.html` and `style.css` in a new folder. The card is a menu dish.

### Starter HTML

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Menu card</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <article class="card">
    <h2>Coq au vin</h2>
    <p class="price">€18</p>
    <p>Chicken braised in red wine, with mushrooms and lardons.</p>
  </article>
</body>
</html>
```

### Base (everyone)

1. Give `.card` these four values: `width: 320px`, `padding: 24px`, `border: 3px solid`, `margin: 16px`.
2. **Before** you add `box-sizing`, open DevTools, select the card, and write the border-box width in a comment. (Prediction: 320 + 2 × 24 + 2 × 3 = **374px**.)
3. Add this at the top of `style.css` and measure again: it is now **320px**.

   ```css
   *, *::before, *::after {
     box-sizing: border-box;
   }
   ```
4. Write the visible width and the margin-box width in a comment (320px and 352px).

### Plus

- Duplicate the card three times, in a column.
- The cards have `margin: 16px` on every side. Predict the gap between two cards, then **measure it** (DevTools Computed, or the ruler in Elements). It is 16px, not 32px: vertical margins collapse.
- Make the gap 24px using only `margin-bottom: 24px` on the cards (and `margin: 0` for the other sides).

### Pro

- Remove the `border-box` reset and take a screenshot of the Computed box diagram showing the 374px.
- Add a card image with `max-width: 100%; height: auto;` and show that it never pokes out of a 320px card.
- Write the content-box maths for both versions in a short note.

### Done when

- [ ] You wrote a prediction before you measured
- [ ] The Computed diagram shows 320 × … with `border-box`
- [ ] Gap between cards measured, not guessed
- [ ] You can explain why the gap was not 32px

### Common problems (for the lecturer)

| Problem | Fix |
|---|---|
| Students read the width from the ruler by eye | Ask for the number from the Computed tab |
| The width still reads 374px after adding `box-sizing` | The reset has a typo or is not in the linked file. Select the card and look for `box-sizing` in the Styles pane |
| Gap is 16px and they think it is a bug | It is the lesson. Show the margin collapse slide |
| Card is wider than the window on a phone | `width: 320px` is fixed. Replace with `max-width: 320px; width: 100%` |
| `margin: 16px auto` centres nothing | Needs a width smaller than the parent; fine for the card, not for an inline element |

---

## Classwork 2 · Inspect a real site, then rebuild it with an AI (slide 20, after break)

### The task

- **Base:** Pick any public restaurant or shop site. Inspect one product card. Write down its content width, padding, border and margin from the Computed tab, whether the site uses `border-box`, the root font size, and the units it uses for text and widths. **Write the date you measured.**
- **Plus:** Rebuild that card with your own HTML and CSS and match its size within 2px. Use `rem` for text and `%` or `max-width` for the width.
- **Pro:** Ask an AI for the card CSS from your measurements. Check every number against DevTools and list each value the AI got wrong.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| C | **Context** | Your table of measurements (width, padding, border, margin, root font size) and your card's HTML. |
| R | **Role** | "A CSS teacher who shows the box-model maths in comments." |
| A | **Action** | "Write the CSS for this card so its visible size matches the table." |
| F | **Format** | "One `style.css`. A comment above each rule with the total width calculation." |
| T | **Target** | "I am in my second CSS week. Use `border-box`, `rem` for text, no flex or grid." |

### A sample prompt

```text
CONTEXT
A product card measured on a public site on 2026-10-23:
content 280px, padding 20px, border 1px, margin 12px, root font size 16px.
My HTML: <article class="card"><h2>…</h2><p class="price">…</p><p>…</p></article>

ROLE
A CSS teacher who shows the box-model maths in comments.

ACTION
Write CSS so the visible card is 322px wide on screen, and the margin box
is 346px wide.

FORMAT
One style.css, with the calculation in a comment above .card.

TARGET
Second CSS week. Use box-sizing: border-box, rem for text, no flex or grid.
```

### The rules

1. **Do the maths yourself first.** With `border-box` the visible width is the `width` you write. With the sample numbers: 280 + 2 × 20 + 2 × 1 = 322px.
2. **Run it** and read the real numbers from the Computed tab.
3. **One step at a time.** Ask for the card first, then for the text sizes in `rem`.
4. **Log it in `AI.md`:** your prompt, the numbers the AI got wrong, what you changed.

### Done when

- [ ] A table of measurements with a date
- [ ] Your rebuilt card is within 2px of the measured one
- [ ] Text in `rem`, width in `%` or `max-width`
- [ ] `AI.md` lists at least one wrong value

### What the AI tends to get wrong here (for the lecturer)

| The AI writes | The follow-up prompt |
|---|---|
| `width: 322px` **and** `box-sizing: content-box` | "Use `border-box`, so `width` is the visible width." |
| Forgets that the margin is outside the border | "Recompute: the margin box is the visible width plus 2 × margin." |
| `px` for all font sizes | "Use `rem` for every font size." |
| A fixed `width` that overflows on a phone | "Use `max-width` and `width: 100%`." |
| `100vw` for a full-width block | "Replace `100vw` with `100%`. Explain the sideways scrollbar." |

### What a good answer looks like

```css
*, *::before, *::after { box-sizing: border-box; }

/* visible width = 322px (border-box). margin box = 322 + 2 × 12 = 346px */
.card {
  width: 100%;
  max-width: 322px;
  padding: 20px;
  border: 1px solid #ccc;
  margin: 12px;
}

.card h2 { font-size: 1.25rem; margin: 0 0 .5rem; }
.card .price { font-size: 1rem; font-weight: 700; }
```

| Level | A good answer |
|---|---|
| Base | A dated table with all seven numbers, found in DevTools |
| Plus | A card within 2px, text in `rem`, `max-width` used |
| Pro | A list of wrong AI values, each checked against Computed |

### Common problems

| Problem | Fix |
|---|---|
| The site's numbers do not add up | Sites use `border-box`, so the content width is smaller than the card. Read the box diagram |
| Measurements without a date | Sites change. Add "measured on …" in the table |
| DevTools panel is docked and squeezes the page | Dock to the bottom or open it in a separate window (⋮ menu) |
