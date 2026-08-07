---
name: validate-cv
description: Validate a CV against the six layout rules — page fill with breathing room at the bottom of every sheet, section separation, print-safe page size, the 3x2 contact header with every contact on one unbroken line, employment entries with a separate stack line, and a precise violation report. Use when asked to "validate the CV", "check my CV", "review the CV layout", "does the CV still fit", or after editing any cv.data.ts / CV component.
argument-hint: "[v1 | v2 | v3 | all]"
---

# Validate a CV

Three CVs, one document written for three readers. Each is a stack of fixed
794x1123px sheets — the screen _is_ the PDF — so validation is arithmetic on a
known box, not an opinion about whitespace.

| CV               | Route           | Component                                                    | Data                                                              |
| ---------------- | --------------- | ------------------------------------------------------------ | ----------------------------------------------------------------- |
| v1 "Complete"    | `/career/CV`    | `src/app/career/CV/page.tsx` + `src/components/career/cv/**` | `cv/experience/experience.data.ts`, `cv/skills/skills.data.ts`, … |
| v2 "Full_Stack"  | `/career/CV-v2` | `career/cv-v2/cv-v2.component.tsx`                           | `career/cv-v2/cv.data.ts`                                         |
| v3 "AI_Engineer" | `/career/CV-v3` | `career/cv-v3/cv-v3.component.tsx`                           | `career/cv-v3/cv.data.ts`                                         |

No argument means validate all three.

## The one rule

**The page box is fixed; only what prints inside it is negotiable.** Every fix
this skill recommends moves a `layout` knob (`sheetBreakAfter`,
`roleBulletLimit`, a per-project `bulletLimit`, `cvBulletLimit`,
`showSideProject`) or edits prose — never `SHEET_WIDTH_PX`/`SHEET_HEIGHT_PX`,
never `@page`, never the sheet padding, and never a font size as the first
resort. Facts are not deleted from the data to make a page fit; they stay in the
file and a limit decides how many print.

And never propose new content purely to fill space. An underfilled sheet is
fixed by promoting bullets that already exist (raise a limit, move a role
forward with `sheetBreakAfter`), not by inventing achievements.

## Rule 1 — every page is full, nothing overflows, nothing touches the edge

`Sheet` is `overflow-hidden` (`cv-sheet.component.tsx`), so **overflow is
silently clipped, not paged**. A sheet that runs 200px long looks fine in the
component and loses two bullets in the PDF. This is the failure mode worth
hunting; the data files record past measurements in comments
(`sheet one 95%`, `sheet one 99%`) precisely because it is invisible otherwise.

You cannot open a browser (`CLAUDE.md`). Estimate instead:

**Usable box** = sheet minus its own padding (the sheet's `className`):

| CV  | Padding                 | Usable box (w x h) |
| --- | ----------------------- | ------------------ |
| v1  | `p-6` = 24px            | 746 x 1075         |
| v2  | `px-12 py-10` = 48/40px | 698 x 1043         |
| v3  | `px-[42px] py-[34px]`   | 710 x 1055         |

**Per text block**: `chars-per-line ≈ usable-width / (0.5 x font-size-px)`, then
`height = ceil(chars / chars-per-line) x font-size x line-height`, plus the
block's `mt-*`/`space-y-*` in px. Subtract indents from the width before
dividing: v2 bullets sit at `pl-7` (role) + `pl-[17px]` (list) = 45px; v3
bullets at `pl-[15px]`, plus 10px more inside a `RoleProject`'s `border-l pl-2.5`.

Sum the sheet's blocks and take the **bottom gap** — the empty strip between
the last block and the bottom of the usable box:

```
bottom gap = usable height - content height
fill %     = content height / usable height
```

In a two-column CV (v1's `Columns`) the sheet is as tall as its **taller
column**, so measure both and take the max. The shorter column's own gap is
not a violation — uneven column bottoms are what two columns look like — but
report it when it exceeds ~200px, because that is space a section could move
into.

| Bottom gap | Fill   | Verdict                                                                     |
| ---------- | ------ | --------------------------------------------------------------------------- |
| > 160px    | < 85%  | Underfilled — rule 1 violation                                              |
| 24–160px   | 85–98% | Pass                                                                        |
| < 24px     | > 98%  | **Violation: no bottom padding.** Content sits flush against the paper edge |
| negative   | > 100% | Violation — clipped. Report the overshoot in px                             |

The last two bands are the point of this rule and the reason it is not simply
"fill the page". A sheet measured at 99% has no margin for error: the sheet's
own `py` padding is the only white space left under the final line, the block
reads as jammed into the corner on paper, and one font substitution or one
added word pushes it into the `overflow-hidden` clip. **Aim for a bottom gap
of roughly one blank line to a third of the sheet padding** — enough that the
eye sees the page end deliberately.

The estimate is ±5%, so a gap under ~50px is _"too close to call — run it
yourself"_, not a verdict, and so is anything landing in 95–105%. The author's
own check is
`npm run cv:pdf` (renders all three through headless Chrome into
`public/files/cv/`). **Do not run it** — it starts the dev server and a
browser. Hand over the command and say what to look at.

Also count sheets: two `<Sheet>` elements per CV today. A third one, or a
`sheetBreakAfter` that leaves sheet two empty-ish, is an unnecessary page.

## Rule 2 — sections visually separated and consistent

Each CV has exactly one section-heading component; every section must go
through it and no section may style itself.

- v1: `Content` (`cv/content-block/content-block.component.tsx`).
- v2: `SectionLabel` — accent bar, uppercase heading, hairline rule.
- v3: `SectionTitle` — 2px indigo top border above the heading.

Check, in the component file:

1. Every `<section>` renders its heading through that component — no bare
   `<h2>`, no one-off border.
2. Section top margins are one value throughout a CV (v2 `mt-5`/`mt-6`,
   v3 `mt-3`/`mt-4`). A single `mt-8` among `mt-3`s is a violation even though
   it looks deliberate.
3. Sheet two's continuation heading exists and names itself as one
   ("Experience (continued)"), so a section split across the paper edge still
   reads as one section.
4. Entries inside a section carry `cv-entry` (globals.css gives it
   `break-inside: avoid` in print). A role or project block without it can be
   split mid-entry by the printer.

## Rule 3 — print-safe dimensions

Fail the CV if the diff touches any of: `SHEET_WIDTH_PX`, `SHEET_HEIGHT_PX`,
`sheetPageRule`, the `h-[1123px] w-[794px]` on `Sheet`, or `preferCSSPageSize`
/ `margin` in `scripts/generate-cv-pdfs.mjs`. The sheet size and the `@page`
box must stay equal and unchanged — that equality is what makes one sheet one
page.

Sheet padding is per-CV and technically free, but treat a padding change as a
last resort and say so in the report: it moves every measurement above.

## Rule 4 — contact header: three columns, two items each, one line per contact

Six contacts, `grid-cols-3`, two per column. The reference implementation is
`cv/base-info/base-info.tsx` (v1) — three `min-w-0` columns of two
`ContactLink`s. `min-w-0` matters: the profile URLs are long and without it the
row pushes past the paper edge.

Violations to look for:

- A `flex flex-wrap` row of contacts (v2's `<address><ul>`) or a single
  pipe-joined paragraph (v3's header) — both are wrap order, not columns, and
  reflow differently at print scale.
- A contact count that is not exactly six.
- **Any availability or market-claim line**: "Available for UK opportunities",
  "Available for US opportunities", "Open to relocation", "Available for
  UK/US contract work". v3 has a dedicated `cvData.availability` string rendered
  under the contacts — that is the canonical instance of this violation. Fix by
  deleting the field and its `<p>`, not by rewording it.

Fix shape for v2/v3, keeping every value selectable text and DOM order intact:

```tsx
<ul className="grid grid-cols-3 gap-x-6 gap-y-1">
  {cvData.contacts.map((c) => (
    <li key={c.label} className="min-w-0 whitespace-nowrap">
      …
    </li>
  ))}
</ul>
```

Grid fills row-wise, so order the six contacts so each _column_ pairs sensibly
(email/phone, github/linkedin, site/location reading across the two rows).

### 4a — every contact occupies exactly one line

A contact that wraps is a violation, always. This is unacceptable:

```
linkedin.com/in/Eugene-
Perminov
```

A broken URL reads as two half-values, an ATS parser can take the fragment as
the whole field, and the header stops looking like a grid. There is no
acceptable second line: not at a hyphen, not at a slash, not at an `@`. Nor may
a value be truncated to fit — an ellipsised profile URL is a dead link on paper.

Two things must both hold, and both are checkable without a browser.

**1. The markup cannot wrap.** Every contact's text span carries
`whitespace-nowrap`. Flag on sight:

- `break-words`, `break-all`, `wrap-anywhere` or `hyphens-auto` on a contact
  label — v1's `ContactLink` (`cv/base-info/contacts.tsx`) has
  `<span className="min-w-0 break-words">{text}</span>`, and that
  `break-words` is the canonical instance of this violation. `min-w-0` stays
  (it protects the paper edge); `break-words` goes and `whitespace-nowrap`
  replaces it.
- `truncate` / `text-ellipsis` / `overflow-hidden` on a contact — hiding
  characters is not fitting them.

**2. The label fits its column.** `whitespace-nowrap` alone only converts a
wrap into a silent overflow into the neighbouring column, so measure the budget
before declaring it fixed:

```
column width = (usable width - gap-x x 2) / 3
text width   = column width - icon width - icon gap    (0 if no icon)
budget chars ≈ text width / (0.5 x font-size-px)
```

| CV  | Usable w | gap-x        | Column | Icon+gap | Font             | Budget        |
| --- | -------- | ------------ | ------ | -------- | ---------------- | ------------- |
| v1  | 746      | `gap-x-8` 32 | ~227   | ~19      | 14px (`text-sm`) | **~29 chars** |
| v2  | 698      | `gap-x-6` 24 | ~217   | ~19      | 13px             | **~30 chars** |
| v3  | 710      | `gap-x-6` 24 | ~221   | none     | 11px             | **~40 chars** |

Then count the characters of every rendered `label` / `text`. Today's values:

| Contact                           | Chars |
| --------------------------------- | ----- |
| `linkedin.com/in/Eugene-Perminov` | 31    |
| `github.com/PerminovEugene`       | 25    |
| `perminov.eugene@gmail.com`       | 25    |
| `dev.to/evgeniiperminov`          | 22    |
| `evgeniiperminov.dev`             | 19    |
| `+372-5368-5244`                  | 14    |

The LinkedIn label is over budget in v1 and v2 — that is why it is the one that
breaks. Anything within ~2 chars of the budget counts as over: the estimate is
±5% and a proportional font's real width varies with the glyphs.

**Fix an over-budget contact by shortening the visible label, never the
`href`.** The link target stays the full canonical URL; only the text shrinks:

| Instead of                        | Print                    | Chars     |
| --------------------------------- | ------------------------ | --------- |
| `linkedin.com/in/Eugene-Perminov` | `in/Eugene-Perminov`     | 18        |
| `github.com/PerminovEugene`       | `PerminovEugene`         | 14        |
| `dev.to/evgeniiperminov`          | `dev.to/evgeniiperminov` | 22 (fits) |

Dropping the domain is safe here because the icon already names the service and
the `href` still carries it for anyone clicking. Shrinking the font or widening
the column is not the fix — the font size is a last resort per **the one rule**,
and the column width is fixed by the paper.

Report an over-budget contact with both numbers, e.g. _"`linkedin.com/in/Eugene-Perminov`
is 31 chars against a ~30-char column in v2 — wraps to a second line."_

## Rule 5 — employment entries

Every entry — role, and every product block under a role — must carry, in this
order:

1. Company, position, dates (v2 `CvPeriod` renders real `<time>` elements;
   v3 a plain `period` string; v1 `startDate`/`endDate`).
2. Achievement bullets.
3. **A separate stack line after the bullets.**

The stack line is a distinct rendered element, not technologies mixed into the
achievement sentences. v3's `RoleProject` is the model:

```tsx
<p className="mt-1 text-[10.5px] leading-snug text-slate-600">
  <span className="font-bold text-slate-900">Stack:</span> {project.stack}
</p>
```

Current state, so you know what you are looking at:

- **v3** — `stack?: string` exists on `CvRoleProject` only, and only Embeddorium
  sets it. Company-level roles (`CvExperience`) have no stack field at all.
- **v2** — no stack field anywhere; `CvExperience`/`CvRoleProject` end at
  `bullets`.
- **v1** — `Experience.stack` is `UsedTechnology[]`, but
  `experience.component.tsx` never renders it; it feeds `/career/tech-stack`.

So rule 5 fails for most entries in all three CVs. Report it per entry, and
recommend the fix as: add `stack` to the entry type, render one line after
`<Bullets>`, and pull the technologies **out** of any bullet that currently
names them in passing. Then re-run rule 1 — a stack line is 1–2 lines per entry
and will change the fill number.

For v1 the stack already exists as data: derive the line from
`experience.stack` (`Technologies` values joined with `, `) rather than typing
strings a second time.

## Rule 6 — the report

Report only violations, most severe first (clipped overflow > wrapped or
truncated contact > missing stack > header shape > spacing inconsistency). Per
violation:

```
Rule 1 — page utilization | CV v3, sheet 1
  Estimated fill 108% (~1140px of 1055px usable, bottom gap -85px). The
  experience section runs past the paper edge; the last bullet of "Katana
  Cloud Inventory" is clipped in the PDF.
  Fix: cv-v3/cv.data.ts, layout.roleBulletLimit 4 -> 3 (~-60px), or move
  Katana to sheet two with sheetBreakAfter 2 -> 1.
```

Always: the rule, the CV and sheet, the section or the named job entry, the
measurement, and one concrete edit with the file and the value to change.
Every fix must respect **the one rule** above. If nothing is wrong, say the CV
passes all six and give each sheet's fill percentage **and bottom gap in px** —
the gap is the number that says whether the page ends deliberately, and in a
two-column CV name which column it was measured on.

State the estimate as an estimate. Never write "verified" for anything that
needed a render.

## Verify

Per `CLAUDE.md`: read the code, then typecheck and lint. No dev server, no
browser, no screenshots — if the report hinges on a measurement you cannot make,
say so and let the author run `npm run cv:pdf`.

```bash
npx tsc --noEmit
npm run lint
```

Run these after applying any fix, and again if the fix touched a shared type
(`Experience`, `CvExperience`, `CvRoleProject`) — those are used by
`/career/tech-stack` and the projects page too.
