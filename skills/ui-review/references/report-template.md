# UI review {run}: what to change and why

<!--
Session: save as <run>/REPORT.md. Every claim traces to a ledger F-ID, a proposal P-ID or a reviewer file.
The reader is the owner, deciding what to build next. Lead with the plan, not the method.
-->

*{date} · branch `{branch}` @ `{sha}` · mode: {light | standard | extreme} · report page: {artifact link}*

<!--
Sections by mode:
- standard: everything below except the two mode blocks.
- --light: "The short version", then the LIGHT block in place of "The plan" and "Needs your ruling", then Keep list
  through the end. One checking round, so the verdict tables have one column.
- --ai_check: the header line, the AI_CHECK block, "AI tells", "Excluded findings". Nothing else.
- --extreme: "The short version", then the EXTREME block, then "The plan" (grouped by phase, rule breaks included and
  labelled), then Keep list through the end. No "Needs your ruling".
-->

<!-- LIGHT -->
## Major flaws
*Verified blockers and majors whose fix isn't small. Named here, not planned.*

### 1. {flaw name}
- **What's wrong:** {the finding, who it fails and when} · {F-IDs}
- **Evidence:** {the best screenshot}
- **Size of the fix:** {M / L}, touching {screens}

## Small fixes
*Cost S, no structural change, within the rules. Grouped by screen, ranked within each group.*

| # | Screen | Fix | Fixes | Severity | Verdicts |
|---|---|---|---|---|---|
<!-- /LIGHT -->

<!-- AI_CHECK -->
<!-- --ai_check runs use this block, then "AI tells" and "Excluded findings" below, and nothing else. -->
## The verdict
**{READS AS HAND-MADE | SOME TELLS | READS AS AI-MADE}.** {n} of 36 common flags found ({n} strong, {n} moderate,
{n} faint). {Two or three sentences: what gives it away most, and what already reads as made on purpose.}

## Fixes, in order
| # | Fix | Clears | Strength | Screens | Cost |
|---|---|---|---|---|---|
*"Clears" lists the flags (A-numbers) and the AI-IDs.*

## The checklist
| Flag | Status | Evidence | AI-ID |
|---|---|---|---|
*Corrections the session made to the checker's marks are noted under the table.*
<!-- /AI_CHECK -->

<!-- EXTREME -->
## The direction
*{D-n}: {name}. Chosen in round 1 over {other directions}, by {Borda points per direction}.*

{One paragraph: what the interface becomes, the reference world, the navigation model, the look.}

| Direction | Borda (round 1) | Fixes blockers | Breaks | Why it won or lost |
|---|---|---|---|---|

## What the overhaul gives up
| Rule or keep item | What changes | Which proposals | What it buys |
|---|---|---|---|
<!-- /EXTREME -->

## The short version
{5–8 sentences: what the reviewers agree is wrong, what the plan changes, and the single biggest win.}

## The plan
*Ranked by the reviewers' final rankings (Borda count across the five round-3 top-10 lists). A tie is shown as a
tie, never broken by guesswork. At most 20 proposals. Rule-breaking proposals are not here; see the next section.*

### 1. P-{id}: {name}
- **Change:** {what changes, on which screens and widths}
- **Why:** {the user problem, citing F-IDs and the evidence filename that shows it best}
- **Raised by:** {personas} · **Severity addressed:** {highest}
- **How the reviewers voted:** {table: persona × round 1/2/3 verdict}
- **What changed across rounds:** {the amendments that earned the votes}
- **Cost:** {S/M/L} · **Keep-list risk:** {none, or K-n and its mitigation}

{repeat}

## Needs your ruling: proposals that break a rule
*Each one survived three rounds on its merits but breaks a project rule. They are not in the plan until you rule.*

| P-ID | Breaks | What the break buys | Reviewer support (round 3) | Origin |
|---|---|---|---|---|

## AI tells
*From the AI Checker, prompted once and verified by the session. Verdict: {READS AS HAND-MADE | SOME TELLS | READS AS
AI-MADE}.*

| AI-ID | Category | Tell | Strength | Evidence | Fix | Became |
|---|---|---|---|---|---|---|
*"Became" is the P-ID the fix turned into, or "—".*

**What reads as hand-made:** {the checker's list, one line each: build on these.}

## Keep list
*What the Keeper established must survive, and which proposals were amended to protect it.*

| K-ID | What works | Fragile because | Protected by |
|---|---|---|---|

## Dropped
*One line each: proposals that didn't survive, and who stopped them.*

## Excluded findings
{count} findings were capture or data artifacts and were removed before round 1 closed:

| Reviewer ID | Claimed | Why it's an artifact |
|---|---|---|

## Open questions
{Anything the reviewers couldn't settle and the owner must: a disputed priority, a finding nobody could verify.}

## How this review ran
- **Capture:** {n} screen states, {widths}, {themes}. Capture problems found and fixed first: {list or none}.
- **Reviewers (Sonnet):**
  - Newcomer and Side Door: live walkthroughs, one after the other;
  - Power User and Scale User: the screenshot set, plus {n} live checks the session ran;
  - Keeper: every screen;
  - Provocateur: the verified ledger.
- **Rounds:** findings → verification ({n} raised, {n} verified, {n} artifacts) → provocations ({n}, {n} rule-breaking)
  → three checking rounds ({n} → {n} → {n} proposals).
- **Files:** `BRIEF.md`, `RULES.md`, `round-1/`, `ledger.md`, `provocations.md`, `proposals-v1..3.md`, `check-1..3/`.
