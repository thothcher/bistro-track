# L12 · Forms, Semantics & Accessibility: "A form for everyone"

HTML & CSS lecture 12. A 53-slide deck on the same engine and lecture flow as L11 (problem → solution, two classworks, one break, AI classwork, masterclass). It has its own look: canary form paper, ballpoint-indigo ink, a vermilion stamp, square corners and a carbon-copy shadow. The fonts are Young Serif for headings, Atkinson Hyperlegible Next for text and Atkinson Hyperlegible Mono for code; Atkinson Hyperlegible was designed by the Braille Institute for readers with low vision. Open `index.html` in Chrome or Edge. Everything runs offline except the Google Fonts.

**Keys:** → / Space next, ← back, N notes, P presenter window, O overview, B break, F fullscreen, C hide the bars, 1 to 4 answer a quiz. Inside a demo, the keyboard belongs to the demo (Tab, arrows, Space, Enter work as on a real page).

## The 120 minutes

| Block | Slides | What happens |
|---|---|---|
| Hello | 1–4 | Cover: a paper form filled in with the keyboard (the focus ring hops field by field), then stamped. Menu, route L8–L12, and the same contact form before and after today |
| Questions | 5–6 | Four questions on motion (the last one, reduced motion, is the bridge to accessibility), homework check |
| Problem 1 | 7–10 | "The form that sent nothing". **The ladder: seven everyday forms from simple to complex** (search, newsletter, login, contact, register, booking, checkout). A contact form made of div/span/input with **7 pains found by real actions**, then "what would we need?" |
| Solution 1 | 11–24 | A form in one picture (action, method, for/id, name, type, button → the request), **what the browser sends** (the real FormData as GET or POST), label (click target and name, checkbox measured at 13 × 13 px), placeholder is not a label (contrast measured), **who sends the form** (a button without a type sends; Enter presses the first submit button), input types with a phone keyboard drawing, **is a phone number a number?**, which-control sorter, fieldset + legend, **validation lab** (the real `validity` flags and the browser's own messages), **pattern tester**, recipe (contact form), four mistakes, quiz |
| Classwork 1 | 25 | A contact form for your landing page (Base / Plus / Pro) |
| Break | 26 | |
| Problem 2 | 27–30 | "A pizza nobody could order" (the Domino's case), **same form, five people** (screen reader, keyboard only, low vision, red-green colour blind, on a phone), the numbers (WHO, WebAIM Million 2026), "what would we need now?" |
| Solution 2 | 31–45 | POUR in one picture, POUR sorter, **contrast lab** (WCAG formula, colour pickers), **keyboard only** (focus order badges, outline: none, tabindex="1", div checkbox, div button), **what a screen reader hears**, the golden rule of ARIA, **an error in five steps** (red border → words + icon → aria-invalid → aria-describedby → role="alert"), error messages sorter, **one form, eight states** (Default, Focus, Valid, Invalid, Disabled, Submitting, Success, Failure), `:invalid` vs `:user-invalid`, **real forms measured**, **six forms taken apart** (search, login, register, contact, booking, checkout: every attribute and what it solves), recipe (sign-up form after a failed Send), four mistakes, quiz |
| Classwork 2 with AI | 46 | A sign-up form for everyone, CRAFT prompt, sample prompt "Leaf & Page" |
| Masterclass | 47–49 | LAB-12: a booking page for "Ember" in one prompt, run and check, the short version |
| Wrap-up | 50–53 | Recap, six flip cards, homework, Thank you |

Running late: slides 18 (sorter), 21 (pattern tester), 32 (POUR sorter), 38 (messages sorter) and 40 can be skipped or given as reading.

## Facts used on the slides

- **WebAIM Million 2026** (data from February 2026, webaim.org/projects/million): 95.9 % of home pages fail an automatic WCAG check; low-contrast text 83.9 %; missing form labels 51 % (48.2 % in 2025); 6.9 form inputs per home page, 33.1 % of them not properly labelled; pages with ARIA 59.1 errors on average, without 42.
- **WHO** disability fact sheet (2023): 1.3 billion people, 1 in 6. **Colour Blind Awareness**: 1 in 12 men, 1 in 200 women.
- **Robles v. Domino's**: filed 2016; the US Supreme Court declined Domino's appeal on 7 October 2019; settled in 2022. **European Accessibility Act**: applies since 28 June 2025.
- **GOV.UK Design System** (error message, email and button pages): "explain what went wrong and how to fix it"; avoid "invalid", "please", "sorry", "oops"; "Do not clear any form fields"; disabled buttons "have poor contrast and can confuse some users".

## How it was checked (18 November 2026, Chrome 157)

- Every slide at its last step: 0 script errors, 0 missing files, 0 layout findings (`bistro-track/_tools/test-deck.mjs`).
- `node _check/demos.mjs`: **90 checks with real clicks and keys**. Among them: the 7 pains of the div form; GET and POST requests built from FormData; an unticked checkbox and a field without `name` are not sent; label clicks; the default checkbox is 13 × 13 px; a button without a type sends and Enter is sent by the first submit button; typing "+995 555 12 34 56" into `type="number"` keeps `995555123456`, and "0599" + ↑ becomes `600`; `tooShort`, `rangeUnderflow` and `patternMismatch` with the browser's own messages; the pattern tester; Tab order with each bad habit; the eight states; `:invalid` vs `:user-invalid`.
- **The screen-reader lines are a simplified model.** Names and descriptions of all 56 form fields on the demo slides were compared with Chrome's own accessibility tree (CDP) and match. All 5 fieldsets are groups named by their legend.
- **Real forms (slide 41):** `_check/measure-forms.mjs` opened GitHub sign in, Wikipedia log in and create account, Hacker News login, GOV.UK contact, DuckDuckGo and BBC search once each. It read the attributes and Chrome's accessibility names, and typed or sent nothing. Raw data: `_check/real-forms-2026-11-18.json`. GitHub sign-up and Stack Overflow refused the headless browser (403), so they are not on the slide.

Photos: `img/deposit.jpg` (Tim Evans) and `img/card-laptop.jpg` (rupixen), both from Unsplash under the Unsplash License, copied from `security-day/img`.

Speaker notes are in English (press N or P).
