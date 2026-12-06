# L39 · Homework: your shop, version 1.3

**Due:** before the next lecture. **Submit:** the GitHub link, the Vercel link and the path of your `SECURITY.md` (and, for Pro, the link to the pull request that turned red).

Version 1.3 changes **nothing you can see**. It makes your shop harder to rob, and above all it writes down **what you checked**. The file `SECURITY.md` is the grade: "my shop is secure" gets zero; "I checked these six things and fixed three" gets full marks.

**The rule:** you test **only your own code**. Not DummyJSON, not a classmate's site, not the school's API.

## Base (required)

1. **`SECURITY.md`** in the root of the repository, with four parts (the template is in [`classwork.md`](classwork.md), and a full example in [`../code/after-L39/SECURITY.md`](../code/after-L39/SECURITY.md)):
   - **What was checked:** at least five checks, each with the command or the method and the result, even "nothing found". For example: keys in the code and the history, `.env` ignored, keys in `dist/`, where the token lives, raw HTML, `npm audit`, third-party scripts.
   - **Found and fixed:** every finding with its OWASP Top 10 2025 category (A01 to A10), the risk in one sentence, and the fix.
   - **Known and accepted:** what you leave, and why (for example: the token is still readable by a script while the tab is open; DummyJSON's test accounts are public).
   - **How to check again:** the commands.
2. **At least three findings fixed, one commit each**, and the commit linked in the table. For example: `.env` ignored with a `.env.example`; the token in `sessionStorage` with the old copy removed; `react/no-danger` and `react/jsx-no-script-url` in your linter; a CLI moved to `devDependencies`; a patched package from `npm audit`.
3. `npm test` and `npm run build` pass.

## Plus

- **Headers:** a `headers` block in `vercel.json` with a Content-Security-Policy (`script-src 'self'`, no inline scripts, no `eval`) and `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`. **Deployed**, with an **empty console** on every page of your shop (DevTools open on each page: no line that starts with "Refused to…"). Your shop calls `https://dummyjson.com` directly, so `connect-src` needs it, and `img-src` needs `https://cdn.dummyjson.com`: write down which lines of the console made you add what.
- **A test that a user's text stays text:** a review, a name or a search word with `<img src=x onerror=alert(1)>` in it shows as letters and creates no `img` (like `src/security.test.tsx` of `code/after-L39`).

## Pro

- **The robot:** `npm run audit` (`npm audit --omit=dev --audit-level=high`) right after `npm ci` in `ci.yml`, and `npm run scan` (copy `scripts/scan-dist.mjs`) after the build.
- **Prove the scan works:** open a pull request that adds a made-up, non-`VITE_` value to the code through `.env` (or a fake key shape in a component), and let CI turn red. Link the red run in `SECURITY.md`, then close the pull request without merging.

## Before you submit

- [ ] `SECURITY.md` is in the repository root, and says what you **checked**, not that the shop is secure
- [ ] Three fixes, three commits, each linked in the table
- [ ] `.env` is ignored (`git check-ignore -v .env` prints a rule)
- [ ] `npm test` and `npm run build` pass, the Vercel link works, the console is clean

## Grading (10 points)

| Points | Criterion |
|---|---|
| 3 | "What was checked": at least five checks, each with its command and result |
| 3 | Three findings fixed, each with a commit, a category and a one-line risk |
| 2 | "Known and accepted" and "How to check again" are honest and usable |
| 1 | Tests and build pass |
| 1 | Deployed and working |
| +1 | Plus: a CSP and three headers, deployed with a clean console, and a test that user text stays text |
| +1 | Pro: audit and scan in CI, and a red pull request that proves the scan |

**Heads-up:** the next lecture starts a **new project**: the back office of Le Bistro, an admin dashboard with a sidebar, a login with roles and a big table that sorts, filters and pages. We work like a team, in sprints. Everything from today goes with it: the dashboard's guards are signs too, and its `SECURITY.md` starts on day one. Keep this file: the dashboard review (syllabus L44) checks it again.
