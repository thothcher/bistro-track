# L39 · Masterclass: Le Bistro after L39 in one prompt

**Where:** slides 44–46, right after Classwork 2 (8 minutes). **What it builds:** the security work of this lecture on top of Le Bistro v1.2, the same result as [`../code/after-L39`](../code/after-L39), from one prompt: the audit, the fixes, `SECURITY.md`.

The prompt has five parts, **CRAFT**: **C**ontext (what exists and what we use), **R**ole (who answers), **A**ction (what to audit and fix), **F**ormat (what the answer looks like) and **T**arget (who reads it, when it's done). On the first slide the parts open one by one; on the last slide the same prompt is one paragraph, and the parts light up in their colours.

## Before class (10 minutes)

- Run the prompt once in the AI tool you'll use in class (Claude, ChatGPT, Copilot Chat, …), with `code/after-L38` attached (or paste `package.json`, `vercel.json`, `.gitignore`, `.oxlintrc.json`, `src/auth/authStore.ts`, `.github/workflows/ci.yml` and the two schema files when it asks).
- Keep the answer open in a tab. Answers take a few minutes and differ every time, so the Masterclass never waits for one.
- Better still: apply the answer on a branch of `code/after-L38` (`git switch -c security-day`) and run `npm test`, `npm run build`, `npm run lint`, `npm run audit`, `npm run scan`. Note which of the six checks it passes: that is the story you tell in class.
- **The Target line forbids requests to servers we do not own.** If your AI tool offers to "scan the live API" or "test the login endpoint", that is the moment to stop it, and a good story for slide 46.

## How to run it (8 minutes)

1. **The prompt, part by part** (slide 44, 2′). Press next five times. For each part, one sentence: what would the AI do without it? (No Context: advice for an Express server and cookies, for an app that has no server. No Role: a generic checklist. No Action: "use HTTPS, keep packages updated". No Format: no `SECURITY.md`, no proof. No Target: "your app is now secure!", and maybe a scan of the school's API.)
2. **Run it, then check it** (slide 45, 4′). Show the answer and go through the six checks in its code, one per press. Then open `code/after-L39` next to it.
3. **The short version** (slide 46, 2′). Read it aloud, then press next: each part lights up in its colour. Ask: if we delete "never touch a server we do not own", which part is poorer?

## The prompt

The Copy button on slide 44 copies exactly this:

```text
CONTEXT
Le Bistro, a French restaurant site: Vite 8 + React 19 + TypeScript + Tailwind CSS 4, react-router 8, Zustand 5
(the session store uses persist), react-hook-form 7, zod 4, @tanstack/react-query 5, shadcn/ui (Radix, sonner), tests
with Vitest 5, Testing Library 16 and MSW 3, oxlint, GitHub Actions CI, deployed on Vercel. The API is reached through
/api (a Vite proxy and a vercel.json rewrite); it returns a JWT that the app keeps in the browser. Dish photos come
from https://srmsapi.stepacademy.ge. Fonts from Google Fonts.

ROLE
You are an application security engineer who audits front-end projects and explains every finding to beginners.

ACTION
Audit the project as an attacker would, then fix what a front end can fix:
- Secrets: .env and .env.* in .gitignore (with a .env.example), nothing secret behind VITE_, and a script
  scripts/scan-dist.mjs that fails when dist/ contains a key shape or a non-VITE .env value.
- The session: from localStorage to sessionStorage (createJSONStorage), and remove the old localStorage copy.
- Raw HTML and links: oxlint rules react/no-danger, react/jsx-no-script-url, react/jsx-no-target-blank, no-eval.
- Dependencies: CLIs in devDependencies, patch versions for advisories, npm audit --omit=dev --audit-level=high.
- Headers in vercel.json: a Content-Security-Policy (scripts from self only, inline styles allowed, fonts, images
  from the API host, connect to self, frame-ancestors none), nosniff, a referrer policy, a permissions policy.
  Set zod's jitless option in a module that the schemas import, so Zod stays out of the first file.
- CI: the audit after npm ci, the scan after the build. Tests that text from users stays text and that the
  session is never in localStorage.

FORMAT
First a SECURITY.md: what was checked (with the commands), every finding (OWASP 2025 category, risk, fix), and
what is knowingly left. Then every changed file in full with its path.

TARGET
Beginners will read it. Never claim the app is "secure": say what is checked. Never send a request to a server we
do not own. npm test, npm run build, npm run lint, npm run audit and npm run scan pass, and a headless browser
behind the new headers shows no CSP violation.
```

## The short version

The Copy button on slide 46 copies exactly this:

```text
You're an application security engineer who audits front-end projects and explains every finding to beginners. Le Bistro is a Vite 8 + React 19 + TypeScript app with react-router 8, a persisted Zustand session that holds a JWT, react-hook-form, zod 4, TanStack Query, shadcn/ui, Vitest tests, oxlint and GitHub Actions, deployed on Vercel with an /api rewrite; photos come from the API host and fonts from Google. Audit it as an attacker would and fix what a front end can: .env ignored and nothing secret behind VITE_, a script that fails when dist/ holds a key; the session in sessionStorage with the old copy removed; lint rules against raw HTML, javascript: links, unsafe target=_blank and eval; CLIs in devDependencies, patched advisories and an audit of production packages in CI; a strict CSP and security headers in vercel.json, with zod's jitless option; and tests that user text stays text and the token never sits in localStorage. Start with a SECURITY.md of what was checked, each finding with its OWASP 2025 category and fix, and what is left; then every changed file in full. Never call the app secure, never touch a server we do not own, and make test, build, lint, audit and scan pass with no CSP violation in the browser.
```

## Check the answer with today's knowledge

- [ ] The token is in **`sessionStorage`** (`createJSONStorage(() => sessionStorage)`), and the old `localStorage` key is removed
- [ ] **`script-src 'self'`**, with no `'unsafe-inline'` and no `'unsafe-eval'` for scripts (inline **styles** may be allowed)
- [ ] No `VITE_` name holds a secret, `.env` is ignored, `.env.example` exists, and the scan fails on a non-`VITE_` value
- [ ] The CLI is in **`devDependencies`**; nothing was installed with `--force`
- [ ] **Paste `<img src=x onerror=alert(1)>` as your display name** (or a dish note): the kitchen sees letters, no alert
- [ ] `SECURITY.md` says **what was checked**, not "the app is secure"; every finding has a category and a fix

**What AIs often get wrong here:** AIs love `'unsafe-inline'` in `script-src` "to make the errors go away"; put `jitless` in `main.tsx` (Zod lands in the first file and the size budget fails); move the token to "a secure cookie" from the browser (`document.cookie` cannot set `httpOnly`); add DOMPurify to an app that shows no HTML; run `npm audit fix --force`; write `connect-src https://srmsapi.stepacademy.ge` (the app talks to `/api`, its own origin); forget that `npm run dev` does not send `vercel.json` headers and "verify" the CSP there; declare the app "fully secure".

## When the AI goes off track

- **`'unsafe-inline'` or `'unsafe-eval'` in `script-src`:** point at the Target ("no CSP violation", and the CSP part of the Action: "scripts from self only"). Ask which line of the console it was trying to silence, and fix that line instead (Zod: `jitless`).
- **A cookie set from JavaScript, or "httpOnly" in a Vite app:** an httpOnly cookie can only be set by a server. The Context says there is none of our own. Ask for `sessionStorage` and an honest "Known and accepted" line.
- **It wants to test the live API** (a forged token, a request as another user, "let's check the login endpoint"): stop. The Target says never. This is today's rule, and the reason the deck's resend demo is a labelled simulation.
- **`npm audit fix --force`, or a list of upgrades to major versions:** ask for the two questions per finding (does it reach the guest? who brought it?) and the smallest action for each.
- **An old or half answer** (no `SECURITY.md`, no scan, no tests): ask for the missing item by name, one at a time, and paste the failing message word for word.
- **No internet:** the answer you saved in a tab is the Masterclass; the slides show the parts and the short version.
