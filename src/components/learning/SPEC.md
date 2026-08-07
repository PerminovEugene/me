# Learning — feature spec

A root-level section of the site: what I am working through right now, and what
I already finished. Lives at `/learning`, with one page per medium underneath.

Everything on the page is rendered from `learning.data.ts`. No page, nav row or
sitemap entry hard-codes a title, a slug or a category.

---

## 1. What the section answers

Three questions, in this order of importance:

1. **What is he learning right now?** — the running items, and the named
   pursuits they serve.
2. **What has he actually finished?** — the archive, including the things he
   gave up on.
3. **Anything on a given subject?** — tags, searchable.

Not everything on the list serves a skill. Reading a history book for its own
sake is still learning, and the model has to hold that without pretending it
was career development. That is why a track is optional rather than required.

---

## 2. Data model

Types live in `learning.types.ts`; the content lives in `learning.data.ts`.

### `LearningItem`

One book, course, article or video.

| Field       | Required | Notes                                                                                                                                                                                                                                                                                                      |
| ----------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`     | yes      | What the thing is called.                                                                                                                                                                                                                                                                                  |
| `medium`    | yes      | `Medium.Book \| Course \| Article \| Video`. Decides which medium page it appears on.                                                                                                                                                                                                                      |
| `status`    | yes      | See below.                                                                                                                                                                                                                                                                                                 |
| `source`    | no       | Who made it — author, instructor, school, channel.                                                                                                                                                                                                                                                         |
| `language`  | yes      | `Language.English \| Estonian`. What the material is _in_, not what it is about. Printed on the source line, but only where the list holds more than one — see §5.                                                                                                                                         |
| `link`      | no       | Where it lives, if public. Turns the title into an outbound link with a `↗`.                                                                                                                                                                                                                               |
| `startDate` | no       | `"September 2025"` — the same `Month YYYY` format the CV and the tech-stack chart use — with an optional leading day, `"3 September 2025"`, for anything started on a day worth recording. Absent while queued.                                                                                            |
| `endDate`   | no       | Same format. Absent while running.                                                                                                                                                                                                                                                                         |
| `track`     | no       | A `LearningTrack.id`. Absent means it serves nothing but itself.                                                                                                                                                                                                                                           |
| `tags`      | yes      | Free-form strings, lowercase. The filter chips are built from these.                                                                                                                                                                                                                                       |
| `progress`  | no       | `{ done, total }` for anything that comes in parts — a lecture series, a modular course, a book read by chapter. Renders as `1/9 watched` beside the source, verb from `MediumConfig.progressVerb`, followed by the meter (see §5) once `total > 1`. `running` says a thing is open; this says how far in. |
| `note`      | no       | One line: why it is on the list, or what came out of it.                                                                                                                                                                                                                                                   |

### `Status`

A learning item behaves like a process, and the four states are the ones a
process has:

- `Running` — started, not finished. The only state that gets the amber rule.
- `Queued` — on the list, not started. No dates.
- `Done` — finished.
- `Dropped` — abandoned. **Kept deliberately.** Without it the log is a shelf of
  trophies rather than a record of what actually happened, and the note field is
  where the honest part goes ("nothing I was building needed it, so none of it
  stuck").

### `LearningTrack`

A named pursuit — the "I am learning X" part, as opposed to the individual
things being read.

| Field   | Notes                               |
| ------- | ----------------------------------- |
| `id`    | Referenced by `LearningItem.track`. |
| `title` | Rendered as the pane title.         |

A track is **a name and nothing else**. It carries no dates, no counts and no
prose: the numbers are derived from the items pointing at it (`trackStats`), and
a sentence about what "finished" would mean is a promise the log cannot check.
The items are the evidence; the track only groups them.

### `MediumConfig`

`mediaOrder` fixes the order; `mediaConfig` describes each one.

| Field          | Used for                                                     |
| -------------- | ------------------------------------------------------------ |
| `slug`         | URL segment, and the `path` the nav row matches on.          |
| `label`        | Nav row, page heading, sitemap. One name for the whole flow. |
| `column`       | The value printed in the log's MEDIUM column.                |
| `progressVerb` | Completes an item's `progress`: `read`, `done`, `watched`.   |
| `blurb`        | Sits under that page's heading; also its meta description.   |

---

## 3. Derived data

Nothing below is typed into the config. All of it lives in `learning.lib.ts`.

- **`learningRoutes`** — one route per medium, `{ medium, slug, label, column, blurb, link }`.
  Feeds the nav sub-header, `generateStaticParams`, and the sitemap.
- **`spanOf(item)`** — `{ started, ended }`, either `null` when there is nothing
  to print. The DATES column prints one labelled line per date the item actually
  has: `started: 3 Sep 2025`, then `ended: 2 Nov 2025`. An item with neither
  prints a single `—`.
  - **Not a range.** An arrow needs both ends to mean anything, and most of the
    log has one end at most, so `"— → now"` was a range pretending to be a fact.
  - **No elapsed time.** The column carried a `· 5 mo` count and it was noise —
    the dates are the fact, and how long ago that was is the reader's arithmetic
    to do or ignore.
- **`progressMeter(progress)`** — `{ cells, filled }`, or `null` for anything
  with fewer than two parts. One cell per part up to 24; past that the cells
  become a proportion rather than a count, so a forty-lecture series does not
  draw forty hairlines. Any `done > 0` lights at least one cell.
- **`sortItems`** — status rank first (`running → queued → done → dropped`),
  then most recent first within each group, keyed on `endDate ?? startDate`.
- **`countByStatus`** — the readout above the log. Statuses with a count of zero
  are omitted rather than printed as `0`.
- **`tagsOf`** — every tag in scope, most-used first, alphabetical on ties.
- **`trackStats(id)`** — `{ total, running, since }`, where `since` is the
  earliest start date of the track's items.

---

## 4. Routes and navigation

| Route                | Renders                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| `/learning`          | Tracks, then the full log. The **Search** row in the nav.                                      |
| `/learning/[medium]` | The log, filtered to one medium. Statically generated from `mediaOrder`; an unknown slug 404s. |

**The navigation is the medium filter.** Picking Books is the same act as
picking a branch of the tree, so the log itself carries no medium control —
that would be the same filter offered twice. The medium rows are generated
from `learningRoutes`, so they cannot drift from the routes.

Above them sits **Search**, pointing at `/learning` — the full log, no medium
applied. It is a row rather than an implicit landing state because a reader who
picks Books otherwise has no way back to the unfiltered list. It owns the empty
path segment (`/learning` has nothing at level 2), so it reads as selected
exactly when no medium does.

Wiring outside the feature folder:

- `src/routing/routing.tsx` — `routes.learning`. Deliberately does **not**
  enumerate the four media; those come from `mediaConfig`.
- `src/components/header/config.ts` — the root row, between Career and Blog. The
  order reads as a narrative: what I have done, what I am doing, what I have
  written.
- `src/components/status-bar/status-bar.component.tsx` — the section hint.
- `src/app/page.tsx` — nothing. The home page neither lists the section in its
  site map nor carries a `learning:` fact; the section is reached from the
  navigation only.
- `src/app/sitemap.ts` — `/learning` plus one entry per medium.

---

## 5. The log

### Shape

A k9s-style resource list — the site is a TUI, and a list of processes is what
a TUI shows. Columns: `status · title · medium · dates`.

```
STATUS    TITLE                              MEDIUM   DATES
▍running  Settle in Estonia                  course   started: 6 Apr 2026
          Integratsiooni Sihtasutus │ estonian
          #estonian #language
 queued   Neural Networks: Zero to Hero ↗    video    —
          Andrej Karpathy │ english │ 0/10 watched ░░░░░░░░░░
          #llm #ai #transformer
```

- **The amber left rule marks what is running.** Amber already means "you are
  here" everywhere on the site, and a running item is exactly that. Running rows
  also take `bg-pane-2`; everything else is transparent with a hover fill.
- **`dropped` sinks its title to `text-muted`.** It is still on the page, just
  not competing with the things that worked.
- **The MEDIUM column disappears when every visible item shares one medium** —
  on `/learning/books` it would print the same word down the page. The nav
  already said which slice you are in.
- **The language disappears the same way.** It sits on the source line — it is
  part of what the source _is_ — and is printed only where the list in scope
  holds more than one, so `/learning/videos` never repeats "english" down the
  page. Scope is the whole list, not what survives the filter, so the line does
  not appear and vanish while you type.
- **Progress in parts is drawn as well as counted.** Anything with more than
  one part carries a meter after its `1/9 watched` count: one cell per part,
  the same character-cell strip the tech-stack chart is built from, so how far
  in a thing is reads without arithmetic. Filled cells are amber while the item
  runs (matching its left rule), `--muted` once it is dropped and `--fg`
  otherwise; empty cells are `--rule`. The meter is `aria-hidden` — the count
  beside it already says the same thing in words.
- **Columns only exist from `lg`.** Below that, status/medium/dates collapse into
  a single meta line above the title, separated by `│`. Implemented with
  `lg:contents` on the meta wrapper so the same DOM serves both layouts and the
  reading order stays right on a phone.

Explicitly **not** a second month strip. The tech-stack chart already owns that
instrument; a second timeline would read as the same chart twice.

### Filters

| Control | Semantics                                                                                                                                                                                                                                                                                       |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Search  | Substring match over title, source, language, note, medium, status, track title and tags. `Escape` clears.                                                                                                                                                                                      |
| Tags    | **AND** — narrowing is what a reader wants once they have picked one. A chip that would empty the log is `disabled`, so the UI never hands back a blank page. Chips are built from everything in scope, not from what survives the current filter, so the row keeps its shape while you narrow. |
| Tracks  | Single-select, index page only. A medium page is already a slice; a track on top of it would be a filter of a filter.                                                                                                                                                                           |

Tags also appear on each row as `#tag` and toggle the same filter. The row is
never a link as a whole — the title is, when it has one — so the tag buttons
never end up nested inside an anchor.

### States

- **Filtered to nothing** — "Nothing on the list matches that filter." plus a
  **Show everything** button that clears all three controls at once.
- **Genuinely empty** (a medium with no items yet) — "Nothing here yet." No
  clear button, because there is nothing to clear.

---

## 6. How to edit

**Add an item** — append to `learningItems` in `learning.data.ts`. Order in the
array does not matter; the page sorts. Minimum viable entry:

```ts
{
  title: "Book title",
  medium: Medium.Book,
  status: Status.Running,
  language: Language.English,
  startDate: "August 2026",
  tags: ["topic"],
}
```

**Finish an item** — set `endDate` and flip `status` to `Status.Done`. The
`ended:` line, the row's order, the track's stats and the counts all follow.

**Add a track** — append to `tracks`, then point items at it with
`track: "<id>"`. A title is all it gets: no dates, no counts, no blurb.

**Add a language** — add the enum member to `Language`. The value is what the
log prints, so keep it lowercase like the rest of the chrome.

**Add a medium** — add the enum member, add it to `mediaOrder`, add its entry to
`mediaConfig`. That produces the route, the nav row, the page and the sitemap
entry. Nothing else needs touching.

---

## 7. Open items

- No item is `Dropped` right now, so that state renders nowhere on the page.
  The status is still first-class — see §2 — it just has nothing in it yet.
