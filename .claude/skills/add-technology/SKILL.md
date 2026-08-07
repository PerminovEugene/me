---
name: add-technology
description: Add a technology (or a whole technology category) to the site's stack — the Technologies enum, its category mapping, the experience entries that give it months, and the CV skill boxes. Use when asked to "add X to my stack", "add a technology", "add a new tech category", or when a new tool shows up in a job/pet project and has to appear on /career/tech-stack.
argument-hint: "[technology name] [where it was used]"
---

# Add a technology

The stack is one enum plus one exhaustive map, and everything on
`/career/tech-stack` — the chips, the groups, the ordering, the month totals, the
timeline strip — is derived from it. Nothing about a technology is typed in twice
except its category, and TypeScript enforces that.

## The one rule

**A technology with no `stack` entry in `experience.data.ts` is a claim with no
evidence.** Adding the enum member alone produces a chip that:

- reports `Total · X` = `-` and draws no timeline (0 months, no spans),
- sorts to the back of its group (groups sort by months descending), and
- still increments the `{n} technologies I have shipped with` line on the page,
  which counts `Object.values(Technologies).length`.

So the enum edit and the experience edit are one change, not two. If it was never
used anywhere, it does not go in the enum.

## Files

| File                                                         | What it holds                                                |
| ------------------------------------------------------------ | ------------------------------------------------------------ |
| `src/components/career/cv/experience/technologies.ts`        | `Technologies` enum, `TechType` enum, `technologyToType` map |
| `src/components/career/cv/experience/experience.data.ts`     | Which stint used it — the source of every month counted      |
| `src/components/career/stack-list/tech-stack.component.tsx`  | `techTypeColors` (categories only), chart, chips             |
| `src/components/career/cv/skills/skills.data.ts`             | The CV v1 skill box — optional, curated                      |
| `src/components/career/cv-v2/cv.data.ts`, `cv-v3/cv.data.ts` | CV v2/v3 skill lines — **plain strings, not the enum**       |

## Steps

### 1. Add the enum member

In `technologies.ts`, inside the comment block for its category. The blocks
mirror `TechType` and the order inside a block does not matter — the page sorts
by months.

```ts
  // Applied AI
  ...
  ContextEngineering = "Context Engineering",
```

- **Key**: PascalCase, no dots or spaces (`NextJs`, `NodeJs`, `GRPC`).
- **Value**: exactly the label rendered on the site and in the CV skill box.
  Spell out an acronym the way a recruiter searches for it — the file already
  does this (`"Retrieval-Augmented Generation (RAG)"`, `"Model Context Protocol (MCP)"`).

### 2. Map it to a category

Same file, in `technologyToType`, under the matching comment block:

```ts
  [Technologies.ContextEngineering]: TechType.AppliedAI,
```

`technologyToType` is typed `{ [key in Technologies]: TechType }`, so a missing
entry is a compile error, not a silent gap. That is the check — do not skip
`tsc` and assume.

### 3. Give it months

In `experience.data.ts`, add `{ technology: Technologies.X }` to the `stack` of
every stint that actually used it.

Reusable bundles live at the top of the file — `principles`, `appliedAi`,
`retrievalCore`, `retrievalRanking`, `aiTools`. If the technology belongs to
_every_ build that spreads a bundle, add it to the bundle; if it belongs to some,
name it in those entries. Do not do both "to be safe": within one stint a
technology is counted once regardless (both `technologyMonths` and `collectStack`
dedupe through a `Set`), but a bundle that overclaims is wrong on the page.

Months come from the stint's own `months` field (computed by `calculateMonths`
from `startDate`/`endDate`), summed across every stint that names the technology,
split into `commercial` / `pet projects` by `experience.type`. Nested `items`
(merged company entries) are walked too, so a technology named on a sub-role
counts.

### 4. Only if it needs a new category

1. Add the member to `TechType` — the value is the group heading text.
2. Add a colour in `techTypeColors` in `tech-stack.component.tsx`. That map is
   `Record<TechType, string>`, so TS will demand it. Pick a Tailwind
   `text-<hue>-300` not already in the map — the hue is the group's identity and
   two groups sharing one defeats the grouping.
3. `GROUP_ORDER` needs nothing: it pins the three AI buckets first and derives
   the rest from `Object.values(TechType)`. Only edit it to promote a new
   category above the non-AI ones deliberately.

### 5. Optional — surface it on a CV

The CVs are curated, not generated; they do **not** update themselves.

- `skills.data.ts` (CV v1) imports the enum. It is a two-element array — one
  entry per printed page — and it is full of commented-out technologies. Those
  comments are the fit budget: the sheet is fixed at 794×1123px, so **comment
  entries out, never delete them.** Adding a line here may push the page; if the
  CV must stay on its sheets, swap rather than append.
- `cv-v2/cv.data.ts` and `cv-v3/cv.data.ts` carry `skills` as `·`-joined
  strings and per-entry `stack: string[]`, independent of the enum. Edit the
  string; it will not typecheck against `Technologies`, so spell it correctly by
  hand.

## Removing or renaming

Removal is not deletion. The file's own convention is to comment the member out
in **both** places at once — see `// Elasticsearch` in the enum and
`// [Technologies.Elasticsearch]` in the map. Leaving one of the two live is a
compile error; leaving a `stack` reference to a commented member is also a
compile error, so remove those first.

Renaming the _value_ changes the label everywhere (chips, chart title, CV skill
box) and needs no other edit. Renaming the _key_ touches every `stack` reference.

## Verify

Per `CLAUDE.md`: read the code, then typecheck and lint. Never start the dev
server or open a browser.

```bash
npx tsc --noEmit
npm run lint
```

Then confirm by reading, not by running:

- the member appears in `Technologies` **and** `technologyToType`;
- at least one `stack` in `experience.data.ts` names it;
- if a category was added, `techTypeColors` has a fresh hue for it.

If visual confirmation of the chart matters, say so and let the author run the
app.
