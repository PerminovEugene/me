/**
 * The shape of the Learning section. Everything the pages render — the nav
 * rows, the columns, the filters — is derived from these types and from
 * `learning.data.ts`; no page hard-codes a title or a category.
 */

/**
 * What the thing is. Also the second navigation level under Learning: one
 * medium, one route, one page.
 */
export enum Medium {
  Book = "book",
  Course = "course",
  Article = "article",
  Video = "video",
}

/**
 * Where an item stands. A learning item behaves like a process — it is
 * queued, it runs, and it either exits cleanly or gets killed. `Dropped` is
 * a first-class outcome on purpose: without it the log would be a shelf of
 * trophies rather than an honest record of what I actually did.
 */
export enum Status {
  Running = "running",
  Done = "done",
  Dropped = "dropped",
  Queued = "queued",
}

/**
 * What the thing is in. Part of the source rather than a topic: "Estonian" as
 * a language here means the material is written in it, not that it is about
 * it — the Estonian course happens to be both, and the tag carries the second
 * half.
 */
export enum Language {
  English = "english",
  Estonian = "estonian",
}

export type LearningItem = {
  title: string;
  medium: Medium;
  status: Status;
  /** Who made it — author, instructor, school, channel. */
  source?: string;
  /** What it is written or spoken in. */
  language: Language;
  /** Where it lives, if it is public. */
  link?: string;
  /** "September 2025". Absent while an item is still queued. */
  startDate?: string;
  /** Absent while an item is running. */
  endDate?: string;
  /**
   * The track this serves, by id. Absent means it serves nothing but itself —
   * plenty gets read with no skill at the end of it.
   */
  track?: string;
  tags: string[];
  /**
   * How far in, for anything that comes in parts — a lecture series, a course
   * with modules, a book read by chapter. "Running" says a thing is open;
   * this says whether it was opened yesterday or is nearly finished.
   */
  progress?: { done: number; total: number };
  /** One line: why it is on the list, or what came out of it. */
  note?: string;
};

/**
 * A named pursuit — the "I am learning X" part, as opposed to the individual
 * things being read or watched. It carries a name and nothing else: its dates
 * and its progress are derived from the items that point at it, so nothing
 * about a track is typed in twice.
 */
export type LearningTrack = {
  id: string;
  title: string;
};

export type MediumConfig = {
  /** URL segment, and the `path` the nav row matches on. */
  slug: string;
  /** The nav row, the page heading and the sitemap entry — one name, everywhere. */
  label: string;
  /** The value printed in the log's MEDIUM column. */
  column: string;
  /** What you do with this medium: "1/9 watched", "3/12 read". */
  progressVerb: string;
  /** Sits under the heading of that medium's page. */
  blurb: string;
};
