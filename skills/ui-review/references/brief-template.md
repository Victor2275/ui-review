# UI review: shared brief

<!--
Session: fill every {placeholder}, delete these comments, and save the result as <run>/BRIEF.md.
BRIEF.md is what a newcomer may know. Keep design rules, the design document and planning documents out of it.
They go in RULES.md, which newcomers get only from the first checking round.
-->

*Run {run} · {date} · branch `{branch}` @ `{short sha}`*

## The product
{One paragraph: what the product is, who it's for, and its core task, the thing a user comes back to do. Plain words,
as a friend would describe it. No design language.}

## Why this review is happening
{One paragraph: what the owner wants to learn. Include the focus note from the /ui-review arguments if one was given.}

**Mode: {light | standard | extreme}.** {One line: light = "small fixes to make now, and the major flaws named";
standard = "a ranked plan of changes"; extreme = "a full UI overhaul: what should this interface be?"}

## The two devices
- **Newcomer**: signed out, nothing saved, never visited.
- **Regular**: {what it is: the account, how much data, where it came from}.

## What in the data is not the app's fault
{One line each. Placeholder values, made-up records, stand-in images, a local server missing a third-party service,
anything a reviewer might blame the interface for that comes from the review setup. Judge how the UI presents it,
not the fact of it.}
- **Console noise to ignore:** {known development-only messages, or "none"}.

## Screenshots
Folder: `{absolute path to .ui-review-shots/<run>/}`

Filename: `<owner>__<screen>__<theme>__<width>__<kind>`
- **owner**: the reviewer who owns the screen (`newcomer`, `side-door`, `power-user`, `scale-user`).
- **width**: `w375` (phone) or `w1280` (desktop){, plus any other widths screens.json lists}.
- **kind**:
  - `fold.png`: the first screen a person sees;
  - `page.png`: the whole page, capped at 3200 px;
  - `text.txt`: the visible text;
  - `facts.json`: failed requests, console errors, broken images, sideways overflow.

How to read the shots:
- **The fold shot is the truth about chrome.** In page shots, anything pinned to the window (a sidebar, a tab bar, a
  floating button) stops short or lands mid-page, because the page was let out to its full height. Wide horizontal
  rows can run past the right edge in a page shot. Check the fold shot before you file either.
- **{The default theme}** is the default. {Which screens were also shot in the other theme, and why.}

Screens captured:
```
{paste the manifest: owner — screen — path — device — themes}
```

## Capture check
{One line per problem the session found and fixed before this brief went out, or "None found."}

## Live walking (Newcomer and Side Door)
The app runs at `{base URL}`, locally. Your browser has been reset to a newcomer device at 375×812. Your start URL is
in your task. {Anything a walker needs to sign up: "any email works", "codes are printed in the server log, ask the
session", or "sign-up isn't available in this setup".}

## Formats and personas
- Formats: `{absolute path to references/formats.md}`
- Personas: `{absolute path to <run>/PERSONAS.md}`
