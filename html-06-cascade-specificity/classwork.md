# H/06 · Classwork

Two classworks, ~12 and ~14 minutes. The first one repairs a broken stylesheet. The second one inspects a real website and is finished with an AI.

---

## Classwork 1 · Fix the stubborn page (slide 14, before break)

Copy the two files below into a new folder, open `index.html`, and make the four colours come out as the comments say. **No `!important`.** Change selectors or order only.

### index.html

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Le Bistro</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="top">
    <nav id="main-nav">
      <a href="#">Menu</a>
      <a class="cta" href="#">Reserve</a>
    </nav>
  </header>
  <main>
    <section id="menu" class="menu">
      <h2 class="title">Today's specials</h2>
      <ul class="dishes">
        <li class="dish">Coq au vin <span class="price">€18</span></li>
        <li class="dish featured">Ratatouille <span class="price">€14</span></li>
      </ul>
    </section>
  </main>
</body>
</html>
```

### style.css (broken)

```css
#main-nav a { color: gray; }
.cta { color: crimson; }
.menu h2 { color: #333333; }
.title { color: seagreen; }
.featured { color: darkorange; }
.dish { color: black; }
.menu .dishes .dish .price { color: gray; }
.price { color: seagreen; }
```

### The four bugs

| Bug | Wanted | Actual now |
|---|---|---|
| 1 | The Reserve link is `crimson` | `gray` |
| 2 | The heading "Today's specials" is `seagreen` | `#333333` |
| 3 | The "Ratatouille" line is `darkorange` | `black` |
| 4 | Both prices are `seagreen` | `gray` |

### Base (everyone)

1. Above every rule, write its specificity score in a comment, for example `/* 1-0-1 */`.
2. Fix bugs 1 and 2 by **changing a selector** (lower the winner, do not raise the loser).
3. Reload after each change. Explain in one sentence why it works.

### Plus

- Fix bug 3 by **changing the order** of two rules.
- Fix bug 4 by shortening the long selector.
- Add one sentence per bug: *which of the three cascade questions decided it?* (importance, specificity, order)

### Pro

- Open DevTools → Elements → Styles. Take a screenshot that shows the struck-through line for bug 1 **before** you fix it.
- Rewrite the file so that the highest score is `0-1-1` and no rule has an id.
- Count the ids in the file. The goal is zero.

### Done when

- [ ] Four colours are as wanted
- [ ] No `!important` in the file
- [ ] A score comment above every rule
- [ ] You can say which question of the cascade decided each bug

### One possible answer (for the lecturer)

```css
nav a { color: gray; }              /* 0-0-2, the id was the problem */
.cta { color: crimson; }            /* 0-1-0 now wins */
h2 { color: #333333; }              /* 0-0-1 loses to .title */
.title { color: seagreen; }         /* 0-1-0 */
.dish { color: black; }             /* 0-1-0 */
.featured { color: darkorange; }    /* same score, later wins */
span { color: gray; }               /* 0-0-1 */
.price { color: seagreen; }         /* 0-1-0 beats span */
```

Checked in a real browser on 2026-10-23: the four colours are as in the table above. Any answer that keeps the same colours without `!important` is fine.

### Common problems (for the lecturer)

| Problem | Fix |
|---|---|
| `!important` as the first reaction | "Cover it. Write both scores first, then decide." |
| Raising the loser: `#main-nav .cta` | Works, but the id stays. Show the lowered version and compare the two files |
| Moving rules for bug 1 or 2 | Nothing changes: order only decides a tie. Ask for the two scores |
| Typos in class names (`.cta` vs `.cts`) | DevTools shows the rule missing from the Styles pane |
| Reloading the wrong file | Check the `href` of the link and hard refresh (Ctrl+Shift+R) |

---

## Classwork 2 · Inspect a real site, then clean your own with an AI (slide 19, after break)

### The task

- **Base:** Open any restaurant or shop website. Select its main heading with Inspect. Write down: one struck-through declaration and why it lost, and one value shown under "Inherited from".
- **Plus:** In your H/05 project, set `font-family` and `color` once on `body`, delete the duplicates, replace every id selector in the CSS with a class.
- **Pro:** Give an AI the broken `style.css` above with the prompt "fix my CSS" and no hints. Count the `!important` it adds, then rewrite its answer so the count is zero.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| C | **Context** | The broken HTML and CSS from Classwork 1, pasted in full, plus the four bugs table. |
| R | **Role** | "A CSS teacher who explains cascade problems by writing the specificity score of each rule." |
| A | **Action** | "Fix the four bugs without `!important`. Explain each fix in one sentence." |
| F | **Format** | "One complete `style.css`. A comment above each rule with its specificity score." |
| T | **Target** | "I am in my second CSS week. Class selectors only. No ids, no `!important`, no flex or grid." |

### A sample prompt

```text
CONTEXT
A small menu page for "Le Bistro". Four colours are wrong.
(HTML and CSS pasted here, plus the table of the four bugs)

ROLE
A CSS teacher who explains cascade problems by writing the
specificity score of each rule.

ACTION
Fix all four bugs. No !important. For each bug say in one
sentence which rule won and why.

FORMAT
One complete style.css. A comment above each rule with its
score, for example /* 0-1-0 */.

TARGET
I am in my second CSS week. Class and type selectors only.
```

### The rules

1. **Read every score** the AI writes and check at least three of them with the duel slide or your own counting.
2. **Run it.** The four colours must come out right in your browser, not only in the AI's explanation.
3. **One step at a time.** Ask for Base first. Then ask: "Now remove every id selector."
4. **Log it in `AI.md`:** your prompt, what the AI produced, one number it got wrong or one thing you changed.

### Done when

- [ ] The four colours are right in the browser
- [ ] No `!important` anywhere
- [ ] You checked three of the AI's scores yourself
- [ ] `AI.md` has your prompt and one correction

### What the AI tends to get wrong here (for the lecturer)

| The AI writes | The follow-up prompt |
|---|---|
| `!important` on the winning declaration | "Remove all `!important`. Lower the selector that wins instead." |
| A new id selector (`#menu .title`) | "No ids. Use classes only." |
| A wrong score, such as counting `:hover` as a type | "Recount `a:hover`. A pseudo-class counts in the class column." |
| Rewrites the whole HTML | "Do not change the HTML. Only edit `style.css`." |
| Long chains `.menu .dishes .dish .price` | "Use at most two parts in a selector." |

### What a good answer looks like

The one-possible-answer file from Classwork 1. Look for: no ids, no `!important`, every score comment correct, and one sentence per bug that names the right cascade question.

| Level | A good answer |
|---|---|
| Base | Four colours right, scores written, explanation matches |
| Plus | Also `body` holds `font-family` and `color`, no duplicates, no ids |
| Pro | Struck-through DevTools screenshot, the AI's `!important` count, a rewrite with zero |

### Common problems

| Problem | Fix |
|---|---|
| The AI's CSS "works" only because of `!important` | Remove each one and look at what breaks. Then fix the selector |
| Students trust the AI's scores | Check three with the duel slide |
| A site's Styles pane looks overwhelming | Start from the top: the first rule is the winner, only look at struck lines |
