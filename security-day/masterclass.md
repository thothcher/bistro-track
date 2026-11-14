# Masterclass · Harden Maison in one prompt (LAB-SEC)

Slides 48 to 50, 8 minutes. One prompt asks an AI for the whole hardened ordering API: everything from today's Solution blocks, written in the same five CRAFT parts the students used in Classwork 2.

**Run it once before class.** Answers take a minute or two, and you want a real answer to show.

## The prompt (long, with labels)

The **Copy** button on slide 48 copies this, with the five labels.

```text
CONTEXT
Maison, a furniture shop. Next.js 16 App Router, TypeScript, Drizzle with
Postgres, Better Auth for sessions (getSession() returns { userId, role }), Zod.
Tables: users(id, email, role), products(id, name, price, stock),
orders(id, userId, productId, quantity, total, createdAt).
A payment provider key lives in the env var PAY_SECRET.

ROLE
You are a senior application security engineer who writes code for beginners to read.

ACTION
Build the ordering API so it survives the attacks that matter here:
- POST /api/orders: session required (401); Zod body { productId, quantity 1-10 };
  price and total computed from the products table; extra body fields ignored;
  400 with field messages on bad input; at most 5 orders a minute per user (429).
- GET /api/orders/[id]: only the owner or an admin (403), 404 if missing.
- PAY_SECRET read only in a server-only module; nothing secret is NEXT_PUBLIC_.
- Errors: a generic message to the client, details to console.error, no stack trace.
- Security headers in next.config.ts: Content-Security-Policy (report-only),
  X-Content-Type-Options, Referrer-Policy, Strict-Transport-Security.

FORMAT
Every file in full with its path. A one-line comment above each check naming the OWASP
item (A01, A05, ...). Then a table: attack -> the line that stops it.

TARGET
A student will read it and run six attacks: quantity -5, a price in the body, someone
else's order id, no login, 20 orders in a minute, broken JSON. It must pass npm run build.
```

## The short version (slide 50)

The **Copy** button on slide 50 copies this paragraph.

> You are a senior security engineer writing for beginners. Maison is a Next.js 16 shop with TypeScript, Drizzle and Postgres, Better Auth sessions and Zod; tables users, products and orders; a payment key in PAY_SECRET. Build the ordering API: POST /api/orders needs a session, a Zod-checked body, a price and total from the products table, extra fields ignored, 400 on bad input and 429 above five a minute; GET /api/orders/[id] only for the owner or an admin; PAY_SECRET only in a server-only module; generic errors with no stack trace; security headers in next.config.ts. Give every file in full with its path, a comment on each check naming its OWASP item, and a table of attack against the line that stops it. A student will attack it with quantity -5, a price in the body, someone else's order, no login, twenty orders and broken JSON, and it must pass npm run build.

On the slide each part lights up in its colour: Role, Context, Action, Format, Target (the order in which the paragraph reads).

## How to run the 8 minutes

| Minute | Slide | What you do |
|---|---|---|
| 0–3 | 48 | Press next five times: each part opens. One sentence per part: **what goes wrong without it?** (No Context: the AI invents a stack. No Target: nobody says how it will be judged, so it does not think about attacks.) |
| 3–6 | 49 | Show the answer you got before class, or paste the prompt live. Go through the five checks in the AI's code, one by one. Run two of the attacks (below). |
| 6–8 | 50 | Read the short version aloud, press next: each part lights up. "Which part is missing if we delete the last sentence?" (Target.) |

## What to check in the answer (slide 49)

| Check | What good looks like | Topic |
|---|---|---|
| The price comes from the database | `product.price * parsed.data.quantity`, never `body.price` | A05, A06 |
| The read route checks the owner | `order.userId !== session.userId && session.role !== "admin"` gives 403 | A01 |
| The key is in a server-only module | `import "server-only"`, and no `NEXT_PUBLIC_` on `PAY_SECRET` | A02 |
| Bad JSON and bad numbers get a 400, with no stack trace | `safeParse`, a generic message, details in `console.error` | A10 |
| The rate limit answers 429 on the sixth order | A counter per user and minute (in memory is fine for class) | A07, A06 |

## Two attacks to run live (against your own localhost)

```bash
# quantity -5: expect 400
curl -i -X POST http://localhost:3000/api/orders -H "Content-Type: application/json" -H "Cookie: $COOKIE" -d '{"productId":7,"quantity":-5}'

# a price and a role in the body: expect the price ignored
curl -i -X POST http://localhost:3000/api/orders -H "Content-Type: application/json" -H "Cookie: $COOKIE" -d '{"productId":7,"quantity":2,"price":1,"role":"admin"}'
```

The other four attacks (no login, someone else's order, 20 orders in a minute, broken JSON) are in `classwork.md`.

## What AIs often get wrong (slide 49, last box)

- They keep trusting `price` from the body, or compute the total in a client component.
- They return the whole database row, including fields that should stay inside (a password hash).
- They keep the rate limit in memory: it works on one server and silently fails with two.
- They put the payment key in a variable with a public prefix, or read it in a file that a client component imports.
- They send `error.stack` to the client "for debugging".

## Then say

"Without today's lecture you could not judge this code. With it, you can read any AI answer and ask five questions: where does the price come from, who is asking, whose record is this, where does the key live, and what does the error say?" And one habit: **after the AI answers, ask it to attack its own code.**
