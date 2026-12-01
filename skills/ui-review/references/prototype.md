# /ui-review: the prototype

Screenshots and paired mocks show a change; the prototype lets the reader **use** it. It's a clickable, scrollable
mock of the app with the plan applied, embedded in the report page. It doesn't need to be the whole app or work for
real. It needs enough that a reader can move through the changed screens the way a user would, scroll each one to the
bottom, and flip any screen back to how it looks today.

## What it is

Two pieces inside the published page folder:

- **`page/app.html`**: the mock app on its own. A self-contained HTML file (inline CSS and JS, images from
  `page/img/`) that renders the app *after* the plan, one screen at a time, and can show any screen *before* as well.
  It works opened on its own and inside the report.
- **The "Try the changes" section of `page/index.html`**: a toolbar, and a device frame holding
  `<iframe src="app.html" title="Mock of {app} with the plan applied">`. The frame is the device, so the app's own media
  queries respond to it just as they would on a phone or a desktop.

## Which screens

- **Standard:** every screen the plan's visible proposals change (at most the top 8 proposals' screens), plus the
  screens needed to move between them, which are usually the home or list screen and the navigation shell.
- **`--light`:** the five screens with the most small fixes, plus the screens that connect them.
- **`--extreme`:** the chosen direction's key screens, enough to walk the core task from start to end in the new
  interface. Its navigation is the "after" side of the navigation map.
- At most **12 screens**. Leave out the rest of the app. A navigation control that leads to a screen you didn't build
  goes to a small "Not in this mock" screen that names the screen and offers a way back.

## What works in it

1. **Navigation.** The after-state's real navigation: the tab bar or top bar, back controls, whole-card links, menu
   items. Each screen is a `<section data-screen="{name}">`. A small router shows one at a time, reads and writes a
   plain `#{name}` hash (ASCII letters, digits and hyphens only), and keeps a history stack so back works.
2. **Scrolling.** Every screen is built full length, not just the fold, with the same content as the capture's
   `page.png`. Chrome the app pins (a tab bar, a docked action, a header) stays pinned while the screen scrolls.
3. **The interactions the plan is about.** Where a proposal changes behaviour (a sheet that opens, a control that
   moves, a step-through, an undo toast, an empty state that appears after a delete), build that interaction with a
   few lines of JS so the reader can trigger it. Nothing else needs to work.
4. **Controls that aren't wired** show a small note, "Not built in this mock", for about 1.5 s. Never let a press do
   nothing, and never fake a result (no pretend saving, no invented confirmation).
5. **Before / After.** In "Before", each screen shows the capture's `page.png` for the frame's width, at full width
   and scrollable, so the reader scrolls today's screen in the same frame. A screen the plan adds says "New screen:
   there's no before". Switching keeps the current screen and scroll position as far as possible. The strip says
   "Before: a screenshot, so it scrolls but doesn't click", and that pinned chrome sits where the page shot left it.
6. **Show changes.** A toggle that outlines each changed element in the after-state and puts a numbered pin on it.
   Tapping a pin opens a small card with the P-ID, the proposal's name, one line of why and the F-IDs it fixes, and a
   "Read in the report" button that tells the parent page to scroll to that proposal's card.
7. **Phone and desktop.** The report's toolbar switches the frame between 375×812 and 1280×800. The desktop frame is
   scaled down with a CSS `transform` to fit the column, never squeezed. Build the desktop layout for every screen
   whose desktop layout the plan changes. Elsewhere, the phone layout centred in the desktop frame is acceptable if
   that's what the app does today.

## The toolbar (in `index.html`, above the frame)

A screen picker (every screen in the mock, by name), Phone / Desktop, Before / After, Show changes, and "Open on its
own" (a plain link to `app.html`). The parent and the app talk with `postMessage`, and both check `event.source` and
the message's shape:
- parent → app: `{ type: 'go', screen }`, `{ type: 'mode', value: 'before' | 'after' }`, `{ type: 'pins', on }`;
- app → parent: `{ type: 'screen', name }` on every navigation, so the picker follows; `{ type: 'proposal', id }`
  from a pin card.

Every before/after pair elsewhere on the page gets a **Try it** button. It scrolls to the frame and sends `go`,
`mode: after` and `pins: true` for that pair's screen.

## How to build it

- **Look:** the after-state in the app's own look, from the project's design reference and its design tokens. Copy
  the custom properties you need into `app.html`. Load the app's fonts from Google Fonts if they're there; if the app
  self-hosts them, copy the font files into `page/` and load them by relative path; otherwise use the closest Google
  Font and say so in the strip. The default theme only, unless a proposal is about the other. In `--extreme`, the
  chosen direction's look.
- **Content:** real content only, from the capture's `__text.txt` and the regular device's data: the same titles,
  numbers, dates and names as the before shot. Never invent data the app doesn't have.
- **Photos:** remote images don't load on a published page. Use an image the app serves from its own files if there
  is one, copied into `page/img/`. Otherwise draw a flat block in the photo's dominant tone, at the photo's size, with
  its alt text in small type. Never hotlink.
- **Before images:** copy each prototype screen's `page.png` at both widths into `page/img/before/`.
- **Size:** plain HTML and CSS per screen, one script of about 150 lines for the router, the modes, the pins and the
  few interactions. Write the file screen by screen with edits rather than all at once.
- **Mark it:** a slim strip across the top of `app.html` says "Mock: {mode}. Not the real app." The strip stays
  inside the app and isn't part of any screen.
- It must stay clear of the rules in `RULES.md` that the plan keeps (44 px targets, 375 px with no sideways scroll, contrast),
  because the reader is judging the plan by it. A `RULE-BREAK` proposal shown in it wears its label on its pin.

## Check it before publishing

Serve the page folder and, in the Playwright browser:
1. Open `app.html` on its own at 375×812. From the first screen, reach every screen **through the interface**, scroll
   each one to the bottom, and open each built interaction. Every control leads somewhere or shows the note. No
   console errors, no sideways scroll.
2. Repeat at 1280×800 for the screens with a desktop layout.
3. Open `index.html`. Check that the frame shows the app, that every toolbar control works, that the picker follows
   navigation, that a pin's "Read in the report" scrolls the parent, and that every "Try it" button lands on the
   right screen.
4. Flip Before / After on every screen and check that each before image is the right screen at the right width.

If a published copy of the page ever shows an empty frame, inline the app into `index.html` as a fallback:
scope its styles under one class, swap its media queries for container queries on the frame, and say so in
`REPORT.md`.
