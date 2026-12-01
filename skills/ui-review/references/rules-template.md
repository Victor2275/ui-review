# UI review: rules

<!--
Session: build <run>/RULES.md from this template at the start of every run. Derive it from the project, don't copy
it from an earlier run: a stale rule makes the Provocateur's labels wrong.

1. Read the project's instruction files (CLAUDE.md, AGENTS.md, CONTRIBUTING.md, .cursorrules and the like), its
   design reference (a DESIGN.md, a style guide, design docs) and any product or planning document that states
   decisions. Take every rule they state that touches the interface: product decisions (what the product must stay),
   platform and layout (widths, targets, themes), behaviour (errors, loading, confirmations, motion), components, the
   look (colour, type, materials). Number them R1, R2, … and cite the source of each.
2. If the project states no rule for one of these, add it as a baseline and cite it as "baseline (not stated by the
   project)": text contrast at least 4.5:1; every layout works at 375 px with no sideways scroll; repeated touch
   targets at least 44 px; everything reachable by keyboard with a visible focus; motion respects
   prefers-reduced-motion.
3. Where two sources disagree on the look, the design reference wins over general instructions. Note the conflict in
   one line under the table.
4. Write the "intended look" from the design reference in at most 25 lines. With no design reference, describe the
   look the code and the screenshots show, and say that's what you did. Reviewers judge proposals against it, and
   newcomers never read the sources.
5. Number the rules once and never renumber them mid-run. The Provocateur's labels cite them.
-->

*Run {run} · derived from {the sources} as of `{short sha}`*

## Hard rules

| # | Rule | Source |
|---|---|---|
| R1 | {rule} | {file · section} |
| R2 | … | … |

{One line per conflict between sources, and which side this run follows.}

## The intended look
{≤ 25 lines: the reference world, palette roles, type roles, the materials and their single uses, the navigation
model, density. Concrete enough that a reviewer could tell whether a proposal fits.}
