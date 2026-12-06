# L39 · Classwork

Two classworks, 15 minutes each, on **your own shop**. The first one you do by hand: you look at your shop the way an attacker does, and you write down what you see. The second one is done with an AI: you ask it for safe code, then you attack what it wrote.

**Read this first. The rule of the day:** you attack **only your own code**: your shop, Le Bistro on your laptop, or code an AI wrote for you. Not a classmate's site, not DummyJSON, not the school's Le Bistro API, not "just to see". Testing someone else's system without written permission is a crime in most countries.

**And:** a check you did not write down did not happen. Everything goes into `SECURITY.md`, including "I checked this and found nothing".

---

## Classwork 1 · Audit your own shop (by hand, slide 26)

Starting code, if your own shop is not ready: the "Starting code" button on the slide (`le-bistro-after-L38.zip`: unzip, `npm install`, `npm run dev`).

### Step 0 · Get ready (2 minutes)

Create `SECURITY.md` in the root of your project:

```md
# Security of <your shop>

Checked on <date>. This file says what was checked, not that the shop is secure.

## What was checked

| # | Check | Command or method | Result |
|---|---|---|---|

## Found and fixed

| | Finding | OWASP 2025 | Fix | Commit |
|---|---|---|---|---|

## Known and accepted
```

### Base (everyone): look around, like move 1

1. **Keys in the code and in the history.**

```bash
git grep -n -i "key\|secret\|token\|password"
git log -p -S "VITE_" --oneline | head -40
```

   Write what you found. Test data and form labels are fine; a real key is a finding (and the rotate slide applies, even for a key you think is harmless).

2. **Is `.env` ignored?**

```bash
git check-ignore -v .env
```

   It prints the rule that ignores the file, **or nothing**. Nothing = not ignored: the Vite template ignores only `*.local`. Finding.

3. **What every guest downloads.**

```bash
npm run build
```

   Then search the `dist` folder: VS Code → Search (Ctrl+Shift+F) → "files to include": `dist` → try `key`, `secret`, `token`, `password`, `api`. Every `VITE_` value you use is there, as plain text. Is any of them a secret?

4. **Where does your token live?** Run the shop, sign in (your L32 login with DummyJSON), DevTools → **Application** → Local Storage and Session Storage. A token in `localStorage` stays on that computer for weeks. Finding.

5. Write each check as one row of the first table, with the command and the result.

### Plus: fix two things

- **Raw HTML.**

```bash
git grep -n "dangerouslySetInnerHTML\|innerHTML\|javascript:"
```

  Then add the rules to your linter. With oxlint, in `.oxlintrc.json`:

```json
{
  "plugins": ["react"],
  "rules": {
    "react/no-danger": "error",
    "react/jsx-no-script-url": "error",
    "react/jsx-no-target-blank": "error",
    "no-eval": "error"
  }
}
```

  (Keep your existing rules: add these four to them.) With ESLint and `eslint-plugin-react`, the rule names are the same.

- **The session in `sessionStorage`.** If your auth store uses Zustand's `persist`:

```ts
import { createJSONStorage, persist } from "zustand/middleware";

// in persist's options:
storage: createJSONStorage(() => sessionStorage),

// after the store: remove the copy that older versions left behind
localStorage.removeItem("<your store's name>");
```

  If you store the token by hand (`localStorage.setItem("token", …)`), replace `localStorage` with `sessionStorage` everywhere, and add the same clean-up line. **A test**, like the one in `code/after-L39/src/security.test.tsx`:

```ts
it("keeps the session in sessionStorage, never in localStorage", () => {
  useAuthStore.getState().login(session);
  expect(sessionStorage.getItem("shop.session")).not.toBeNull();
  expect(localStorage.getItem("shop.session")).toBeNull();
});
```

- Two rows in the "Found and fixed" table, one commit each.

### Pro: a robot that searches `dist/`

1. Copy `scripts/scan-dist.mjs` from `code/after-L39`. In `package.json`: `"scan": "node scripts/scan-dist.mjs"`.
2. In `.github/workflows/ci.yml`, after the build:

```yaml
      # dist/ is what every guest downloads: no key, token or .env value
      - run: npm run scan
```

3. **Prove that it works.** Put a made-up value in `.env` (`ADMIN_PASSWORD=made-up-password-7731`), use `import.meta.env.ADMIN_PASSWORD` somewhere, build, scan. It should stay quiet (Vite writes `undefined`). Now rename it to `VITE_ADMIN_PASSWORD`, build, scan: the scan lists it. Write both results in `SECURITY.md`, then remove the test value.

### Done when

- [ ] `SECURITY.md` lists **what you checked**, with the commands, even the checks that found nothing
- [ ] Each finding has a line: **fixed** (with the commit), or why not yet
- [ ] `.env` is ignored by git (`git check-ignore -v .env` prints a rule)
- [ ] `npm test` and `npm run build` pass

### Common problems (for the lecturer)

| Problem | Fix |
|---|---|
| `grep` is not found (Windows PowerShell) | `git grep` works everywhere git does; search `dist` with VS Code |
| `git check-ignore` prints nothing, and the student says "fine" | nothing = **not** ignored. Add `.env` and `.env.*` and `!.env.example` to `.gitignore` |
| `.env` is already in an old commit | the rotate slide: `git rm --cached .env`, ignore it, and rotate any real key in it. For DummyJSON there is no real key: write it down as a practice finding |
| "There is no token" | the student never signed in: sign in first, then look at Application |
| The token is in `localStorage` under DummyJSON's name (`accessToken`, `token`) | that is the finding; the fix is the Plus task |
| After the change to `sessionStorage`, the student is signed out in a new tab | expected; write it in "Known and accepted" |
| oxlint says the rule does not exist | the `react` plugin is not on: `"plugins": ["react"]` (and oxlint 1.x) |
| `npm run scan` finds a `VITE_` value and fails | it does not fail on `VITE_` values: it lists them as a reminder. It fails on key shapes and on non-`VITE_` values. Read the message |
| "I found nothing, so I wrote nothing" | write each check and "nothing found": that is the most useful line of the file |

---

## Classwork 2 · Ask, then attack (with AI, slide 43)

The second classwork is done **with an AI**. You ask it for code that is safe on purpose, then **you attack what it wrote**. Any AI tool works: Claude, ChatGPT, Copilot Chat.

### The task

- **Base:** a review form for a product page of your shop (name, rating 1 to 5, text up to 500 characters, an optional website) and a list that shows the reviews. Every field is treated as hostile. Then the **five attacks** below, and their results in `AI.md`.
- **Plus:** tests with Testing Library for each attack (the text shows as text; a `javascript:` website is not a link; too long or empty input is refused).
- **Pro:** show the reviews DummyJSON already has (`https://dummyjson.com/products/1` has a `reviews` array) next to your own, through the same safe component; and add `safeUrl` (slide 20) as a tested function.

### Your prompt, in five parts (CRAFT)

| | Part | What to write |
|---|---|---|
| **C** | **Context** | Your shop and its stack, with versions (Vite 8, React 19, TypeScript, react-hook-form, zod 4, DummyJSON). **Paste** your product page component and your form helper, if you have one |
| **R** | **Role** | "A senior front-end developer who writes for beginners and thinks like an attacker." |
| **A** | **Action** | "A review form and a list that shows the reviews under a product. Treat every field as hostile." Say what "safe" means for each field |
| **F** | **Format** | "Every file in full, then a table: every attack you defended against, and where in the code." |
| **T** | **Target** | "No `dangerouslySetInnerHTML`. No new package unless it is needed. Tests with Testing Library for each attack." |

### A sample prompt (Tech store)

```text
CONTEXT
Shop "Volt". Vite 8 + React 19 + TypeScript, react-hook-form 7,
zod 4, DummyJSON products. I pasted ProductPage.tsx.
ROLE
A senior front-end developer who writes for beginners and
thinks like an attacker.
ACTION
Build a review form (name, rating 1-5, text up to 500
characters, optional website) and a list that shows the
reviews under a product. Treat every field as hostile: the
text must show as text, the website may only be an http or
https link that opens safely in a new tab, long or empty
input is refused with a clear message.
FORMAT
Every file in full with its path, then a table: attack ·
how the code stops it · where.
TARGET
No dangerouslySetInnerHTML, no new packages. Tests with
Testing Library for each attack.
```

### The five attacks

Paste each one into **your** running shop, and write what happened in `AI.md`:

1. Text: `<img src=x onerror=alert(1)>Great!` → must show as letters, and no alert.
2. Website: `javascript:alert(1)` → must not become a clickable link (or must be refused).
3. Website: `data:text/html,<h1>hi</h1>` → React does **not** block this one: did the AI?
4. A website link that opens in a new tab: does it have `rel="noreferrer"` (or `noopener noreferrer`)?
5. A 5,000-character text, an empty name, a rating of 9 → each refused with a message. Then `npm run lint` with `react/no-danger` on.

### The rules

1. **Read every line** before you run it. If you cannot explain a line, ask the AI, or delete it.
2. **Attack before you trust.** "This form is safe" from the AI is a claim; the five attacks are the check.
3. **A failed attack goes back into the chat**, with the input and what you saw.
4. **Only your own shop**, running on your laptop. Not DummyJSON's servers, not a classmate's site.
5. **AI.md:** your prompt, the table of the five attacks (held / broke), and the follow-up prompt that fixed what broke.

### Done when

- [ ] The form and the list work in your shop
- [ ] All five attacks tried, results in `AI.md`
- [ ] What broke was fixed by a follow-up prompt (or by you), and tried again
- [ ] `npm test`, `npm run lint` and `npm run build` pass

### What the AI tends to get wrong here

| The AI writes | Follow-up prompt |
|---|---|
| **`dangerouslySetInnerHTML`** "to keep the line breaks" | "No raw HTML. Use the CSS `white-space: pre-line` on the paragraph to keep line breaks." |
| A website check with **`url.startsWith("http")`** (it passes `httpevil:` and `http://` with spaces) | "Parse it with `new URL(value)` in a try/catch and allow only `url.protocol === 'https:' \|\| url.protocol === 'http:'`." |
| A check that **blocks** `javascript:` only | "Do not block a list of bad schemes: allow only http and https. `data:` must be refused too." |
| **`target="_blank"` without `rel`** | "Add `rel=\"noreferrer\"` to every link that opens a new tab." |
| A Zod schema with **no `.max()`**, or a rating as `z.number()` with no range | "Text `.max(500)`, name `.min(1).max(60)`, rating `.int().min(1).max(5)`; the same messages in the form." |
| **A new package** (DOMPurify, validator.js) for plain text | "The text is shown as text, React escapes it: no sanitizer is needed. Remove the package." |
| Tests that check the form **works**, but no attack | "Add one test per attack: the `<img onerror>` text shows as text and creates no `img`; a `javascript:` website renders no link." |
| Escaping the text **by hand** (`text.replace(/</g, "&lt;")`) and then rendering it in `{}` | "React already escapes `{}`: the guest now sees `&lt;`. Remove the manual escaping." |
| Saving reviews to **`localStorage`** "to persist them" | "That is fine for a demo, but write it in AI.md: anyone on that computer can read and edit them, so never trust them later as if they came from a server." |
| **"This form is now fully secure."** | "Do not say secure. Tell me what this code checks, and what it cannot check without a server." |

### What a good answer looks like

```tsx
// lib/safeUrl.ts
export function safeUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

// schemas/review.ts
export const reviewSchema = z.object({
  name: z.string().trim().min(1, "Your name, please").max(60, "60 characters at most"),
  rating: z.coerce.number().int().min(1).max(5, "From 1 to 5"),
  text: z.string().trim().min(1, "A few words, please").max(500, "500 characters at most"),
  website: z.string().trim().optional().refine((v) => !v || safeUrl(v) !== null, "An http or https address"),
});

// components/ReviewItem.tsx
export function ReviewItem({ review }: { review: Review }) {
  const href = review.website ? safeUrl(review.website) : null;
  return (
    <li>
      <p className="font-medium">
        {href ? <a href={href} target="_blank" rel="noreferrer">{review.name}</a> : review.name}
      </p>
      <p className="whitespace-pre-line">{review.text}</p>
    </li>
  );
}
```

```tsx
// ReviewItem.test.tsx
it("shows HTML from a guest as text", () => {
  const { container } = render(<ReviewItem review={{ ...review, text: '<img src=x onerror="alert(1)">Great!' }} />);
  expect(screen.getByText('<img src=x onerror="alert(1)">Great!')).toBeInTheDocument();
  expect(container.querySelector("img")).toBeNull();
});

it("does not link a javascript: website", () => {
  render(<ReviewItem review={{ ...review, website: "javascript:alert(1)" }} />);
  expect(screen.queryByRole("link")).toBeNull();
});
```

### Common problems

| Problem | Fix |
|---|---|
| An alert pops up on attack 1 | raw HTML somewhere: search for `dangerouslySetInnerHTML` and `innerHTML`, and turn `react/no-danger` on |
| The guest sees `&lt;img…` | the text was escaped twice (by hand and by React): remove the manual escaping |
| A `javascript:` website shows as a link but does nothing | React 19 blocked it, not your code: `data:` would still pass. Add `safeUrl` |
| `new URL("example.com")` throws | an address without `https://` is not a full URL: refuse it with a message, or add `https://` yourself before the check |
| `rating` is a string in the form | `z.coerce.number()`, or `valueAsNumber` on the input |
| The tests cannot find the text with `getByText` | the text has line breaks or extra spaces: use a function matcher, or `{ exact: false }` |
