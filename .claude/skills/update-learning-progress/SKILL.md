---
name: update-learning-progress
description: Move an existing Learning item forward — bump the parts done, start a queued item, finish it, or drop it. Use when told "I watched two more lectures", "I'm on chapter 5", "update my progress", "I finished that book", "I started the course", or "I gave up on X".
argument-hint: "[item title] [what changed]"
---

# Update learning progress

Editing one entry in `src/components/learning/learning.data.ts`. Nothing else —
every readout on `/learning` is derived.

For adding a *new* item, a track, a language or a medium, use the
`add-learning-item` skill instead. `src/components/learning/SPEC.md` is the
feature contract behind both.

## Find the item first

Match on `title` in `learningItems`. Titles are long and the author will refer
to a short form ("the Karpathy course", "DDIA"), so grep for a distinctive word
rather than the whole string, and **confirm you have the right entry before
editing** — several items share tags and a medium.

If nothing matches, the item is not in the log yet. Say so and offer to add it;
do not invent an entry to update.

## The four moves

### 1. Bump the parts done

```ts
progress: { done: 3, total: 10 },
```

Change `done` only. This is the whole edit — no date, no status, nothing else.

Constraints nothing in the code enforces:

- **`done` must not exceed `total`.** `11/10 watched` renders happily and is
  wrong. If the author has gone past the total, the total was wrong — fix it too
  and say you did.
- `done === total` **does not** finish the item. See move 3.
- `progress` only belongs on things that come in parts — a lecture series, a
  modular course, a book read by chapter. Do not add it to an item that has none
  just to show movement; `Running` already says the thing is open.

The line renders on the item's meta row as `3/10 watched`, with the count in
full contrast and the verb from that medium's `progressVerb` — `read` for books
and articles, `done` for courses, `watched` for videos. You do not write the
verb; picking the medium picked it.

Anything with more than one part also draws a meter after the count — one cell
per part, filled to `done` (`progressMeter` in `learning.lib.ts`). It is
derived, so a bump moves it on its own; `total: 1` draws nothing.

If the total changed (a course added a module), edit `total` in the same change.

### 2. Start a queued item

```ts
status: Status.Running,
startDate: "August 2026",
```

`startDate` is `"Month YYYY"`, full month name, optionally with a day in front
(`"3 August 2026"`). It is genuinely optional even while running — an item with
no start date simply prints no `started:` line. Add it when the author names a
date; do not guess one, and do not invent a day when only a month was given.

Add `progress: { done: 0, total: N }` only if the thing has parts and the total
is known.

### 3. Finish it

```ts
status: Status.Done,
endDate: "August 2026",
```

Both, together. A `Done` item without an `endDate` sorts by its start date
instead (`recencyOf`, falling back to `-Infinity` when it has neither), prints
no `ended:` line at all — a finished thing with no end date reads as one nobody
bothered to close.

Then decide about the `progress` field. The SPEC does not rule on this, so it is
a judgement call: **default to removing it** once the item is `Done` — `done`
already says the thing was finished, and `10/10 watched` beside it says it
twice. Keep it only when the total is itself interesting, and mention which way
you went.

A `Running` item sitting at `9/9` is the state to watch for: the page prints a
finished count next to a running rule, which reads as a contradiction. If the
author's update takes `done` to `total`, ask whether it is finished rather than
silently leaving it running.

### 4. Drop it

```ts
status: Status.Dropped,
endDate: "August 2026",
note: "Nothing I was building needed it, so none of it stuck.",
```

Do not delete the entry. `Dropped` is first-class per SPEC §2 — the log is a
record of what happened, not a shelf of trophies — and **the `note` is the point
of the status**: one honest line about why it did not stick. If the author gave
a reason, use their words; if they did not, ask for one rather than writing a
bland placeholder.

Leave `progress` where it is here. How far in it got before being abandoned is
exactly the useful part.

## What updates itself

Do not go looking for these — they are all derived, and there is no second place
to keep them in sync:

| Readout | Derived from |
| --- | --- |
| Status counts above the log | `countByStatus` — statuses only |
| Row order | `sortItems` — status rank, then `endDate ?? startDate` |
| The `started:` / `ended:` lines | `spanOf` — the two date fields, formatted |
| Track totals and `since` | `trackStats` — the items pointing at the track |
| Tag chips | `tagsOf` |

A progress bump alone touches **none** of them: `progress` is read in exactly
one place, the row's meta line. A status or date change touches all of them, and
still requires no other edit.

## Verify

Per `CLAUDE.md`: read the code, then typecheck and lint. No dev server, no
browser.

```bash
npx tsc --noEmit
npm run lint
```

Then re-read the entry and confirm:

- `done <= total`;
- status and dates still pair correctly — `Queued` has no dates, `Running` has
  **no** `endDate`, `Done`/`Dropped` have one;
- a `Dropped` item has a real `note`;
- you changed one entry, not two.
