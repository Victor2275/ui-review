# /ui-review: screens.json

The session writes `<run>/screens.json` in preflight. `scripts/capture.mjs` reads it and shoots every screen × theme
× width. Run `node --test <skill folder>/scripts/` if you change the script.

```json
{
  "baseURL": "http://localhost:5173",
  "widths": [375, 1280],
  "theme": { "localStorageKey": "theme", "values": { "light": "light", "dark": "dark" } },
  "waitGone": ["[aria-busy='true']", ".skeleton"],
  "devices": {
    "newcomer": { "localStorage": {} },
    "regular": {
      "start": "/login",
      "setup": [
        { "fill": { "label": "Email" }, "value": "demo@example.com" },
        { "fill": { "label": "Password" }, "value": "demo-password" },
        { "click": { "role": "button", "name": "/sign in/i" } },
        { "waitForURL": "**/home" }
      ],
      "localStorage": { "onboardingDone": "true" }
    }
  },
  "screens": [
    { "name": "landing", "path": "/", "owner": "newcomer", "themes": ["light", "dark"] },
    {
      "name": "new-project-dialog",
      "path": "/home",
      "device": "regular",
      "owner": "power-user",
      "steps": [{ "click": { "role": "button", "name": "New project" } }, { "waitFor": { "role": "dialog" } }]
    },
    { "name": "phone-menu", "path": "/home", "device": "regular", "owner": "scale-user", "only": 375 }
  ]
}
```

## Fields

| Field | Required | Meaning |
|---|---|---|
| `baseURL` | yes | The app, running locally. Never production. `--base` on the command line overrides it. |
| `widths` | no | Viewport widths. Default `[375, 1280]`. Heights follow: 812 for a phone, 1024 up to 1024 wide, 800 above. |
| `theme` | no | Every shot emulates `prefers-color-scheme`. If the app keeps its own theme setting, give the `localStorageKey` and the value for each theme. |
| `waitGone` | no | Selectors that mean "still loading" (a skeleton, a spinner). Each shot waits up to 15 s for them to go. |
| `stretchCss` | no | CSS that lets the app's scroll container out for the page shot. Leave it out: the script finds the container itself. Use it only if page shots come out one window tall. |
| `devices` | no | Named device states. `newcomer` needs no entry: a fresh, signed-out browser. |
| `devices.<n>.start` | no | Where `setup` starts. Default `/`. |
| `devices.<n>.setup` | no | Steps run once, before any shot (sign in, accept the welcome, seed). The cookies, storage and, where Playwright supports it, IndexedDB are saved and loaded into every shot of that device. |
| `devices.<n>.localStorage` | no | Keys set before any page script runs, on every shot of that device ("seen the welcome", feature flags). |
| `screens[].name` | yes | Lowercase, hyphens, unique. |
| `screens[].path` | yes | Starts with `/`. |
| `screens[].owner` | yes | `newcomer`, `side-door`, `power-user` or `scale-user`. |
| `screens[].device` | no | Default `newcomer`. |
| `screens[].themes` | no | Default `["light"]`. Add `dark` where the screen is used at night or the app defaults to dark. |
| `screens[].only` | no | A single width, for a screen that exists at one width only. |
| `screens[].steps` | no | Steps from `path` to the state worth photographing. |

## Steps

Each step is one object. A **locator** is one of `{ "role": "button", "name": "Save" }`, `{ "text": "…" }`,
`{ "label": "…" }`, `{ "placeholder": "…" }`, `{ "testId": "…" }` or `{ "css": "…" }`. Add `"exact": true` for an
exact match. A string written `"/like this/i"` is a regular expression. The first match is used.

| Step | Does |
|---|---|
| `{ "goto": "/path" }` | Navigates. |
| `{ "click": locator }` | Clicks. |
| `{ "fill": locator, "value": "…" }` | Types into a field. |
| `{ "select": locator, "value": "…" }` | Picks an option. |
| `{ "check": locator }` | Ticks a box. |
| `{ "hover": locator }` | Hovers. |
| `{ "press": "Escape" }` | Presses a key. |
| `{ "waitFor": locator }` | Waits for it to appear. |
| `{ "waitForURL": "**/home" }` | Waits for the address (a glob or a `/regex/`). |
| `{ "wait": 500 }` | Waits that many milliseconds. Prefer `waitFor`. |

Any step takes `"timeout"` in milliseconds (default 15 000). A failed step is recorded in the shot's `facts.json`
as `error`, a fold shot of where it got stuck is kept, and the run goes on.

## What it writes

`<out>/<owner>__<screen>__<theme>__w<width>__fold.png`, `…__page.png`, `…__text.txt`, `…__facts.json`, the saved
device states in `<out>/_devices/` (they can hold session cookies: never publish that folder), and
`<out>/_summary.txt`.
