# ui-review

A Claude Code plugin that audits a web app's interface with a panel of AI reviewers and ends with a report page you
can share: a clickable mock of the app with the fixes applied, diagrams of what was found, the screenshots that
prove it, and before/after pairs of the changes.

```
/ui-review                      a ranked plan of changes, within your project's rules
/ui-review --light              small fixes to make now, and the major flaws named
/ui-review --extreme            a full UI overhaul: nothing is off limits
/ui-review --ai_check           only check the 36 common signs that a site was made by AI, and how to fix them
/ui-review checkout feels slow  any mode takes a focus note
```

## Install

In Claude Code:

```
/plugin marketplace add Victor2275/ui-review
/plugin install ui-review@ui-review
```

Restart Claude Code so the agents load. If another skill in a project is also called `ui-review`, call this one as
`/ui-review:ui-review`.

**Needs:** Node 18 or later, and a web app you can run locally. The skill checks for the
[Playwright MCP server](https://github.com/microsoft/playwright-mcp) and adds it if it's missing (you'll be asked to
reload once). If your project has no Playwright, it installs one under `~/.cache/ui-review`, never into your project.

## How it works

1. **Preflight.** It reads your project to learn what the product is and what its core task is, starts the app
   locally, and sets up two devices: a newcomer (signed out, empty) and a regular user (signed in, with realistic
   data, from your seed scripts or a test account; it asks if there's neither). It writes the screen list and a set
   of personas fitted to your product.
2. **Capture.** Every screen at phone and desktop width, in light and dark where it matters. Each shot comes with
   its visible text and the facts that stop a picture being misread: failed requests, console errors, broken images
   and sideways overflow. The session checks the shots before any reviewer sees them.
3. **Findings.** Seven reviewers on Sonnet:

   | Reviewer | Who | Sees the app |
   |---|---|---|
   | Newcomer | Has never seen it, comes in the front door | Walks it live in a browser |
   | Side Door | Has never seen it, arrives through a link | Walks it live in a browser |
   | Power User | Months in, does the core task in a hurry | Screenshots, plus live checks |
   | Scale User | Months in, lots of data; owns navigation | Screenshots, plus live checks |
   | Keeper | Defends what already works | Every screenshot |
   | Provocateur | Radical fixes, may break your rules, always labelled | The verified findings |
   | AI Checker | Prompted once: the tells that the product was made by AI, and how to fix each | Every screenshot, the copy, the source |

4. **Verification.** The session checks every finding against the screenshot, the live app or the source. Capture
   glitches are thrown out, with the reason.
5. **Checking rounds.** Proposals go back to every reviewer for a verdict (adopt, amend, reject) and are revised
   between rounds. The standard review runs three rounds and ranks the plan by Borda count over each reviewer's
   top 10.
6. **The report page.** A published page (or a local folder if your setup can't publish). It opens on a **clickable
   mock of the fixed app**: tap through the changed screens, scroll each one, try the changed interactions, flip any
   screen to Before to see today's version, and turn on pins that explain each change. Below it: how the review ran,
   where the problems are, each newcomer's walk scored for confusion step by step, the plan as before/after pairs,
   the verdicts, the AI tells with their fixes, and the keep list. A markdown record sits next to it.

| | `--light` | standard | `--extreme` |
|---|---|---|---|
| Asks for | Small fixes, major flaws named | A ranked plan within the rules | A full UI overhaul |
| Reviewers | 4 | 7 | 7 |
| Checking rounds | 1 | 3 | 3, the first choosing between 2–3 whole directions |
| Your project's rules | A fix that breaks one is out | A break waits for your ruling | Breaks go in the plan, labelled |
| Agent turns | about 9 | about 25 | about 29 |

A standard or extreme run is big: many agent turns, a lot of them reading images. Use `--light` for a quick pass,
or `--ai_check` for one reviewer that checks the 36 common AI flags (`skills/ui-review/references/ai-flags.md`): it
marks each found or not, ranks the fixes, and publishes a short report with a verdict and the evidence.

## What it writes into your project

- `docs/ui-review/<date>/` (or `ui-review/<date>/` with no `docs/` folder): the brief, rules, personas, every
  reviewer's reply word for word, the findings ledger, each round of proposals, `REPORT.md` and the report page.
- `.ui-review-shots/<date>/`: the screenshots. Added to `.gitignore` if it isn't already. Its `_devices/` folder can
  hold session cookies from the regular device: don't commit or publish it.

It never changes your app's code, and it never runs against production.

## Files

```
.claude-plugin/   plugin.json, marketplace.json
agents/           the seven reviewers (uir-*)
skills/ui-review/
  SKILL.md        the session's instructions
  references/     formats, modes, templates, the report page and prototype specs, the screens.json format
  scripts/        capture.mjs (the screenshot set), lib.mjs and its tests, reset-newcomer.js
```

Run the script's tests with `node --test skills/ui-review/scripts/`.
