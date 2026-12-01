# /ui-review: the report page

The page is what the user reads and shares. `REPORT.md` is the record; the page *shows* it: the screens as they are,
the screens as the plan would make them, a mock of the fixed app the reader can click through and scroll, and
pictures of how the reviewers got there. Every claim on the page traces
to a ledger F-ID, a proposal P-ID or a reviewer file, the same as in `REPORT.md`.

## Before you write it

1. **Load the page guidance.** Use whichever artifact tool this session has:
   - an `Artifact` tool: call it with `action: "quickstart"` and `intent: "other"`, and follow what it returns;
   - the claude-artifacts server: call `guide` with `intent: "other"`, then read its `pages`, `design` and `diagrams`
     topics. Publish with `publish_files` (the page plus its images, from disk);
   - neither: write the page as a self-contained folder (`page/index.html` and `page/img/`) and tell the user it
     wasn't published and why.

   If the guidance offers a ready-made type (a document or a dashboard type), use it only if it can hold side-by-side
   image pairs, inline SVG diagrams and HTML mocks. Otherwise write the page by hand.
2. **Charts:** if a `dataviz` skill is available, read it before drawing the first chart.
3. Write the page into `<run folder>/page/index.html`, the prototype into `<run folder>/page/app.html`
   (`prototype.md`), and put every image either uses in `<run folder>/page/img/`.
   Copy the images: never link to `audit-shots/`, which isn't published.

## Rules for the page

- **Draw only what the data supports.** The diagrams count real things from the run's files: findings, verdicts,
  steps, rounds. No invented numbers, no padded axes, no ranked ties.
- **Screenshots are evidence.** Each one carries its filename (or "live, step 3.2") in a small caption, so a reader
  can find it in the run folder. Crop with CSS (a fixed-height frame and `object-position`), never by editing the
  image. Use fold shots by default, and a page shot only when the finding is below the fold.
- **Mocks are the app, the page is not.** The page's own look follows the page guidance: quiet, readable, neutral.
  Each *after* mock is drawn in the app's look, from the project's design reference and its design tokens, scoped inside its
  frame so neither style leaks into the other. In `--extreme` the after mocks use the chosen direction's look.
- **Real content only.** A mock uses the same titles, numbers, dates and names as its before shot. Never
  invent data the app doesn't have.
- **Mark the mocks.** Every after frame is labelled "Mock" in its caption, and every before frame "Screenshot".
- **It works on a phone.** Pairs sit side by side on a desktop and stack at 375 px. No sideways scroll. Diagrams scale
  down or scroll inside their own frame.
- **Rule breaks are visible.** A proposal that breaks a rule wears its `RULE-BREAK: R<n>` label wherever it appears.

## Sections, in order

Sections marked *(standard)*, *(light)* or *(extreme)* appear only in that mode. The rest appear in every mode,
except in `--ai_check`.

**An `--ai_check` page** is shorter and has no prototype. It holds, in order: the header; **the verdict** as a large
badge with the count of flags found; **the checklist** as a grid of all 36 flags grouped by category, each cell found
(with its strength), not found or can't tell, and tapping a found cell scrolls to its tell; **the fixes**, ranked, each
with the flags it clears; **the tells**, one card per strong or moderate tell with its screenshot crop (or code
excerpt), quoted copy, why it reads as AI and the fix, plus a small before/after mock for up to five strong visual
tells; the faint tells as a compact list; **what reads as hand-made**, with thumbnails; excluded tells; files.

1. **Header:** the run, date, branch @ SHA, a mode badge (light, standard or extreme) and the mode's one-line ask.
2. **The short version:** the same 5–8 sentences as `REPORT.md`.
3. **Try the changes:** the prototype (`prototype.md`): the toolbar and the device frame holding `app.html`, opening
   on the first changed screen, in "After", phone width. One line above it says what to try: "Tap around. Flip to Before
   to compare, or turn on Show changes to see what moved and why."
4. **How the review ran:** a diagram. A left-to-right flow of the run's stages, with real counts on each: screens
   captured → findings raised (per reviewer) → verified / artifacts / unverified → provocations (labelled vs.
   rule-breaking) → proposals per version → the plan. `--light` stops after its one round. `--extreme` shows the
   directions and the one that won.
5. **Where the problems are:** a chart of verified findings by screen (or by owner), split by severity. Below it, the
   three findings that matter most, each with its screenshot.
6. **The strangers' walks** (in `--light` only the Newcomer walks): per walker, a strip of their steps,
   each with a confusion score of 0–3 drawn as a mark. The walker's own screenshot sits under every step scored 2
   or 3, with the quote from their log.
7. **Major flaws** *(light)*: one card per flaw, with its screenshot, who it fails and when, the F-IDs and the
   likely size of the fix. No after mock.
8. **The direction** *(extreme)*:
   - the vote between directions as a small table or chart (Borda points per direction);
   - a **direction sheet** for the winner: palette swatches with their roles, type specimens with their roles, the
     materials, and the three or four key components drawn as HTML;
   - a **navigation map** before and after: destinations as boxes, how you move between them as arrows, on a phone
     and on a desktop. Drawn as SVG, following the diagrams guidance.
9. **The plan**:
   - *(standard)* the plan's top proposals that change something visible (at most 8) as before/after pairs, then the
     rest of the plan as a compact list;
   - *(extreme)* up to 10 before/after pairs in the new direction, grouped by phase (foundation, navigation,
     screens), then the rest as a list;
   - *(light)* the small fixes as a checklist grouped by screen. Each row has its screenshot crop. A row gets an
     after mock only when the change is visual and one line can't make it obvious.

   Next to each pair: the P-ID and name, one line of why, the F-IDs it fixes, the cost, the keep-list risk, and a
   verdict grid (persona × round, ADOPT / AMEND / REJECT / ABSTAIN as chips that are told apart by their text, not
   by colour alone). Each pair also has a **Try it** button that opens its screen in the prototype above, in "After" with
   the changes shown.
10. **The verdicts:** a heatmap of every proposal that reached the last round × persona, final verdict and score. In
   the standard and extreme modes, mark which verdicts changed between rounds and why (from the changelogs).
11. **Needs your ruling** *(standard)*: one card per surviving rule break: the rule, what the break buys, the round-3
    support, and its mock if it's visual (at most 3 mocks, in their own clearly labelled section).
12. **What the overhaul gives up** *(extreme)*: the table from `REPORT.md`, with the keep items' screenshots.
13. **AI tells:** the verdict as a badge, then one card per `strong` or `moderate` tell: its screenshot crop (or the
    code excerpt for a code tell), the quoted copy where it's a copy tell, why it reads as AI, and the fix. Up to
    three `strong` visual tells get a small after mock. `faint` tells are a compact list. End with the hand-made
    list, each item with a thumbnail.
14. **Keep list:** each keep item with a small screenshot and the proposal that protects it.
15. **Excluded findings, dropped proposals, open questions:** compact tables, from `REPORT.md`.
16. **Files:** the run folder's path and what's in it.

## Publishing

- A one-sentence description: the app, the date and the mode, for example "UI review of <app>, <date>, standard:
  a ranked plan of 14 changes with before/after mocks".
- Before publishing, serve the page folder locally (`npx -y serve <run folder>/page -l 4599`, as a background task;
  the browser may refuse `file://`), and open it in the Playwright browser at 375×812 and at 1280×800. Check for sideways
  scroll, broken images and unreadable diagrams, and run the prototype's checks in `prototype.md`. Fix everything first.
- Publish the folder (`index.html`, `app.html` and `img/`). Put the link at the top of `REPORT.md`, then give it to the user
  first in the closing reply.
