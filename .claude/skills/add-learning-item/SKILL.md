---
name: add-learning-item
description: Add or update an entry in the Learning log — a book, course, article or video at /learning, plus its track, tags, dates and progress. Use when asked to "add a book/course/video I'm reading", "log what I'm learning", "mark a learning item finished or dropped", or to add a new learning track, language or medium.
argument-hint: "[title] [medium] [status]"
---

# Add a learning item

`/learning` is entirely config-driven: the pages, the nav rows, the medium
routes, the sitemap entries, the filters and the counts are all derived from
`src/components/learning/learning.data.ts`. Adding an item is a one-file edit.

**Read `src/components/learning/SPEC.md` first.** It is the feature's contract —
§2 is the data model, §6 is the edit procedure, and it explains _why_ the fields
are shaped the way they are. This skill is the operational checklist on top of
it; where the two disagree, the SPEC wins.

## Files

| File                                        | When you touch it                                           |
| ------------------------------------------- | ----------------------------------------------------------- |
| `src/components/learning/learning.data.ts`  | Every item, track and medium config — usually the only edit |
| `src/components/learning/learning.types.ts` | Only for a new `Medium`, `Status` or `Language`             |
| `src/components/learning/SPEC.md`           | Update if you change the model or add a medium              |

Nothing else needs touching. Routes, nav rows, `generateStaticParams` and the
sitemap all come from `mediaConfig` via `learning.lib.ts`.

## Add an item

Append to `learningItems` in `learning.data.ts`. Array order is irrelevant —
`sortItems` ranks by status (`running → queued → done → dropped`) then by most
recent within each group. Keep the file grouped roughly by status anyway so it
stays readable.

```ts
{
  title: "Designing Data-Intensive Applications, 2nd edition",
  medium: Medium.Book,
  status: Status.Queued,
  source: "Martin Kleppmann, Chris Riccomini · 2026",
  language: Language.English,
  tags: ["distributed systems", "databases"],
}
```

Required: `title`, `medium`, `status`, `language`, `tags`. Everything else is
optional and absent rather than empty — there is no `""` or `null` in this file.

### Status decides which dates are allowed

| Status    | `startDate` | `endDate`  | Renders as                                          |
| --------- | ----------- | ---------- | --------------------------------------------------- |
| `Queued`  | absent      | absent     | `—` in the DATES column                             |
| `Running` | optional    | **absent** | `started: 3 Sep 2025`, amber left rule, `bg-pane-2` |
| `Done`    | yes         | yes        | `started: 3 Sep 2025` over `ended: 2 Nov 2025`      |
| `Dropped` | yes         | yes        | same, title sunk to `text-muted`                    |

A `Running` item with an `endDate` typechecks and renders wrong. Check the pair
every time you flip a status.

Dates are `"Month YYYY"` — full month name, the same format the CV and the
tech-stack chart use — with an optional day in front, `"3 September 2025"`, for
anything that happened on a day worth recording. The column prints one labelled
line per date and nothing else — never a range, never an elapsed-time count — so
a missing date is a line that is not there rather than a dash inside an arrow.

### The fields that carry judgement

- **`source`** — who made it: author, instructor, school, channel. The site's
  own style appends an edition or a term with `·` (`"Stanford Online · Autumn 2025"`).
- **`language`** — what the material _is in_, not what it is about. It prints
  only on lists holding more than one language, so it never repeats down a page.
- **`link`** — only if public. Turns the title into an outbound link with `↗`.
- **`progress`** — `{ done, total }`, only for things that come in parts. Prints
  as `1/9 watched`, verb from that medium's `progressVerb`, plus a cell meter
  once `total > 1`. `Running` says the thing is open; this says how far in.
- **`note`** — one line, and honest. On a `Dropped` item this is the whole point
  of keeping the status: why it did not stick.
- **`tags`** — lowercase, free-form, multi-word allowed (`"distributed systems"`).
  The filter chips are built from these, and tags AND together, so reuse existing
  tags instead of coining near-synonyms. Read the current tag vocabulary in the
  file before inventing one.

### `track` — the one reference nothing typechecks

`track?: string` is a plain string pointing at a `LearningTrack.id`. A typo
compiles, lints clean, and silently drops the item out of its track pane.
**Copy the id out of the `tracks` array; do not type it from memory.** Currently:
`"languages"`, `"ai-engineering"`.

Omit `track` when the thing serves nothing but itself — most of the log has no
track, and per the SPEC that is deliberate.

## Finish, drop, or update an item

**Use the `update-learning-progress` skill** — it covers starting, bumping,
finishing and dropping in detail. The short version:

- **Finished** — set `endDate`, flip `status` to `Status.Done`. The row order, the
  track stats, the status counts and every readout follow automatically.
- **Abandoned** — `Status.Dropped`, set `endDate`, and add a `note` saying why.
  Do not delete it; the SPEC keeps `Dropped` first-class so the log is a record
  rather than a trophy shelf. (§7 notes nothing is `Dropped` yet, so the first
  one will be the first render of that state — check it reads right.)
- **Progressed** — bump `progress.done` only. Leave everything else.

## Add a track

Append to `tracks`, then point items at it:

```ts
{ id: "systems-design", title: "Systems design" },
```

A track is **a name and nothing else** — no dates, no counts, no blurb. Its
numbers are derived from the items that reference it. Do not add fields to
`LearningTrack` to give a track a description; the SPEC rejects that explicitly.

A track with no items pointing at it renders an empty pane. Add the track and
its first item in the same change.

## Add a language

Add the member to `Language` in `learning.types.ts`. The value is what the log
prints, so keep it lowercase like the rest of the chrome:

```ts
Estonian = "estonian",
```

## Add a medium

Three edits, in this order:

1. `Medium` member in `learning.types.ts`.
2. Push it into `mediaOrder` — **this is the manual step.** `mediaConfig` is
   `Record<Medium, MediumConfig>` so TS forces the config, but `mediaOrder` is a
   plain array: a medium missing from it gets no route, no nav row and no
   sitemap entry, and nothing errors.
3. Its `mediaConfig` entry: `slug` (URL segment and nav match path), `label`
   (nav row, page heading, sitemap — one name everywhere), `column` (the MEDIUM
   column value), `progressVerb` (`read`/`done`/`watched`), `blurb` (sits under
   the heading and doubles as that page's meta description).

That produces the route, the nav row, the static page and the sitemap entry.
Then update `SPEC.md` §2 if the model changed.

## Verify

Per `CLAUDE.md`: read the code, then typecheck and lint. No dev server, no
browser, no screenshots.

```bash
npx tsc --noEmit
npm run lint
```

Then re-read the entry and confirm:

- status/date pairing matches the table above;
- `track` (if present) matches an existing `tracks[].id` character for character;
- tags are lowercase and reuse the existing vocabulary;
- a new medium is in `mediaOrder` as well as `mediaConfig`.

`TODO.md` still carries "replace placeholder entries in `learningItems` with the
real list" — if you are filling in real entries, tick that item off in the same
change.
