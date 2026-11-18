# Lecturer guide · Security Day

For a lecturer who teaches React and Next.js well, and is **not** a security person. Read sections 1 to 3 once (about 40 minutes), then keep the demos table (section 3) next to you in class.

## 0. Before class (30 minutes)

1. Open `index.html` in Chrome or Edge, press `O` for the overview, and step through every animated scene once. Scenes replay when you go back and forward, so you can also rehearse them in class.
2. Press `P` once to allow the presenter window (popups are blocked by default), and press the "Start the break" button on slide 31 to check that the sound works on your machine. The break uses internet radio; without internet it is a silent countdown.
3. Decide how you will run it: **full** (about 2 h 25), **with the skip list** (about 2 h 05) or **in two sessions** (see `README.md`).
4. Run the recipes once in a throwaway Next.js 16 project (the orders route on slide 15, the env and server-only files on slide 37, the Zod route on slide 42). The code is written for Next.js 16 (async `params`), Zod and Drizzle, and was read carefully but not compiled. `server-only` is a small package: `npm i server-only`.
5. Print or share slide 53 (the ten rules): it is the one thing students photograph.

## 1. Learn it first: twelve ideas in plain words

1. **Mostly bots, not geniuses.** Most attacks are automated and cheap. Programs scan the whole internet for the same few things: a readable `.env`, an old admin page, a reused password, a known bug in an old version. "Mallory" is an idea: anybody or anything that sends requests the developer did not intend.
2. **Attack surface.** Every place where the outside world can send our system data or code: forms, URLs, headers, cookies, file uploads, packages we install, third-party scripts we load, even our build pipeline. Fewer doors, fewer problems.
3. **Trust boundary.** The line between what we control (our server) and what we do not (the browser, the network, a webhook sender). Everything that crosses it from outside is untrusted input and is checked again on our side.
4. **Authentication versus authorization.** Authentication is "who are you?". Authorization (access control) is "what may you do, and is this record yours?". Broken access control (**A01**) is first on the list because it is easy to forget one check in one handler. The rule: deny by default, and check on the server, in every handler. A hidden button in React is a sign on the door, not a lock.
5. **Injection means data treated as code.** SQL injection, cross-site scripting (XSS) and command injection are one disease. The cure is one idea: never let user data and code travel in the same string. SQL gets parameters, HTML gets escaping (React does it for you), commands get argument arrays.
6. **XSS.** A script that the attacker got into our page runs in the visitor's browser with our site's power: it can read what our scripts can read (including a token in `localStorage`) and act as the user. React escapes by default; the dangerous doors are `dangerouslySetInnerHTML`, `innerHTML`, `javascript:` links and `eval`. Extra layers: sanitize rich text, a Content-Security-Policy, `HttpOnly` cookies for sessions.
7. **Encryption, hashing, and why passwords are special.** TLS (HTTPS) encrypts data **in transit**; without it anyone on the road (café Wi-Fi, a router) can read it. A **hash** is a one-way scramble: you can check a password against it but not reverse it. Passwords need a **slow, salted** hash (argon2id, bcrypt, scrypt) because fast hashes (MD5, plain SHA-256) let attackers try billions of guesses. Never write your own scheme; use a library.
8. **Secrets.** Anything that grants access: API keys, database URLs, signing secrets, tokens. **The browser has no secrets**: everything in the JavaScript bundle is public, including every `VITE_` and `NEXT_PUBLIC_` variable. Secrets live on a server, in env files that git ignores, read by server-only code. If one leaks, **rotate it first**; cleaning git history comes later.
9. **Supply chain.** Our app is our code plus thousands of strangers' code. An install script runs at install time, before any of our code. Habits: commit the lockfile, `npm ci`, `npm audit`, patch within days of an advisory, few dependencies, 2FA on npm and GitHub.
10. **Defence in depth.** Every layer has holes (the Swiss cheese picture); a breach needs the holes to line up. So we do all the fixes, not the one we like best.
11. **Fail closed, least privilege, say little.** If a check cannot run, the answer is no. Give every component, key and database user only the power it needs. Tell the user little ("email or password is wrong") and log the details.
12. **You cannot respond to what you cannot see.** Log denied access and failed logins (never passwords) and alert on spikes.

### What the deck does not cover (and a one-line answer if asked)

- **CSRF** (a malicious site makes the user's browser send a request with their cookie): use `SameSite=Lax` or `Strict` cookies and the framework's protections. Next.js Server Actions check the request origin. APIs that read a bearer token from a header are not open to CSRF by default.
- **SSRF** (the server is tricked into calling an internal address): in OWASP 2025 it is part of A01. Allow-list the hosts your server may call.
- **Clickjacking:** the `frame-ancestors` CSP directive or `X-Frame-Options`.
- **CORS:** it protects the user's browser, not your server; `*` with credentials is the mistake to know.
- **JWT pitfalls, session fixation, file-upload details, denial of service, prompt injection in AI features** (the syllabus covers prompt injection in L57).

## 2. The 120 minutes, slide by slide

Slides marked **opt** are on the skip list. The times are for the full run; the nominal block times are in brackets.

| Block | Slides | Time | What to do |
|---|---|---|---|
| Hello (3′) | 1–3 | 3′ | Cover: watch the loop once (Mallory is stopped, Alice gets through). Briefing. **Slide 3 matters: say the rule of the room out loud.** |
| | 4 opt, 5 | 2′ | Shop road (**opt**). The report card under the curtain: today's goal. |
| Questions (8′) | 6–7 | 8′ | Three security questions in disguise (reveal on click); two students show their Network tab. |
| Problem 1 (5′) | 8–10 | 6′ | The log (the internet never closes), the heist (press next four times), the map (five layers, then "Alice buys a lamp"). |
| | 11 opt, 12 | 2′ | Eight pins (**opt**, but it previews every scene). Then "what would we need?": one answer per chip. |
| Solution 1 (24′, real ~38′) | 13 | 3′ | The Top 10 board: one sentence per tile, do not teach details yet. |
| | 14–15 | 5′ | **A01**: the IDOR demo, then the deny-by-default recipe and the Optus case. |
| | 16–17 | 5′ | **A05 SQL injection**: the four steps, then parameters. |
| | 18–21 | 8′ | **A05 XSS**: the animation, the text/HTML/sanitized demo, four layers and the BA case, quick check. |
| | 22, 23 opt | 2′ + 2′ | **A04**: café Wi-Fi (http against https); leaked table (hashes). |
| | 24 | 3′ | **A07**: password guessing, rate limit, second factor. |
| | 25–26 opt | 3.5′ | **A03**: the poisoned package and the checklist (the new category, and React2Shell is *our* stack: do this one if you can). |
| | 27 opt, 28 opt, 29 opt | 2′ + 3′ + 1′ | **A02** doors game; the other four; the webhook quick check. |
| Classwork 1 (15′) | 30 | 15′ | Timer on. Walk around: findings first, fixes second. |
| Break (10′) | 31 | 10′ | |
| Problem 2 + Solution 2 (27′) | 32–38 | 12′ | **Secrets.** 32 story, 33 game (2′), 34 four leaks, 35 opt ten-second heist, 36 keys on the server, 37 the recipe, 38 opt rotate-first ordering. |
| | 39–46 | 15′ | **Input validation.** 39 the form that lies, 40 edit-and-resend (3′, the best demo), 41 trust boundary, 42 Zod recipe, 43 opt, 44 opt, 45 quick check, 46 Swiss cheese (finale: do not skip). |
| Classwork 2 with AI (15′) | 47 | 15′ | CRAFT prompt, then **attack the answer**. |
| Masterclass (8′) | 48–50 | 8′ | The prompt opens part by part; run and attack; the short version. |
| Wrap-up (5′) | 51–55 | 6′ | Recap, flip cards, ten rules, homework, thanks. |

If you are short on time, **never cut**: slide 3 (rule of the room), 9 (heist), 14–15 (IDOR), 16 (SQLi), 18–19 (XSS), 24 (guessing), 36–37 (secrets), 40–42 (validation), 46 (cheese), the classworks and the Masterclass.

## 3. The demos

Every scene replays when you go back to it. "Step" means a press of `→`.

| Slide | Scene | Drive it | What to say | Gotchas |
|---|---|---|---|---|
| 1 | Cover loop | Plays by itself | "Mallory's packet is stopped. Alice's goes through. That is today." | |
| 8 | Access log | Plays by itself | "Nobody typed these. Programs scan every server for the same few files." | The addresses are from a reserved example range. |
| 9 | Heist | 4 steps | "Look, break in, dig, take. One weak spot is enough." | Step 2's note: the firewall lets it in, because it looks like a normal request. |
| 10 | Map | 5 steps, then the **Alice buys a lamp** button | "Every line is a road, every box a place data rests, every padlock a decision." | The purchase has two branches (database and payments). |
| 11 | Eight pins | 8 steps | One sentence per pin; the tag (A01…) is the Top 10 number. | |
| 14 | IDOR | 3 steps; or type any id in the URL, flip the server switch, press "Script it" | "Nothing was hacked. The server never asked whose order it is." | The data is invented. Ids 1000–1020; Alice owns 1010. |
| 16 | SQL injection | 4 steps; or type anything, flip "Parameterized" | "The database cannot tell the developer's part from the visitor's part." | A simulation with three behaviours: a quote error, a UNION that returns four fake users, and the safe mode. |
| 18 | Stored XSS | 4 steps | "Mallory never touched Alice's computer." | The payload text is pseudo-code. |
| 19 | Text, HTML, sanitized | 3 steps; or type your own text | "Curly braces are text. The word *dangerously* is there on purpose." | **Nothing is executed.** The banner only says what would happen. `<b>` and `<i>` render as bold and italic in the HTML modes. |
| 22 | Coffee-shop Wi-Fi | 2 steps; or the switch and the button | "She did not hack anything. She listened." | |
| 23 | Leaked table | 2 steps; or the three switches | "Even the best hash cannot save 123456." | The MD5 values for 123456 and qwerty are the real ones. |
| 24 | Password guessing | 3 steps; or the switches and the button | "Mallory does not guess. She tries passwords that leaked elsewhere." | Numbers (3,417 tries, five seconds) are illustrative. |
| 25 | Poisoned package | 5 steps | "The script runs before you have run a single line of your own code." | The package names are made up. |
| 27 | Eight doors | 8 steps, or click doors | "None of these is clever. They are defaults and leftovers." | |
| 33 | Secret or public? | Click verdicts; a step reveals all | "The browser has no secrets." | The Maps card is about domain-restricted keys. |
| 34 | Four leaks | 4 steps | "Paste the code, never the key." | |
| 36 | Keys on the server | 2 steps; or the switch | "The key never left the server." | |
| 38 | Rotate first | Drag the steps, then "Check order" | "A leaked key is already copied." | Touch or mouse; arrow keys also work on a focused row. |
| 40 | Edit and resend | 6 steps; or presets, edit the JSON, press Send | "Mass assignment: the server copied every field of the body." | The JSON box accepts any text; broken JSON gets a 400. |
| 41 | Trust boundary | 3 steps | "The form is for kindness, the server is for safety." | |
| 46 | Swiss cheese | 2 steps | "A breach needs the holes to line up." | After step 1 one attacker reaches the data on purpose. |

## 4. Questions you will be asked

- **"Is it OK to keep the token in `localStorage`?"** For the course shop, yes: there is no server that could set a cookie. Say the risk out loud (any script on the page can read it, which is slide 18) and say what real apps do: `HttpOnly` session cookies (L55).
- **"Why parameterize if I already validate?"** Validation shrinks the problem; it cannot make it vanish, because a valid name can contain a quote (O'Brien). Parameters make injection structurally impossible. Do both.
- **"Why not just remove `<script>` with a regex?"** Blocklists lose: there are endless spellings of bad and one shape of good. Use the framework's escaping or a sanitizing library.
- **"Is `dangerouslySetInnerHTML` always wrong?"** No. With HTML you wrote yourself, or sanitized with DOMPurify, it is fine. The name is a warning, not a ban.
- **"Are UUIDs a fix for IDOR?"** They help (ids cannot be guessed) but they are not a lock: an id leaks in a screenshot, a log or an email. Check the owner anyway.
- **"Do I need a Content-Security-Policy?"** It is a good extra layer. Start with `Content-Security-Policy-Report-Only` so nothing breaks. In Next.js, inline scripts need nonces.
- **"Is in-memory rate limiting enough?"** For class, yes. On a real host with several instances you need a shared store (Redis, or the platform's firewall).
- **"Can AI write secure code?"** Sometimes. It writes code that **works**, not code that survives an attacker. Ask it to attack its own code, and always test with your own attacks (Classwork 2).
- **"How long until a bot finds a leaked key?"** Often minutes. Treat a leak as instant.
- **"What if I find a hole in a real website?"** Stop testing. Look for a `security.txt` or a security contact, and report it. Do not download or keep data.

## 5. Ethics and the law

Slide 3 is the rule of the room: **we attack only what we own or have written permission to test.** Unauthorised access to a computer system is a crime in Georgia and almost everywhere, whatever the intention; check the details with your institution before you quote an article. Repeat the rule before Classwork 1 and Classwork 2 (the students attack their own code) and before the homework Pro tier (labs built for practice: OWASP Juice Shop runs on your own machine, PortSwigger Web Security Academy is a free set of online labs).

## 6. Facts that change: verify before class

- The Top 10 is the **2025** edition (A03 supply chain and A10 exceptional conditions are new). Check <https://owasp.org/Top10/2025/> if a year has passed.
- Versions on the slides: Next.js 16, Zod, Drizzle, Better Auth. API details (for example Zod's `.strict()`, now also `z.strictObject()`) can shift; the slides say "add `.strict()` to reject unknown fields".
- The **case files**: see the sources in `README.md`. Say "about" and "almost". The React2Shell advisory lists the fixed versions: do not quote versions from memory.
- Platform behaviour (Vercel environment variables, headers in `vercel.json`) changes; open the current docs once.

## 7. Troubleshooting

- **Fonts look plain, or a photo is missing:** the deck loads its fonts and photographs from the `fonts/` and `img/` folders next to `index.html`. Keep the whole `security-day` folder together (do not copy only `index.html`).
- **The presenter window does not open:** allow popups for the file; `N` shows the notes on the shared screen.
- **No sound on the break:** press the play button in the overlay once (browsers block autoplay), or pick another station. Without internet it is a silent timer.
- **A scene looks stuck:** go back one step and forward again; scenes restart. Switches always re-run the scene.
- **Typing into a box moves the slides:** it does not; text boxes capture the keys. If you click outside a box, arrow keys move the slides again.
