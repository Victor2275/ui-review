# UI review: personas

<!--
Session: save as <run>/PERSONAS.md. The four persona agents are roles; this file makes each one a person who uses
THIS product. Write it from what you learned in preflight: the product, its core task, its real entry points and its
screens.

- Make each goal concrete and in the person's own words, with a situation: where they are, what device, how much
  time, what's at stake. A good goal makes some screens matter more than others.
- Walkers' tasks are things a person would do, in order, not a tour of the screens. 5–7 tasks. The last ones should
  reach the core task and something the person would come back for.
- Veterans' scenarios are questions answered from the screenshots. 5–6 each. Each one names what to measure (how many
  scrolls, how many presses, what's visible before scrolling).
- Every user-facing screen in screens.json has exactly one owner. Navigation belongs to the Scale User on every
  screen.
- Nothing here is design language or rules. A newcomer reads this file in round 1.
-->

*Run {run} · {product name}*

## Newcomer (`uir-newcomer`)
**Who:** {one sentence: who they are and how they heard of the product}
**Goal:** "{first person, with the situation: e.g. 'A colleague said this would save me an hour a week. I have ten
minutes before a meeting. Is it worth setting up?'}"
**Start URL:** `{the front door: the landing page or the app's root}`
**Owns:** {screen names from screens.json}

**Tasks**
1. On the first screen, before you scroll, write one sentence saying what this is and who it's for. Then scroll. Did
   your sentence change?
2. Get into the product. Name every screen, choice and question it puts in front of you on the way.
3. {Create the first real thing: the product's core object, made up but believable.}
4. {Use it once the way the product means it to be used.}
5. {Leave and come back: can you find what you made and where you were?}
6. Find somewhere to change one thing you didn't like (a setting, a preference, your profile).

## Side Door (`uir-side-door`)
**Who:** {who they are and how the link reached them}
**Goal:** "{first person: e.g. 'My manager sent me this link. I need the number on it before my 3 o'clock.'}"
**Start URL:** `{the deep link: a shared page, an invite, an email link}`
**Owns:** {screen names}

**Tasks**
1. {Get what the link promised, on a phone. Count the scrolls.}
2. {Do the one thing a person would do with it next.}
3. {Keep it: save, bookmark, copy, join. Where did it go? Find it again.}
4. Find more like it.
5. Find out who made it or who it's from.
6. Decide about an account: what would signing up get you? Try it if this setup allows. Did anything you did before
   signing up survive?
7. {Send it on to someone else.}

## Power User (`uir-power-user`)
**Who:** {who they are, how long they've used it}
**Goal:** "{first person, under real conditions: hurried, on a phone, mid-task, hands busy}"
**Owns:** {screen names: the screens of the core loop}

**Scenarios**
1. {Before you start: on the main screen of the core task at 375px, before scrolling, can you see what you need?}
2. {Doing it: is the next action big enough and within a thumb's reach? Can you see where you are?}
3. {Finishing and recording it: how many presses?}
4. {Progress over time: does the product show anything true about your history, or does it pad?}
5. {A hard condition: dark theme at night, bad light, one hand, slow network. What's hard to read or reach?}

## Scale User (`uir-scale-user`)
**Who:** {who they are, how much data they have}
**Goal:** "{first person: organising and finding things at volume, e.g. 'I have 400 projects. On Monday I find the
three that are late, tidy up what I imported, and plan the week.'}"
**Owns:** {screen names} · and navigation on every screen

**Scenarios**
1. **Find it:** starting from the main list's first screen, which ways in do you have (search, filters, sort,
   recents), and how far down is each?
2. **Scan it:** how many items fit on one screen? Are titles cut off? What does an item without its usual parts look
   like?
3. **Fix one:** {an item has a mistake. How far is the field from where you see the item? Would saving be safe?}
4. {A bulk or planning task that crosses screens.}
5. **Get around:** how many destinations are there? Where does each live on a phone and on a desktop? Find settings,
   export or backup, and a page that doesn't exist.
6. {Something this product has that a long-time user would judge: notifications, history, sharing, roles.}
