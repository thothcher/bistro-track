# Homework · The security pass on your shop

Before the next lecture. Slide 54 shows the short version. **Test only your own code**, never a classmate's or anybody else's project, and never publish a real key (not even a dead one) in `SECURITY.md` or anywhere in the repository.

## What to hand in

A link to your repository, with a `SECURITY.md` at the root.

## The brief

### Base (required)

1. **Fix every finding from Classwork 1.** No keys in git or in `dist/`; no raw user HTML; `npm audit` handled (fixed, or explained).
2. **Write `SECURITY.md`** (template below): what you checked, what you fixed, what you decided to leave and why.
3. **Validate every form with Zod.** If your shop has a server route, validate there too, and take any price, role or user id from the server, never from the request.

### Plus (recommended): your own threat list

A table in `SECURITY.md` with five things Mallory would try on **your** shop, and the layer that stops each. Use today's layers: HTTPS, login and limits, access check, validation, parameters, secrets on the server, logging.

### Pro (for the curious): practise legally

Three PortSwigger Web Security Academy labs (one on SQL injection, one on cross-site scripting, one on access control), **or** five OWASP Juice Shop challenges (it runs on your own machine). Write what you learned in three lines per lab or challenge, in your own words. Do not copy walkthroughs.

## `SECURITY.md` template

```md
# Security notes · <your shop>

## What I checked
- Secrets: <what I searched, where, what I found>
- Raw HTML: <...>
- Dependencies: <npm audit result>
- Where the login token lives: <...> and the risk: <...>
- Forms: <which schemas>

## Findings (at least 3)
| # | Finding | Why it matters | Fix | Status |
|---|---|---|---|---|
| 1 | | | | fixed / accepted |

## Threat list (Plus)
| What Mallory tries | Layer that stops it |
|---|---|

## Decided to leave, and why
- ...
```

## Before you submit

- `git grep -nEi "api[_-]?key|secret|token|password"` shows nothing that is a real secret.
- `dist/` has no secret.
- No `dangerouslySetInnerHTML` with user text.
- `npm audit`: no high or critical, or a written reason.
- `SECURITY.md` has at least 3 findings, each with its fix.

## Grading (100 points)

| Part | Points | What earns them |
|---|---|---|
| Fixes (Base 1) | 30 | Every finding is fixed or has a written reason. No secret in git or in `dist/`. |
| `SECURITY.md` (Base 2) | 20 | Specific, honest, says what was checked and how. At least 3 findings with fixes. |
| Validation (Base 3) | 10 | Every form has a schema. Server-side validation, if there is a server. |
| Threat list (Plus) | 20 | Five realistic attacks on **this** shop, each with a layer that stops it. |
| Practice (Pro) | 20 | Three labs or five challenges, in the student's own words. |

An honest "I checked this and found nothing" with the method shown earns the same points as a fixed bug. A copied checklist with nothing specific to the project earns none.
