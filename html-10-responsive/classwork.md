# H/10 · Classwork

Two classworks. The first (about 12 minutes, slide 13, before the break) builds a restaurant page that works at three widths, mobile first. The second (about 16 minutes, slide 25, after the break) repairs a page that breaks at 375 px, with an AI for Pro.

---

## Classwork 1 · A restaurant on three screens (slide 13)

Create `index.html` and `style.css` in a new folder. Use the page below. Only these tools: the viewport tag, mobile-first rules, `min-width` media queries, `max-width: 100%` for images, `clamp()` for the heading, and `srcset` for the photo. No fixed `px` widths on the page.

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
  </header>

  <main>
    <section class="hero">
      <h1>Bonjour, Tbilisi.</h1>
      <p>Steak frites, onion soup and crème brûlée, cooked to order.</p>
      <img src="img/espresso-960.jpg" alt="A cup of espresso" width="960" height="643">
    </section>

    <section id="menu" class="dishes">
      <article class="dish"><h2>Steak frites</h2><p>Grilled beef, twice-cooked fries.</p><b>$18</b></article>
      <article class="dish"><h2>Onion soup</h2><p>Gruyère, sourdough, a slow broth.</p><b>$9</b></article>
      <article class="dish"><h2>Crème brûlée</h2><p>Vanilla, a crisp sugar top.</p><b>$8</b></article>
      <article class="dish"><h2>Quiche lorraine</h2><p>Bacon, cream, a short crust.</p><b>$11</b></article>
      <article class="dish"><h2>Salade niçoise</h2><p>Tuna, egg, olives, green beans.</p><b>$12</b></article>
      <article class="dish"><h2>Tarte tatin</h2><p>Caramel apples, warm pastry.</p><b>$7</b></article>
    </section>
  </main>
</body>
</html>
```

Copy `img/` from the lecture folder (`html-10-responsive/img/`), or use any photo and change the `img` tag.

### The rules you need

```css
/* base: the phone (one column, nav as a column) */
body { margin: 0; font: 17px/1.5 system-ui, sans-serif; }
.links { display: flex; flex-direction: column; gap: 8px; list-style: none; padding: 0; }
.dishes { display: grid; grid-template-columns: 1fr; gap: 16px; }
img { max-width: 100%; height: auto; display: block; }

/* from 40em (640 px): two dishes per row */
@media (min-width: 40em) {
  .dishes { grid-template-columns: 1fr 1fr; }
}

/* from 64em (1024 px): three dishes, nav as a row */
@media (min-width: 64em) {
  .dishes { grid-template-columns: repeat(3, 1fr); }
  .links { flex-direction: row; }
}
```

### Done when

- The page has no sideways scroll at 375 px, 768 px and 1280 px (check with DevTools' device toolbar and the scroll bar).
- The viewport tag is in the head.
- One column on a phone, two from 40em, three from 64em.
- The heading uses `clamp()`, or a comment says why `rem` is enough.

### Plus (+10 minutes)

- The heading with `font-size: clamp(2rem, 1rem + 5vw, 4rem)`, and a comment on each value: why this minimum and this maximum?
- A comment next to each media query: why is the breakpoint here? (Hint: drag the width until the page looks wrong, then write down that number.)

### Pro (+10 minutes)

- A `picture` for the hero: a 3:4 crop below 700 px (`img/espresso-portrait-600.jpg`) and the wide photo from 700 px (`img/espresso-960.jpg`).
- `srcset` and `sizes` for the photo, not only `picture`. Explain the choice in one line.
- No `px` widths left on the page. Every width is `%`, `fr`, `rem`, `max-width` or `min()`.

### Common problems (for the lecturer)

| Students see | Cause | Fix |
|---|---|---|
| A sideways scroll on the phone | a `width` in `px` on a wrapper, or the photo has no `max-width` | `max-width: 100%` on `img`, `width: auto` or `max-width` on the wrapper |
| The page looks tiny on a phone | the viewport tag is missing | add `<meta name="viewport" content="width=device-width, initial-scale=1">` |
| Two columns on a phone | the `min-width` query is written with `max-width` by mistake, or the base rule comes after it | base rule first; check the query name |
| The heading is huge on a phone | a `px` size with no `clamp()` | `clamp(2rem, 1rem + 5vw, 4rem)` |
| The nav is squashed on 768 px | the breakpoint is an iPad number, not the nav's | move the breakpoint to where the nav fits |

---

## Classwork 2 · Repair a broken page (slide 25, after the break, AI for Pro)

The page on the slide is the one below. Students open it at 375 px, find the four bugs, and fix them.

### The page as sent

```css
.page { width: 980px; }                       /* bug 1: a fixed page width */
.photo { width: 1600px; }                     /* bug 2: a photo with no limit */
.t { font-size: 64px; }                       /* bug 3: a heading in fixed px */
.card { width: 340px; }                       /* bug 4: cards in fixed px */
```

### The answer

```css
.page { width: auto; }
.photo { max-width: 100%; height: auto; width: auto; }
.t { font-size: clamp(2rem, 1rem + 5vw, 4rem); }
.card { width: auto; flex: 1 1 240px; }
```

### Done when

- Sideways scroll reads 0 at 375 px (DevTools, or the readout on the slide).
- The heading is inside the screen.
- Each fix has a comment: which bug it fixes, and why it works.

### Pro (AI, +1 point)

Ask an AI for the four fixes, then check each one in the browser. Do not accept a fix you have not measured. A sample prompt:

> I have a product page that scrolls sideways on a 375 px phone. The CSS has a fixed width of 980 px on `.page`, a photo 1600 px wide, a heading with `font-size: 64px`, and cards 340 px wide. Give me the smallest change for each, one line of CSS each, and say what each one fixes. Do not use JavaScript. I will check every fix with DevTools at 375 px.

Check the answer: does the AI keep the photo's shape (`height: auto`)? Does it use `clamp()` with a `rem` minimum? Does it leave any `px` width on the page?

### What the AI tends to get wrong here

- `width: 100%` on the photo, which also enlarges small photos. The answer is `max-width: 100%`.
- A `vw` heading with no minimum: too small on a 320 px phone. Use `clamp()`.
- Media queries that change the cards but not the nav, or the other way round.

---

## Homework (slide 27)

Base (8 points): one page with the viewport tag, mobile-first rules, no sideways scroll at 320, 375, 768 and 1280 px, and photos with `max-width: 100%`. Plus (1 point): every heading uses `clamp()` with a comment. Pro (1 point): a `picture` hero and a short note on one real site measured on a phone (what breakpoints it uses, from DevTools).

Submit a link to your page and a screenshot at 375 px.
