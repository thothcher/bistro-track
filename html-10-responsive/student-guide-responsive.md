# Responsive web design: a student guide

Read one slide at a time. Each slide has one idea, a short example, a **Don't**, and a **Check it**. Open your page in Chrome, press `Ctrl+Shift+M` (the device toolbar) and drag the width to test every example.

---

## Slide 1 · What "responsive" means

One page, many screens. A phone is about 375 px wide, a laptop about 1280 px. A responsive page works on both. It uses three tools together:

1. **Flexible layout**: widths in `%`, `fr` and `max-width`, not fixed `px`.
2. **Flexible pictures**: photos shrink with their box.
3. **Media queries**: CSS rules that switch on at a chosen screen width.

**Check it:** open your page at a phone width. Is anything cut off, or does the page scroll sideways?

---

## Slide 2 · Tell the phone the real width

A phone browser draws a page about 980 px wide unless you say otherwise. Put this line in the `<head>`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

**Don't** add `maximum-scale=1` or `user-scalable=no`. They stop people from zooming, and people who need bigger text cannot read the page.

**Check it:** without the line, the text looks tiny on a phone. With it, the text is the normal size.

---

## Slide 3 · Start with the phone (mobile first)

Write the simple layout first, for small screens. Then add rules for bigger screens with `min-width`.

```css
.cards {
  display: grid;
  grid-template-columns: 1fr;     /* phone: one column */
  gap: 1rem;
}

@media (min-width: 40em) {        /* 640 px and wider: two columns */
  .cards { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 64em) {        /* 1024 px and wider: three columns */
  .cards { grid-template-columns: repeat(3, 1fr); }
}
```

**Don't** write the big layout first and then undo it for phones with `max-width`. That is more code and more bugs. Slide 7 shows how `max-width` works, and when it is the right tool.

**Check it:** drag the width. You see 1 column, then 2, then 3.

---

## Slide 4 · Why mobile first?

Mobile first is a habit, not a browser rule. Write the simple layout, then add rules as there is more room. Four reasons it works well:

1. **The base is the simple layout.** One column needs no rule at all, so the phone gets the easiest code to read and test.
2. **Each rule adds one change.** A `min-width` rule says "there is room now, so do this". Nothing has to be undone.
3. **Fewer overrides.** Desktop first means every big layout needs an "undo" for each smaller screen. Undo rules are where the bugs hide.
4. **The reading order matches the phone.** On a phone the content comes one block after another. A mobile-first page keeps that order in the HTML, so a screen reader or keyboard user reads it in the same order.

### How it happens

Every rule in the file is downloaded. The browser applies only the rules whose condition is true at the current width. This is the cards example from slide 3:

| Window width | Base rule | `min-width: 40em` | `min-width: 64em` | Result |
|---|---|---|---|---|
| 320 px | applies | no | no | 1 column |
| 768 px | applies | yes | no | 2 columns |
| 1280 px | applies | yes | yes | 3 columns |

**Don't** write one rule per device: an "iPhone" rule, an "iPad" rule, a "laptop" rule. Write a rule where the content breaks (slide 8).

**Check it:** drag the window from 320 px to 1280 px. The number of columns changes twice: at 640 px and at 1024 px.

---

## Slide 5 · Use relative sizes, not fixed px

| Thing | Use | Avoid |
|---|---|---|
| Width of a box | `width: 100%` or `max-width: 60rem` | `width: 1000px` |
| Space between items | `gap: 1rem` (about `0.5rem` to `2rem`) | `gap: 1000px` |
| Text size | `rem`, or `clamp()` (slide 9) | `font-size: 64px` on a heading |
| Height of a box with text | let the content decide (`height: auto`), or `min-height` | `height: 300px` (the text is cut off) |
| Borders, shadows, thin lines | `px` is fine | |

**Rule of thumb:** if the number of pixels would be wrong on another screen, use `rem` or `%`.

```css
.page {
  box-sizing: border-box; /* the padding counts inside the width */
  max-width: 60rem;       /* at most 960 px wide, but it shrinks on a phone */
  margin-inline: auto;    /* centred on a laptop */
  padding-inline: 1rem;   /* a little space at the edges */
}
```

**Check it:** on a laptop the page is 960 px wide and sits in the middle. On a phone it fills the screen, and the text stays 1rem away from each edge.

---

## Slide 6 · Media queries: an "if" for the screen

A media query says: "If the window is at least this wide, use these rules."

```css
@media (min-width: 40em) {      /* 40em = 640 px with normal text */
  .cards { grid-template-columns: 1fr 1fr; }
}
```

- Write the width in `em`. With normal text, `40em` is 640 px. It also grows when the user makes the text bigger.
- Add a comment with the `px` value, so the next person knows the number.
- Two or three queries are usually enough. More than five usually means the layout needs a rethink.

**Check it:** DevTools → the Styles panel. The active `@media` rule is shown there.

---

## Slide 7 · max-width: the same idea, the other way round

A max-width query says: "If the window is at most this wide, use these rules." It starts from the big screen and undoes things for smaller ones. It works, and you will meet it in older code.

```css
.cards { grid-template-columns: repeat(3, 1fr); }   /* laptop: three columns */

@media (max-width: 63.99em) {    /* up to 1023.84 px: two columns */
  .cards { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 39.99em) {    /* up to 639.84 px: one column */
  .cards { grid-template-columns: 1fr; }
}
```

**Why 63.99em and not 64em?** `max-width: 64em` and `min-width: 64em` would both be true at exactly 1024 px. Using 63.99em (1023.84 px) leaves no width in two rules.

Each max-width query covers the left side of the scale, from 0 up to its number. A min-width query covers the right side, from its number up:

- `max-width: 63.99em` applies from 0 to 1023.84 px.
- `max-width: 39.99em` applies from 0 to 639.84 px.
- For contrast, `min-width: 40em` applies from 640 px to 1280 px.

### How the browser reads it

1. It knows the window width, for example 800 px.
2. It checks the first query: is 800 px at most 1023.84 px? Yes, so its rules apply.
3. It checks the second query: is 800 px at most 639.84 px? No, so its rules do not apply.
4. The rules that apply are added to the page. If two of them set the same property, the one written later wins.
5. Each time the width changes, the browser checks all the queries again.

### Which rules win at three widths

| Window width | Base rule | `max-width: 63.99em` | `max-width: 39.99em` | Result |
|---|---|---|---|---|
| 320 px | applies, then overridden | yes | yes | 1 column |
| 768 px | applies, then overridden | yes | no | 2 columns |
| 1280 px | applies | no | no | 3 columns |

**Don't** write the phone rule first. At 320 px both queries are true, and the rule written later wins. Write the largest `max-width` first and the smallest last, as in the code above.

**Check it:** drag the window across 1024 px, then across 640 px. The columns change at the same two places as the min-width version on slide 4.

### When to use which

- **A new page:** start with `min-width`, as on slides 3 and 4.
- **An old desktop page that needs one fix for phones:** add one `max-width` rule at the end of the file. It changes the phone and leaves the rest alone.
- **One band of widths:** combine both, for example `@media (min-width: 40em) and (max-width: 63.99em)`. Use it only when a middle size needs its own rules.

---

## Slide 8 · Pick breakpoints from your content, not from devices

**Don't** write rules for a device: `@media (width: 375px)`, "iPhone rules", "iPad rules". Devices change every year, and your content does not.

**Method:**

1. Open the page. Drag the window slowly from 320 px wide.
2. Stop where the layout looks bad: a menu wraps badly, a card gets too narrow, a line of text runs too long.
3. Write the breakpoint at that width, in `em`.

In the ruler example, 600 px is the place where a layout breaks. That is 37.5em, so the rule is `@media (min-width: 37.5em)`. The device sizes 375 px and 768 px are not breakpoints for your page.

**Check it:** resize the window again. If the layout still breaks between two breakpoints, add one more.

---

## Slide 9 · Text that grows and shrinks: clamp()

`clamp(minimum, preferred, maximum)` gives a size that grows with the screen, but never goes below the minimum or above the maximum.

```css
h1 {
  font-size: clamp(2rem, 1rem + 5vw, 4rem);
}
```

Read it as: **at least** `2rem` (32 px), **at most** `4rem` (64 px), and in between `1rem + 5vw` (1rem plus 5% of the screen width).

**Don't** use `font-size: 5vw` on its own. On a small phone the text becomes tiny, and the user cannot make it bigger.

**Check it:** at 340 px the heading is 33 px. From about 960 px it stops growing at 64 px.

---

## Slide 10 · Pictures that fit

```css
img {
  max-width: 100%;     /* never wider than its box */
  height: auto;        /* keep the shape when the width changes */
}
```

```html
<img src="img/espresso-960.jpg" alt="A cup of espresso"
     width="960" height="643">
```

- `width` and `height` in the HTML tell the browser the shape before the file loads, so the text below does not jump.
- `srcset` offers the same picture in several sizes. The browser picks one: a phone gets a small file.
- `picture` shows a different crop on a different screen.

**Don't** write `img { width: 1600px; }`. On a phone the photo runs off the screen.

**Check it:** no photo goes past the edge of the screen at 320 px.

---

## Slide 11 · The testing loop (three minutes, every time)

1. Open DevTools (`F12`), then the device toolbar (`Ctrl+Shift+M`).
2. Set the width to **320 px**, then **768 px**, then **1280 px**.
3. At each width look for: a sideways scroll, text that is too big or too small, a photo that is too big, cards that are too narrow.
4. Fix one problem. Test again.

**Check it:** there is no sideways scroll at 320 px. This is the most common bug, and the quickest test.

---

## Slide 12 · Checklist and common mistakes

Before you submit, check:

- [ ] The viewport `<meta>` line is in the `<head>`.
- [ ] No sideways scroll at 320, 768 and 1280 px.
- [ ] No fixed `px` width on the page or its wrapper. No `gap` bigger than `3rem`.
- [ ] Every `img` has `max-width: 100%` and `height: auto`.
- [ ] Headings use `rem` or `clamp()`.
- [ ] Every media query uses `em`, has a comment, and does not name a device.
- [ ] The phone rules come first, then the `min-width` queries (or, with `max-width`, the smallest width comes last).

| Mistake | Better |
|---|---|
| `width: 1000px` on a box | `max-width: 60rem` |
| `gap: 1000px` | `gap: 1rem` |
| `height: 200px` on a card with text | `min-height`, or no height |
| `@media (width: 375px)` | a breakpoint where your content breaks |
| `maximum-scale=1` in the viewport line | remove it |
| `width: 100vw` for a full-width box | `width: 100%` (on some systems `100vw` counts the scrollbar and adds a sideways scroll) |

---

## Slide 13 · Try it

Build a page with three cards:

1. Use the viewport `<meta>` line.
2. Cards: one column on a phone, two from `40em`, three from `64em`.
3. Put the page in a `.page` with `max-width: 60rem`, and use `rem` for the space between cards.
4. Give the heading `clamp(2rem, 1rem + 5vw, 4rem)`.
5. Test at 320, 768 and 1280 px. Write one comment about each breakpoint: why is it there?
