# HTML & CSS, Lecture 07: Everything Is a Box

Interactive lecture deck on the box model, CSS units and Chrome DevTools. Open `index.html` (or the GitHub Pages link) and use the arrow keys.

The in-class tasks are in [classwork.md](classwork.md).

## What is inside the deck

| Part | Slides | Hands-on |
|---|---|---|
| Problem | "300px, but 400px wide" | A real box measured against a 300px ruler, `content-box` / `border-box` toggle |
| Box model | Every element is a box, four layers | Show every box on a page, a slider playground with a measured diagram, two columns of 50%, margin collapse, a quiz |
| Units | px, %, em, rem, vw, vh | A resizable window with four bars, em versus rem in nested lists, a unit picker, a visitor who raises the browser font size |
| DevTools | Five panels | A tour with shortcuts and try-it tasks, a sideways-scroll debug lab (`100vw`) |

Every number on the slides is measured from a live page inside the slide (`getBoundingClientRect`, `getComputedStyle`), never typed by hand.

## Look

Dark blueprint paper with a dot grid, lime ink, Unbounded display type, and dimension-line and box-diagram motifs. The layer colours match the ones Chrome DevTools uses for margin, border, padding and content. Same engine and slide flow as H/04 to H/06 (`_shared/`).

## Checked

All demo values were run in Chromium (Playwright) on 2026-10-23.
