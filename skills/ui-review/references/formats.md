# /ui-review: output formats

Every reviewer reads this file. Follow the format for your role and round exactly, because the session merges
reports by ID and by column. A report that drifts from the format gets sent back.

## IDs

| Who | Prefix | Example |
|---|---|---|
| Newcomer | `NC-` | NC-4 |
| Side Door | `SD-` | SD-2 |
| Power User | `PU-` | PU-7 |
| Scale User | `SU-` | SU-1 |
| Keeper (keep items) | `K-` | K-3 |
| Provocateur | `X-` | X-12 |
| AI Checker | `AI-` | AI-3 |
| Session ledger (merged findings) | `F-` | F-08 |
| Session proposals | `P-` | P-05 |

## Severity

- **blocker**: the person fails at their goal, loses data, or is misled about what is true.
- **major**: they get there, but with real friction, a wrong turn or an error.
- **minor**: polish. Noticeable, but it costs nothing.

## Evidence

Cite one of:
- a capture filename, such as `power-user__regular-dashboard__light__w375__fold.png`;
- a walkthrough step number, such as `step 3.2`;
- a screenshot you took live.

Quote on-screen text exactly. Before you blame the app for a blank, broken or erroring screen, read the capture's
`__facts.json`. If it lists a failed request, a broken image or a console error, name it in your evidence.

---

## Round 1: persona report (NC, SD, PU, SU)

```
# <Persona>, round 1

## Headline
3–5 sentences: your verdict on whether the app serves your goal.

## Walkthrough            (Newcomer and Side Door only)
| Step | Expected | Did | Happened | Confusion 0–3 | Evidence |

## Findings
| ID | Screen | Finding | Evidence | Severity | Suggested change |
Mark findings outside your screens with "(outside my area)", at most 3.

## Live checks            (Power User and Scale User only, at most 5)
LIVE-CHECK: <what to do> → <what to report>

## What I could not judge
Anything the shots or the walk couldn't show you.
```

## Round 1: Keeper report

```
# Keeper, round 1

## Headline
3–5 sentences.

## Keep list               (8–20 items, ranked by how much would be lost)
| ID | Screen | What works | Why it works (for whom, when) | Fragile because | Evidence |
```

## AI Checker report (one round only)

```
# AI Checker

## Headline
3–5 sentences, ending with one verdict: `READS AS HAND-MADE`, `SOME TELLS` or `READS AS AI-MADE`.

## Tells                    (at most 25, strongest first)
| ID | Flag | Category | Tell | Screens | Evidence | Strength | Why it reads as AI | Fix | Label |
- Flag: the checklist number in `ai-flags.md` (`A7`), or the next number after A36 for a tell the list misses.
- Category: look, copy, content, structure or code.
- Evidence: a capture filename, quoted copy from a `__text.txt`, or `file:line` for a code tell.
- Strength: `strong` (anyone would say "AI made this" on sight), `moderate` (a designer would notice), `faint`
  (only adds up with the others).
- Fix: what it becomes, concretely.
- Label: `WITHIN RULES`, or `RULE-BREAK: R<n> — <what the fix buys>` when a rule requires the tell.

## What reads as hand-made
| Screen | What | Why it's clearly deliberate | Evidence |

## Checklist               (--ai_check only: every flag, A1–A36, in order)
| Flag | Status | Evidence or where you looked | Tell |
- Status: `found`, `not found` or `can't tell` (say why: the screen wasn't captured, the source isn't readable).
- Tell: the AI-ID that covers a found flag.

## What I could not judge
```

## Provocation report (Provocateur)

```
# Provocateur: provocations

| ID | Answers | Idea | Why it might be right | Label |
"Answers" lists ledger IDs (F-…). "Label" is exactly `WITHIN RULES` or
`RULE-BREAK: R<n>[, R<m>] — <what the break buys>`.
```

In an `--extreme` run, add two or three directions after the table:

```
## Directions

### D-X1: <name>
- In one sentence: what this interface is.
- Reference world: the object, place or tool it borrows from, and why that fits the users.
- Navigation: the destinations, and how you move between them on a phone and on a desktop.
- Look: palette roles, type roles, materials, density. Concrete enough to draw.
- Each owner's screens: one line per persona on what happens to the screens they own (kept, merged, gone, new).
- Answers: the F-IDs it fixes, and any blocker it leaves open.
- Breaks: R-numbers, or WITHIN RULES.
- What it gives up: the keep items it loses.
- AI tells: which of the verified `strong` and `moderate` tells it removes, and which it keeps.
```

---

## Checking rounds: persona and Keeper verdicts

```
# <Persona>, checking round <n>

## Verdicts
| Proposal | Verdict | My findings it addresses | What it breaks for me | Amendment that would earn my ADOPT | Score 1–5 |
```

- **Verdict** is one of `ADOPT`, `AMEND`, `REJECT`, `ABSTAIN`.
  - `AMEND` must fill the Amendment column.
  - `REJECT` must say what in your goal it fails, not just that you dislike it.
  - `ABSTAIN` is only for a proposal that addresses none of your findings and touches none of your screens. You
    may not abstain on a proposal that addresses your findings.
- **My findings it addresses** gives each of your IDs with `fixed`, `partly` or `not`, for example
  `PU-2 fixed, PU-5 partly`.
- **What it breaks for me** is where the Keeper writes `HARMS K-n`.
- **Score** says how much the proposal moves your goal: 1 = nothing, 5 = transforms it. Leave it blank when you abstain.
- A proposal labelled `RULE-BREAK` gets judged on its merits like any other. The label is for the owner to rule on,
  not a reason for you to reject it.

```
## What changed my mind            (rounds 2 and 3)
For every verdict that differs from last round: the proposal, old → new, and which revision earned the change.
A verdict changes only because the proposal changed. Being asked again is not a reason to change it.
```

```
## My top 10                        (round 3 only)
1. P-… — one line: why this matters most for my goal.
…
Rank only proposals you ADOPTed or AMENDed. Fewer than 10 is fine.
```

## Light round (`--light` only, after the verdicts)

```
## Major flaws check
- Small after all: <flaw> — the small fix that would answer it.
- Missing: <your finding ID> — why it's a major flaw, not a small fix.
"None" is a fine answer.
```

## Directions vote (`--extreme` only, checking round 1, after the verdicts)

```
## Directions
| Direction | Rank (1 = best) | What it gets right for my goal | What it costs me |
Rank every direction. No ties.
```

## Checking rounds: Provocateur

```
# Provocateur, checking round <n>

## Wilder alternatives
| For proposal | Owner's objection | Alternative | Label |

## Too timid
P-…: why the safest-looking proposal undersells the fix, and what the braver version is.
```

---

## Session formats (for reference)

The session writes these. Reviewers read them in checking rounds.

**Ledger** (`ledger.md`)
```
| F-ID | Screens | Finding | Severity | Raised by | Evidence | Status |
Status: VERIFIED · UNVERIFIED (blocker kept for the record) — artifacts are listed in a separate section, not here.
```

**Proposals** (`proposals-v<n>.md`): one block per proposal
```
### P-05: <short name>
- Addresses: F-03, F-07
- Change: what moves, merges, goes or appears, on which screens, at which widths.
- Why: the user problem, in one or two sentences.
- Cost: S / M / L
- Rules: WITHIN RULES | RULE-BREAK: R4 — <what it buys>
- Origin: session | X-3 (adapted) | <persona amendment>
- Keep-list risk: none | K-2, mitigated by …
- Direction: D-2 | shared          (--extreme only)
```
In `--light`, every proposal is cost S, and the file ends with a `## Major flaws` list: one line each, with the
F-IDs, the severity and the likely size of the fix.
From v2 on, the file opens with a changelog: each proposal amended, merged, split or dropped, and whose verdict caused it.
