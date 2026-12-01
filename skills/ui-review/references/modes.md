# /ui-review: modes

The standard review is SKILL.md as written. A flag changes what the review asks for, who reviews, how many rounds run
and what the project's rules are allowed to do. Where this file and SKILL.md disagree for a flagged run, this file
wins.

---

## `--light`: small fixes now, major flaws named

**The ask:** "What small things should we fix this week, and what's badly wrong that we should know about?" It's a
quick pass, not a plan. It changes no screen's structure.

### Cast and rounds
- **Reviewers:** Newcomer (live walk, then also the `side-door__` shots), Scale User (also the `power-user__`
  shots), Keeper, AI Checker. No Side Door walk, no Power User, no Provocateur.
- **Rounds:** findings → verification → one checking round. No provocations, no top-10 lists.

### What counts as a small fix
A proposal is **small** when it's cost S and changes no screen's structure: copy, a label, a missing or wrong state
(empty, error, loading), a target size, contrast, spacing, alignment, an icon, a focus or keyboard fix, a default
value. It may not move content between screens, add or remove a screen or a destination, or change navigation. It
may not break a rule in `RULES.md`; a fix that needs a break isn't small.

### Major flaws
A **major flaw** is a VERIFIED finding of severity blocker or major whose fix isn't small. In `--light` the session
names it and doesn't propose a fix for it. Each one gets the finding, who it fails and when, the one screenshot that
shows it best, and one sentence on how big the fix looks (M or L, and which screens it would touch). Group the
findings that share one cause into a single flaw.

### The one checking round
1. Write `proposals-v1.md` with one small fix per verified finding that has a small fix. Group the trivial ones
   (several copy fixes on one screen become one proposal). List the major flaws below the proposals, under their own
   heading, so the reviewers can see what's been set aside.
2. `SendMessage` the three reviewers in one message: the proposals path, "checking round 1 of 1 (final, --light)", and
   the checking-round format. Give the Newcomer `RULES.md` now.
3. Each reviewer also answers one question about the major-flaw list: is anything listed that's actually small, or
   missing that they found? (Format: `formats.md`, *Light round*.)
4. A small fix goes into the list when every owner of the findings it addresses says ADOPT, or AMEND with an amendment
   you can apply without changing its size, and no `HARMS K-n` is left unmitigated. An amendment that makes a fix
   bigger than S turns it into a major flaw.

A verified AI tell whose fix is small may join the list as a proposal (`Origin: AI-n`). A `strong` tell whose fix
isn't small is listed with the major flaws.

### Ranking and caps
Rank the small fixes by highest severity addressed, then by mean score, then by how many findings each one fixes. Show
ties. At most 25 small fixes and 8 major flaws. Major flaws are ranked by severity, then by how many reviewers raised
them.

### Report page
The page leads with the major flaws (each with its screenshot), then the small fixes as a compact checklist grouped by
screen, each with its screenshot crop and an after mock only where the change is visual and not obvious from one line.
See `report-page.md`.

---

## `--extreme`: a full UI overhaul

**The ask:** "If we rebuilt the interface from what the reviewers found, what would it be?" Nothing is off limits:
the design system, navigation, the screen list, product and scope rules. Rules still get numbered and every break
still gets labelled, so the owner can see exactly what the overhaul throws away. But a break doesn't keep a proposal
out of the plan.

### Preflight
A missing or stale design document doesn't stop the run. Note it in the brief: "The design document is missing or out of date; the current look is what the
screenshots show."

### Rules
Write `RULES.md` as usual, but call the look section **The current look** and add this line under the rules table:
"In this run the rules describe the current product. They don't gate proposals. Every break is labelled so the owner
sees what the overhaul gives up."

### Cast
All six. Tell each one in its task that this is an overhaul review: the question isn't "what should we fix" but "what
should this interface be".

### Directions round (replaces the plain provocation round)
Give the Provocateur `ai-tells.md` along with the ledger. Every direction says which verified `strong` and `moderate`
AI tells it removes.
The Provocateur returns its ideas as usual (10–20, labelled), plus **two or three directions**: complete alternative
interfaces, in the *Directions* format in `formats.md`. The session may add one direction of its own, built from the
strongest findings, if the Provocateur's directions all ignore a blocker cluster. At most four directions.

### Checking rounds
- **`proposals-v1.md`** holds the directions (`D-1`…`D-4`) and, under each, the screen-level proposals that make it
  real (`P-…`, each naming its direction). Proposals that fit any direction sit in a shared section. Every blocker and
  major cluster is answered by every direction, or the direction says why it no longer applies (the screen is gone, for
  example).
- **Round 1:** every persona also ranks the directions (format: *Directions vote*). After round 1, pick the direction
  with the highest Borda count over the five rankings. Show a tie, then break it by which direction fixes more blocker
  findings, and say so. Parts of the other directions that the reviewers adopted may move into the chosen one, with
  `Origin: D-n`.
- **Round 2:** proposals for the chosen direction only, revised as in a standard round.
- **Round 3:** ratification and the top-10 lists, as in a standard review.

### The plan
- A proposal goes into the plan on the standard conditions, except that a `RULE-BREAK` label doesn't keep it out. It
  stays labelled in the plan.
- A `HARMS K-n` that no amendment mitigates doesn't block either, but the report states each loss under **What the
  overhaul gives up**, next to the rules it breaks.
- Rank by Borda count as usual. The plan may run to 30 proposals, grouped into build phases: *foundation* (the
  design language: palette, type, materials, components), *navigation* (the destinations and how you move between
  them), then *screens*, in the order the ranking gives.

### Report page
The page adds a **direction sheet** for the chosen direction (palette swatches, type specimens, the key components
drawn), a **navigation map** before and after, and up to 10 before/after screen mocks in the new direction. See
`report-page.md`.

---

## `--ai_check`: the common AI flags, and nothing else

**The ask:** "Does this look like AI made it, and what would fix that?" A quick, cheap pass: one reviewer, no
personas, no checking rounds, no prototype. `--ai_check` (or `--ai-check`) can't be combined with another flag.

### What runs
- **Preflight** as usual, with two cuts. Check only for the `uir-ai-checker` agent. Use a regular device only if the
  project already has a way to make one (seed scripts, fixtures, a demo account); don't ask the user for data, and
  capture the newcomer screens alone if there's none. Skip `PERSONAS.md`, but still give every screen an owner in `screens.json`.
- **Capture** and the capture check as usual. Every screen is in scope, because AI flags hide on the screens nobody
  looks at twice (settings, empty states, the 404 page, the footer).
- **Brief and rules** as usual. The rules matter: a flag a rule requires is labelled, not "fixed" behind the owner's
  back.
- **The AI Checker**, prompted once, with `ai-flags.md`, in `--ai_check` mode: it returns the full checklist as well
  as its tells.
- **Verification**: every found flag and every tell, as in a standard run, into `ai-tells.md`. Check the "not found"
  marks too, at least on the landing page and the main screen: a flag the checker missed is worse than one it
  overcalled. Correct the checklist where you disagree, and say so.
- **The report**: `REPORT.md` from the AI_CHECK block of `report-template.md`, and the page with the *(ai_check)*
  sections of `report-page.md`. No prototype, and no plan beyond the fixes.

### Ranking
Fixes are ranked by strength (strong, moderate, faint), then by how many screens the tell appears on, then by cost (a
cheaper fix first). Group fixes that share one change, such as one token swap that clears A1, A3 and A13 at once,
into a single fix and say which flags it clears.

### Closing reply
The verdict, how many of the 36 flags were found, the strong tells one line each, and the three fixes that clear the
most flags.
