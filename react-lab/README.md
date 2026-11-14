# React Flow Lab

A static web app that teaches **how a React app works** with a drag-and-drop block canvas: the React sibling of JS Flow Lab. A student builds a flow (state → event → setState → render, or page → hook → lib → server), presses **Check Answer** and **Run Flow**, and reads what React does at every step: renders, requests, and the sentence a real mistake produces.

No build step, no dependencies. Open `index.html`.

## Files

- `index.html` — the shell.
- `styles.css` — the JS Flow Lab stylesheet, with a short block of additions at the end.
- `react-data.js` — **everything React**: the blocks, what each does when a flow runs, the code it writes, the tasks and the reference schemas. This is the file to edit.
- `app.js` — the canvas engine (the same one JS Flow Lab uses, patched to read `react-data.js`).

## Tasks: 26, grouped by lecture

| Group | Address | Tasks |
|---|---|---|
| Components, JSX, props | `#components` | 4 |
| State and events | `#state` | 4 |
| Effects and data from the API | `#effects` | 4 |
| Routing and login | `#routing` | 4 |
| Architecture and custom hooks | `#architecture` | 5 |
| Context and reducer | `#context` | 3 |
| Zustand store | `#store` | 2 |

**A link to one task:** `index.html#effects-2`. `index.html#effects` opens the first task of the group. The button **Copy task link** next to the hint copies the address of the open task. Solved tasks are remembered in that browser.

Three kinds of task:

- **Chain** — put the blocks in the order things happen.
- **Schema** — a flow with branches (two components fed by one state, three readers of one context). Marked "Schema" in the menu.
- **Fix it** — the flow is already on the canvas and has a bug. Run it, read the red line, repair it. **Reset** brings the broken flow back.

## What a run shows

- **Trace** — one line per block, then the block's own remark for this run ("Render #2: React calls DishList() again"). An error stops the flow at the block that caused it, in red.
- **Data** — the value after every block.
- **Code** — the flow as a component file. A flow is drawn in the order things happen; the Code tab arranges the same blocks in the order a file is written (hooks, the effect, the handler, the return).
- **The result window** — the page, plus `renders · requests · readers of the shared state` for this run. Compare the numbers of two flows.

Mistakes the lab answers with an explanation: `fetch` in the component body; an effect without a dependency array; `.push()` and then `setState`; a Promise or a Response stored in state; mapping over `null`; a route param compared with a number; `useContext` with no provider; a selector with no store; a search without a debounce (a warning with the request count).

## The API block

Press **API** in the toolbar to use a real URL instead of the built-in menu (for example `https://dummyjson.com/products`, array path `products`). The form is the one from JS Flow Lab.

## Reference Schemas (14)

Ready-made flows for the projector: one render, a click, the mutation bug, fetch in the body, data from the API, a request that can be cancelled, a page for one dish, the layers of one request, one menu and three requests, a debounced search, lifted state, one cart and three readers, a store with selectors, and the whole app on one canvas.

## Adding a task

Append to `levels` in `react-data.js`:

```js
{
    id: 'state-5', lec: 'state',
    title: ['English title', 'ქართული სათაური'],
    mission: ['What the student has to build.', '…'],
    hint: ['Block → Block → Block.', '…'],
    expected: ['useStateBlk', 'onClick', 'setStateBlk', 'component', 'jsxList', 'reactRender', 'browser'],
    banner: ['The sentence shown above the result.', '…']
}
```

- `expected` is a chain of block types. For a schema with branches use `expectedGraph: { nodes: [...], edges: [[from, to], ...] }`.
- `preset: [...]` puts a (broken) chain on the canvas when the task opens; add `fix: true` for the tag.
- `ctx: { urlPath: '/kitchen' }` hands values to the run.

The block types are the keys of `defs` in the same file.

## Language

English and Georgian. Titles, missions, hints, block names and the trace are in both; the long explanations of the React blocks and the red error sentences are in English only.

## How it was checked

`node --check` on both scripts, and a headless-Chrome run that builds the expected flow of all 26 tasks, presses Check Answer and Run Flow, runs each "fix it" task broken first (it must fail the check and stop with an error), runs the 14 schemas, reloads to confirm the saved progress and a group address, and switches to Georgian.

## Notes

Static front end. `file://` works for everything except real API calls to servers that need CORS; a plain static server avoids that.
