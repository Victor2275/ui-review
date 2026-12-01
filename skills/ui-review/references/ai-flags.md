# /ui-review: the common AI flags

The checklist the AI Checker works through. Each flag is a pattern that AI-built sites share because they're
averaged from the same examples. One flag on its own proves little; several together are what people notice. Cite
flags by number (`A7`) in the report.

A flag is **found** only with evidence: a capture filename, quoted copy from a `__text.txt`, or `file:line`.

## Look
| # | Flag |
|---|---|
| A1 | Decorative gradients, especially purple, blue and pink, on backgrounds, buttons or text |
| A2 | Glassmorphism: frosted, blurred or translucent panels and cards |
| A3 | Glows and coloured shadows around cards, buttons or images |
| A4 | A component library's defaults left untouched (its stock radius, greys, focus rings and spacing) |
| A5 | Every card identical: the same large rounded corner, the same soft shadow, the same padding |
| A6 | A centred hero with a pill badge above the headline ("New", "Introducing…") |
| A7 | A three- or four-up feature grid, each card with an icon in a tinted square |
| A8 | An icon in front of every heading, list item or button |
| A9 | Emoji used as icons or bullets |
| A10 | Sparkles or a magic wand marking anything "smart" |
| A11 | Generic imagery: 3D blobs, abstract waves, isometric people, obvious stock photos |
| A12 | One default sans (Inter, system-ui) for everything, with headings that differ only by size |
| A13 | Gradient text, or one word of the headline picked out in a different colour |
| A14 | Near-black dark mode with a single neon accent |
| A15 | Everything centred and symmetrical, with the same spacing everywhere and no rhythm |

## Copy
| # | Flag |
|---|---|
| A16 | Hype verbs: Unlock, Elevate, Supercharge, Empower, Revolutionise, Harness, Streamline, Transform |
| A17 | Filler adverbs: seamlessly, effortlessly, intuitively, instantly |
| A18 | Stock frames: "Whether you're X or Y", "It's not just X, it's Y", "Say goodbye to X", "X made simple" |
| A19 | Groups of three: three adjectives, three parallel clauses, three-bullet lists everywhere |
| A20 | Heavy em-dashes and exclamation marks |
| A21 | Headlines that promise a benefit without saying what the product is |
| A22 | The same generic call to action on every button ("Get started", "Learn more") |
| A23 | Every empty state the same cheerful pattern ("Nothing here yet! Start by…") |

## Content
| # | Flag |
|---|---|
| A24 | Placeholder people and companies: John Doe, Jane Smith, Acme, lorem ipsum |
| A25 | Round invented numbers: "10,000+ users", "99.9% uptime", "5× faster" |
| A26 | Testimonials, ratings or customer logos with no real source |
| A27 | Placeholder values shown as if they were real, or every item in a list the same length |

## Structure
| # | Flag |
|---|---|
| A28 | The landing template whether or not the product needs it: hero, logos, features, testimonials, pricing, FAQ, call to action |
| A29 | Footer and menu links to pages that don't exist, social icons that point to `#` |
| A30 | Scaffolded features: settings, toggles or pages that do nothing |
| A31 | Modals or toasts for things that need neither |

## Code and metadata
| # | Flag |
|---|---|
| A32 | A framework's default palette classes (`indigo-500`, `slate-*`, `zinc-*`) used instead of the project's own tokens |
| A33 | Generator output left as generated: stock component files, a template's README |
| A34 | Comments such as "// Add more as needed", "// TODO: implement", "// Example usage" |
| A35 | Unused variants, props and dead components |
| A36 | Default metadata: the framework's favicon, a stock `<title>` ("Vite + React"), a missing or generic preview image |
