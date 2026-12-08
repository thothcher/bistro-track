# Le Bistro Admin · Backlog

The back office of Le Bistro: the manager's side of the shop. Two developers, working in pairs,
in two one-week sprints (syllabus L42 and L43), then a review (L44) and Demo Day (L45).

**How we work**

- **A story** is one thing a person can do when it is finished: *As a … I want … so that …*,
  with a size in points (1, 2, 3, 5) and a **Done when** list that anyone can check.
- **The sprint** is one week. We pick stories from the top of the backlog until the points
  reach what we finished last time (the first sprint: a guess, 20 points for two people).
- **Stand-up**, every work day, 15 minutes, standing: what did I finish, what do I do today,
  what blocks me. Problems are named here and solved after.
- **Pairs:** one types (driver), one reads and thinks ahead (navigator); swap every 25 minutes.
  One story at a time, one branch per story, one pull request per story; the other person reviews.
- **Done** means: the Done-when list is true, `npm test` and `npm run build` pass, the pull
  request is merged, and the story is ticked here.

## Sprint 1 · the frame and the first table (done)

| # | Story | Points | Who | Status |
|---|---|---|---|---|
| S1-1 | As a **manager** I sign in with my work account, so that only staff see the back office. | 3 | pair A | Done |
| S1-2 | As the **owner** I want only managers inside, so that a waiter cannot see the revenue. | 2 | pair A | Done |
| S1-3 | As a **manager** I want the same frame on every page (menu, page name, my account), so that I always know where I am. | 3 | pair B | Done |
| S1-4 | As a **manager** I want the day's numbers on the first screen, so that I see how we are doing at a glance. | 2 | pair B | Done |
| S1-5 | As a **manager** I want every dish in a table I can sort, search and filter, so that I find the one I need in seconds. | 5 | both | Done |
| S1-6 | As a **manager** I want to select dishes and download them as a spreadsheet, so that I can send them to the supplier. | 2 | pair A | Done |
| S1-7 | As a **manager** I want to stay signed in while I work, so that I am not sent to the login page every two minutes. | 3 | pair B | Done |
| | | **20** | | |

**Done when** (the checklist the pull requests were reviewed against):

- **S1-1** a wrong password says so; after signing in I land on the page I asked for; closing the tab ends the session (sessionStorage).
- **S1-2** a guest is sent to the login page; a waiter or a kitchen account sees "Managers only"; if a guard is fooled, the API's 403 is shown, never hidden.
- **S1-3** the sidebar and the header stay while only the page changes; the current page is marked (`aria-current`); on a phone the menu opens in a sheet; an unknown address shows "No page at this address" inside the frame.
- **S1-4** revenue, orders, active orders, active users and registered users, and the five dishes ordered most, from `GET /enterprise/admin/dashboard`.
- **S1-5** all 28 dishes, 10 per page (10/20/50); sort by name, category, price; search by name or category; filter by category and by status; "Clear filters"; "3 of 28 dishes" is announced to screen readers.
- **S1-6** one box per row and one for the page; the selection stays on the same dishes after a sort, a filter or a new fetch; the CSV holds only the selected rows; a name that starts with `=`, `+`, `-` or `@` is written as text (CSV injection).
- **S1-7** an expired token is traded for a new pair quietly; two requests at once lead to ONE refresh (refresh tokens rotate, and the API cancels the chain when an old one is reused); a revoked chain ends at the login page.

## Sprint 2 · editing and polish (syllabus L43, planned)

| # | Story | Points |
|---|---|---|
| S2-1 | As a **manager** I add, edit and hide dishes in a dialog (React Hook Form + Zod, mutations, a toast for every result). | 5 |
| S2-2 | As a **manager** I send a link to a filtered table (filters, sort and page in the URL). | 2 |
| S2-3 | As a **manager** I see revenue and orders as charts. | 3 |
| S2-4 | As a **manager** working late I switch to dark mode. | 2 |
| S2-5 | As a **keyboard user** I can do everything without a mouse (checked with the keyboard and a screen reader). | 2 |
| S2-6 | As the **owner** I want the security checklist of L41 run again, and `SECURITY.md` updated. | 1 |
| S2-7 | As the **owner** I want Lighthouse at 90 or more, and the back office deployed. | 2 |
| S2-8 | Orders page: the queue, read only. | 3 |
| | | **20** |

Homework after sprint 2: at least six tests (see L43).

## Later (not planned yet)

- Users and roles (the API has no endpoint for a list of users yet)
- Translations editor (`PUT /enterprise/i18n/{lang}`)
- A CSV import of dishes

## Stand-up notes

Copy this block for every work day.

```text
Date:
Name · finished yesterday · doing today · blocked by
```
