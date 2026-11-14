# Classwork · Security Day

Two 15-minute classworks. Both are done on the students' **own** project. **Repeat the rule before you start: attack only what you own.**

---

## Classwork 1 · Audit your own shop (slide 30)

The students are the security team of their own shop (the DummyJSON project, any version from v0.1 on). The order is **find, write down, fix**. The most useful output is a list of three findings in `SECURITY.md`.

### Base (everyone): four quick checks

**1. Secrets.** Search the code and the git history for keys, make sure `.env` is ignored, then build and search the output.

```bash
# the code
git grep -nEi "api[_-]?key|secret|token|password"

# the history (commits that added or removed a word)
git log -p -S"API_KEY" --oneline

# the build output: what every visitor downloads
npm run build
git grep --no-index -nEi "sk_|secret|api[_-]?key" dist/

# is .env ignored?
git check-ignore -v .env
```

`git grep` works in PowerShell, Git Bash and WSL; plain `grep` does not exist on Windows PowerShell. If a key is found in history: **rotate it first** (revoke it at the provider), then clean up. A shop on DummyJSON has no keys, so for many students the finding is "none, and here is why": a file such as `.env.example` with fake values, and `.env*` in `.gitignore`, are still worth adding.

**2. Raw HTML.**

```bash
git grep -n "dangerouslySetInnerHTML\|innerHTML\|insertAdjacentHTML"
```

Every hit is a question: whose text goes in? A product description from DummyJSON is data from outside, too. Remove the call, or sanitize with DOMPurify.

**3. Dependencies.**

```bash
npm audit
npm ci          # works from a clean clone only if package-lock.json is committed
```

Read the findings. "High" and "critical" need a fix (`npm audit fix`, or an update) or a written reason in `SECURITY.md` (for example: a dev-only tool).

**4. The token.** Where does the app keep the login token? (Most shops: `localStorage`.) Write down who can read it and what an XSS would let them do. For the course project the answer "we accept this, and Next.js moves it to an `HttpOnly` cookie in L55" is a good finding.

### Plus (most students): validate your forms

A Zod schema for the login form and one more form (checkout or contact), with the error shown under the field. With React Hook Form:

```ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters"),
});
```

If the shop has a server route (a Next.js route handler, a Vercel function), run the **same schema again there**: the browser check is for kindness, the server check is for safety.

### Pro (fast finishers): security headers

Add headers to `vercel.json`, deploy, and scan the live link with a free header checker. Start with the CSP in **report-only** mode so nothing breaks:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains" },
        { "key": "Content-Security-Policy-Report-Only", "value": "default-src 'self'; img-src 'self' data: https:; connect-src 'self' https://dummyjson.com; style-src 'self' 'unsafe-inline'" }
      ]
    }
  ]
}
```

Open the browser console on the live site: report-only CSP violations are logged there. Adjust the policy until it is quiet, then switch the key to `Content-Security-Policy`. (A Vite build loads its own bundled scripts from `'self'`; anything from a CDN needs to be listed.)

### Done when

- No key in git or in `dist/`.
- No unsafe HTML on any page.
- `npm audit`: no high or critical, or a written reason.
- `SECURITY.md` lists 3 findings, each with its fix.

### Watch for

- A `.env` committed in the very first commit: the key is in the history even after the file is deleted.
- A student who finds nothing: ask them to look at `dist/` and at the Network tab again, and to use the four questions from the homework check at the start of class (slide 7).
- "Fixed" findings that only moved the problem (a key renamed from `VITE_KEY` to `VITE_API_TOKEN` is still public).

---

## Classwork 2 with AI · Prompt a secure checkout (slide 47)

The AI writes the code, **the students attack it**. This is the habit worth teaching: AI code is written to work, not to survive Mallory.

### The task

- **Base:** an orders route (`POST /api/orders`): a session is required (401); the body is checked with Zod (`productId`, `quantity` 1 to 10); the price comes from the database, any `price` or `role` in the body is ignored; bad input gets a 400.
- **Plus:** a route to read one order (`GET /api/orders/[id]`): only the owner (403 for anyone else, 404 if missing) and a limit of 5 orders a minute per user (429).
- **Pro:** the payment key in a server-only module; safe error messages; security headers in `next.config.ts`.

Students without a Next.js project can run the route in the course's Next.js starter, or ask the AI for a small Express server with the same rules.

### The prompt (CRAFT)

| Part | What goes in it |
|---|---|
| **C**ontext | Your stack and your tables. Paste types or an existing route. **Never paste a real key.** |
| **R**ole | "A security-minded developer who writes for beginners." |
| **A**ction | The Base task with your exact rules. Plus, in a follow-up prompt. |
| **F**ormat | "Full files with paths. A comment on each check naming the OWASP item." |
| **T**arget | "I will test it with: quantity -5, a price in the body, no login." |

A sample prompt is on the slide (blurred until clicked). The full Masterclass prompt is in `masterclass.md`.

### Attack it (all against **localhost**, your own server)

With the route running on `http://localhost:3000` and a valid session cookie copied from the browser (`$COOKIE`), or a Bearer token if you use one:

```bash
# 1. a negative quantity: expect 400
curl -i -X POST http://localhost:3000/api/orders -H "Content-Type: application/json" -H "Cookie: $COOKIE" -d '{"productId":7,"quantity":-5}'

# 2. a price and a role in the body: the price must be ignored, the role dropped
curl -i -X POST http://localhost:3000/api/orders -H "Content-Type: application/json" -H "Cookie: $COOKIE" -d '{"productId":7,"quantity":2,"price":1,"role":"admin"}'

# 3. no login: expect 401
curl -i -X POST http://localhost:3000/api/orders -H "Content-Type: application/json" -d '{"productId":7,"quantity":2}'

# 4. somebody else's order: expect 403
curl -i http://localhost:3000/api/orders/1 -H "Cookie: $COOKIE"

# 5. broken JSON: expect 400 and no stack trace
curl -i -X POST http://localhost:3000/api/orders -H "Content-Type: application/json" -H "Cookie: $COOKIE" -d '{"productId":'
```

On Windows use `curl.exe` (PowerShell has an alias called `curl` that is not curl), Git Bash, or a client such as Bruno or Thunder Client. For the rate limit, send the first request six times in a row and expect a 429 on the sixth.

### Done when

- `quantity: -5` gets a 400.
- A `price` in the body changes nothing.
- No login gets a 401.
- Someone else's order gets a 403.
- `AI.md`: the prompt, and one thing the AI got wrong.

### What AI usually gets wrong, and the follow-up prompt

| What you see | Follow-up prompt |
|---|---|
| The total uses `body.price` | "The total must come from the products table. Ignore any price in the body. Show the changed lines." |
| Validation only in a form component | "Add the same checks in the route handler. A request that skips the form must be refused." |
| A key in a `NEXT_PUBLIC_` variable, or read in a client file | "Move it to an env var without a prefix, read it only in a module that imports `server-only`." |
| The route returns the whole database row (including a password hash) | "Return only `id`, `productId`, `quantity`, `total`, `createdAt`." |
| `error.stack` in the response | "Return a generic error to the client and log the details with `console.error`." |
| No ownership check on the read route | "Only the order's owner or an admin may read it. Everyone else gets a 403." |
| An in-memory rate limit | Fine for class. Ask: "What breaks if we run two instances?" (It only counts one server.) |
| The AI answer works but you cannot say why | "Explain each check in one line and name the OWASP item it covers." |

A habit to end on: after the answer, ask **"Now attack your own code: what are the three weakest points?"**
