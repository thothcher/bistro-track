# Security Day · "Mallory wants your data"

One special lecture for the React / Next.js course: **the OWASP Top 10 (2025 edition), secrets handling and input validation**, taught as an attack-and-defend story. Half of every topic is an animated attack ("attacker view"), the other half is the fix ("defender view"). It uses the same deck engine and lecture shape as the Le Bistro track (hello, questions, problem, solution, classwork, break, problem, solution, Classwork 2 with AI, Masterclass, wrap-up), with its own look: a leaked-dossier poster. Warm black, bone paper, real photographs (Unsplash) in a red or acid-lime tint, big condensed headlines, hard square edges (no rounded corners, no outlines, no glow). Signal red is the attacker, acid lime is the defender, cyan is data on the move.

- **Cast:** Mallory (the attacker), Alice (a normal customer), Maison (the demo shop, the same name as the shop in the CRAFT sample prompts).
- **55 slides, about 20 animated or interactive scenes**, four real case files on the slides (and a fifth in the notes), a one-slide cheat sheet.
- **Simulations only.** Nothing in the deck runs user text, talks to a server or contains attack tooling. The one script payload shown is pseudo-code (`sendToMallory`).
- **Decks are in English**, like the Bistro track. Speaker notes (`N`, or the presenter window `P`) carry Say / Do / Ask / If asked.

## Open it

Open `index.html` in **Chrome or Edge** straight from the file system (no install, no server) and press `F` for fullscreen. The keys are the same as in the other decks:

| Key | Action |
|---|---|
| `→` `Space` `PageDown` | Next step or slide (clickers work) |
| `←` `PageUp` | Previous |
| `N` / `P` | Speaker notes on screen / presenter window |
| `O` | Overview of all slides |
| `B` | Coffee break (the break slide has a "Start the break" button) |
| `1`–`4` | Answer a quiz |

Animations are driven by **steps**: the first press reveals or plays the next part of the scene. Every scene can also be driven by hand (switches, presets, text boxes), and replays when you go back and forward.

## The lecture at a glance

| Block | Slides | What happens |
|---|---|---|
| Hello | 1–5 | Cover (a masked photograph, a glitching headline, a tape of attack names), the briefing, **three kinds of hackers and the rule of the room**, the students' shop with a security lens, the report card behind a curtain |
| Questions | 6–7 | Three security questions in disguise; two students show their Network tab |
| Problem 1 | 8–12 | The internet never closes (a live access log), the **anatomy of a heist** (look, break in, dig, take), **who is connected to what** (users, routers, firewall, servers, access controls, a normal purchase), eight weak spots on the map |
| Solution 1 | 13–29 | The OWASP Top 10 board, then attack and fix: **A01** change one number (IDOR), **A05** SQL injection and stored XSS, **A04** café Wi-Fi and leaked password tables, **A07** password guessing, **A03** a poisoned package, **A02** lock the eight doors, the other four, two quick checks |
| Classwork 1 | 30 | Audit your own shop: secrets, raw HTML, dependencies, tokens (Base), Zod forms (Plus), security headers (Pro) |
| Break | 31 | A lamp-lit photograph, countdown, music; an optional "is your email in a breach?" moment |
| Problem 2 + Solution 2 | 32–46 | **Secrets**: the key worth a fortune, a secret-or-public game, four leaks, the ten-second heist, keys live on the server, the recipe, "rotate first". **Input validation**: the form that lies, edit-and-resend, the trust boundary, Zod on the server, mistakes. The Swiss-cheese finale |
| Classwork 2 with AI | 47 | CRAFT prompt for a secure checkout, then attack what the AI wrote |
| Masterclass | 48–50 | One prompt that asks for the whole hardened ordering API; run it and attack it; the short version |
| Wrap-up | 51–55 | Recap, "which OWASP item is it?" flip cards, ten rules for a shop that sleeps well, homework, thanks |

### Timing: read this before you plan

The nominal shape is 120 minutes (3 / 8 / 5 / 24 / 15 / 10 / 27 / 15 / 8 / 5), but Solution 1 holds 17 slides with eight attack scenes. **Shown in full, the lecture runs about 2 h 25.** Two ways to deal with it:

1. **Skip list for a 2-hour class** (saves about 20 minutes): slides 4, 11, 23, 25–26, 27, 28, 29, 35, 38, 43, 44. Every one is marked optional in `guide.md`; students can read 27 and 28 on their own.
2. **Split it in two** (about 90 minutes each): Part A = slides 1–31 (hello to the break, ending with Classwork 1), Part B = slides 32–55 (secrets, validation, AI, Masterclass). Start Part B with a two-minute recap using slide 51.

## Where it fits in the syllabus

It was written to be taught **just before the "Authorization and security lab" (L56)** of `syllabus-React-Next-Js-v2.md`, but it only assumes the shop project, `localStorage`-based sessions (L31), forms with Zod (L33) and, for a few code slides, Drizzle (L53) and Better Auth (L55). The cross-references on the slides are small and easy to change if you teach it earlier or later: search `index.html` for `L53`, `L55`, `L58` and "forms lecture".

## Files

```
security-day/
  index.html        the deck (open this)
  README.md         this file
  guide.md          lecturer guide: the ideas explained, the demos, FAQ, ethics, facts to verify
  classwork.md      Classwork 1 (audit your shop) and Classwork 2 (secure checkout with AI), with commands
  homework.md       the homework brief, SECURITY.md template and grading
  masterclass.md    the Masterclass script: the prompt, what to check, the six attacks
  sec.css           the base look (colours, devices, wires, packets, case files)
  skin.css          the skin on top: square corners, flat blocks, photo layers, grain, glitch, tape
  fonts.css         the four fonts, loaded from fonts/ (works offline)
  fonts/            Big Shoulders Display, IBM Plex Sans, JetBrains Mono, Special Elite (latin subset)
  img/              40 photographs from Unsplash (about 11 MB), credited below
  sec.js            the scene engine (wires, flowing packets, step-driven animation)
  sec-icons.js      extra icons in the Lucide style (router, laptop, bug, skull, ...)
  _shared/          the deck engine: deck.js, deck.css, icons, Prism (with SQL), break player
```

`_shared/` is a copy of the engine in `bistro-track/_shared/` (plus `prism-sql.min.js`). If you fix the engine, fix every copy. In this copy `deck.css` was also restyled to square corners and flat blocks, so do not copy it back to the Bistro decks.

### How the look is built

- **Photographs** sit in a `.bg` layer behind each slide: turned to black and white, tinted red on attacker slides and lime on defender slides, then shaded so the text stays readable. Three layouts: a full-bleed photo, a band across the top cut at an angle, and a photo on the right. To change a photo, edit the `--img` value on that slide's `.bg` element in `index.html`.
- **No rounded corners, no outlines, no glow**: `skin.css` forces every corner square and replaces rings and soft shadows with solid colour blocks and hard offset shadows on buttons.
- **Details that catch the eye:** a film grain over every slide, a colour bar on the top edge that follows the view (red, lime, cyan), a glitching word on the cover and the closing slide, a moving "caution tape" on the cover, case files typed on bone paper with tape and a stamp.

## Sources and credits

The case files on the slides and the Top 10 list were checked against these sources. Reports differ on some numbers, so the slides say "about" and "almost"; check before you quote a figure that is not on a slide.

- **OWASP Top 10:2025**: <https://owasp.org/Top10/2025/> (announced November 2025, final version in early 2026). New in 2025: A03 Software Supply Chain Failures and A10 Mishandling of Exceptional Conditions; SSRF is now part of A01.
- **Optus (2022)**: an API reachable without a login, with sequential customer identifiers; reports say almost 10 million customers (UpGuard, Twingate, Corbado and others; no single official figure).
- **British Airways (2018)**: a card-skimming script on the payment page (Magecart); about 380,000 payments between 21 August and 5 September 2018; UK ICO fine of £20 million (BleepingComputer, The Register, TechCrunch).
- **Uber (2016, disclosed 2017)**: access to a private GitHub repository led to cloud credentials and stored data of about 57 million users and drivers (SecurityWeek, TechTarget).
- **Shai-Hulud (September and November 2025)**: a self-spreading npm worm that used install scripts to steal tokens and keys (Infosecurity Magazine, Cycode, Cloud Security Alliance, Black Duck). Counts differ between reports.
- **React2Shell, CVE-2025-55182 (December 2025)**: a critical flaw in React Server Components, exploitable on default Next.js servers (VulnCheck, Datadog Security Labs, Invicti). Always send students to the official React and Next.js advisories for fixed versions.
- Icons: [Lucide](https://lucide.dev) (ISC). Syntax highlighting: [Prism](https://prismjs.com) (MIT). Fonts: Big Shoulders Display, IBM Plex Sans, JetBrains Mono, Special Elite (Google Fonts, SIL Open Font License; the files are in `fonts/`).

## Photo credits

All photographs are from [Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license) (free to use, attribution not required but given here with thanks). They are tinted and cropped on the slides. Each "Source" link is the original image on Unsplash's image server; search the photographer's name on unsplash.com to find the photo page. Slide 3 uses `students`, `hood-blur` and `mask-man` as the three hat photographs.

| File | Photographer | On slides | Source |
|---|---|---|---|
| `blue-wires.jpg` | Scott Rodgerson | 50 | [original](https://images.unsplash.com/photo-1683322499436-f4383dd59f5a) |
| `board-string.jpg` | Veer Mickey Shah | 2, 9, 51 | [original](https://images.unsplash.com/photo-1781665790125-81ffedbdbecc) |
| `boutique.jpg` | Caroline Badran | 4 | [original](https://images.unsplash.com/photo-1769107805412-90d9191d53e9) |
| `boxes-pile.jpg` | Rohit Choudhari | 25 | [original](https://images.unsplash.com/photo-1766040923580-16ad32fae8b4) |
| `boxes-warehouse.jpg` | Guilherme Mendes | 26 | [original](https://images.unsplash.com/photo-1769355104335-acef3aa4c9b6) |
| `cable-net.jpg` | Taylor Vick | 10, 11 | [original](https://images.unsplash.com/photo-1558494949-ef010cbdcc31) |
| `cafe.jpg` | Zoshua Colah | 22 | [original](https://images.unsplash.com/photo-1751199199992-b32cefa81c72) |
| `cam-bullet.jpg` | Scott Webb | 28 | [original](https://images.unsplash.com/photo-1496368077930-c1e31b4e5b44) |
| `cam-shadow.jpg` | Cai Fang | 38 | [original](https://images.unsplash.com/photo-1781355959989-67b652fc21d7) |
| `card-laptop.jpg` | rupixen | 20 | [original](https://images.unsplash.com/photo-1563013544-824ae1b704d3) |
| `code-html.jpg` | Florian Olivo | 19, 42 | [original](https://images.unsplash.com/photo-1542831371-29b0f74f9713) |
| `code-macbook.jpg` | Arnold Francisca | 7, 40 | [original](https://images.unsplash.com/photo-1555066931-4365d14bab8c) |
| `code-ried.jpg` | Chris Ried | 18, 43, 54 | [original](https://images.unsplash.com/photo-1515879218367-8466d910aaa4) |
| `cork.jpg` | Volodymyr Hryshchenko | 30, 52 | [original](https://images.unsplash.com/photo-1577401159468-3bbc7ee440b5) |
| `dc-white.jpg` | Tony Marinescu | 36 | [original](https://images.unsplash.com/photo-1784652852605-6945598f2af3) |
| `deposit.jpg` | Tim Evans | 14, 15 | [original](https://images.unsplash.com/photo-1462045504115-6c1d931f07d1) |
| `doors-color.jpg` | Dahlia E. Akhaine | 27 | [original](https://images.unsplash.com/photo-1700414499177-f854b3b50bfd) |
| `doors-two.jpg` | Gleren Meneghin | 41 | [original](https://images.unsplash.com/photo-1493146165056-bb822d9422dd) |
| `fans.jpg` | Winston Chen | 16, 48 | [original](https://images.unsplash.com/photo-1782094673136-5198a372980c) |
| `fawkes.jpg` | Tarik Haiga | 29 | [original](https://images.unsplash.com/photo-1582266255765-fa5cf1a1d501) |
| `glitch-code.jpg` | Egor Komarov | 23 | [original](https://images.unsplash.com/photo-1765445665883-085301570c87) |
| `glitch-red.jpg` | Egor Komarov | 13, 44 | [original](https://images.unsplash.com/photo-1765410853873-c8e85309c73d) |
| `hood-blur.jpg` | Freddie Addery | 3, 45 | [original](https://images.unsplash.com/photo-1771986931223-8dc05e52363c) |
| `hood-mask.jpg` | Dark Venom | 21 | [original](https://images.unsplash.com/photo-1741715588278-0927d007951e) |
| `hood-typing.jpg` | Makeen M.Alaa | 35 | [original](https://images.unsplash.com/photo-1770159116807-9b2a7bb82294) |
| `keys.jpg` | Ari Sha | 32, 34 | [original](https://images.unsplash.com/photo-1758351507272-aa6929fe997e) |
| `lamp-cozy.jpg` | Christopher Stites | 5, 31 | [original](https://images.unsplash.com/photo-1778766017582-44ba4512f532) |
| `lamp-orange.jpg` | Emilio Garcia | 55 | [original](https://images.unsplash.com/photo-1621177555630-b861919c864f) |
| `man-laptop.jpg` | Clint Patterson | 39 | [original](https://images.unsplash.com/photo-1562813733-b31f71025d54) |
| `mask-man.jpg` | Kaptured by Kasia | 3 | [original](https://images.unsplash.com/photo-1666615435088-4865bf5ed3fd) |
| `metal-door.jpg` | David Trinks | 33 | [original](https://images.unsplash.com/photo-1710981855156-1dd4b48e668d) |
| `neon-osaka.jpg` | Cuvii | 8 | [original](https://images.unsplash.com/photo-1760165276068-22913e126b24) |
| `padlock-night.jpg` | Patrick Szalewicz | 24 | [original](https://images.unsplash.com/photo-1608390063578-8dcd6c1995e8) |
| `rack.jpg` | Kevin Ache | 49 | [original](https://images.unsplash.com/photo-1695668548342-c0c1ad479aee) |
| `rack2.jpg` | Valentin Lacoste | 17 | [original](https://images.unsplash.com/photo-1785682231847-93265d8e633d) |
| `red-hoodie.jpg` | sebastiaan stam | 1 | [original](https://images.unsplash.com/photo-1519575706483-221027bfbb31) |
| `showroom.jpg` | David Kristianto | 53 | [original](https://images.unsplash.com/photo-1760611656148-063d3b9a8dbc) |
| `students.jpg` | Vitaly Gariev | 3, 6, 47 | [original](https://images.unsplash.com/photo-1758270705290-62b6294dd044) |
| `utp.jpg` | Jordan Harrison | 37 | [original](https://images.unsplash.com/photo-1544197150-b99a580bb7a8) |
| `vault.jpg` | Jason Dent | 12, 46 | [original](https://images.unsplash.com/photo-1582139329536-e7284fece509) |

## How it was checked

- Every slide was rendered at 1920 × 1080 in Chrome at its last step; boxes that left the slide were fixed. There were no script errors.
- Every animated scene was stepped through, forward and back, and the key states were captured (the heist, the map, IDOR, SQL injection, XSS, Wi-Fi, hashing, password guessing, the poisoned package, the doors, secrets, edit-and-resend, the boundary, the Swiss cheese).
- The code on the slides was written for Next.js 16 (async `params`), Zod and Drizzle, and read carefully, but **not compiled or run as a project**. Run the recipes once before class (the guide lists what to try).
- The restyle was checked the same way (all 55 slides at 1920 × 1080, no script errors), and a scripted pass confirmed that the break overlay, quiz, drag-to-order, flip cards, the doors game and the IDOR, SQL and edit-and-resend demos still work.
- Fonts and photographs are in the folder, so the deck works offline. Not tested: on a projector, on Safari or Firefox.
