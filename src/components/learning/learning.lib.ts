import { learningItems, mediaConfig, mediaOrder } from "./learning.data";
import { LearningItem, Medium, Status } from "./learning.types";

/**
 * One route per medium, built from the media config so a new medium never
 * needs a route, a nav row and a sitemap entry written out by hand.
 */
export const learningRoutes = mediaOrder.map((medium) => ({
  medium,
  ...mediaConfig[medium],
  link: `/learning/${mediaConfig[medium].slug}`,
}));

export const mediumBySlug = (slug: string) =>
  learningRoutes.find((route) => route.slug === slug);

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/**
 * `"September 2025"` — the CV's own date format — with an optional leading day
 * on top of it: `"3 September 2025"`. A book gets read over months and a
 * lecture gets watched on a Tuesday, so the day is there when it is known and
 * absent when it is not, rather than being invented as the 1st.
 */
const DATE = /^(?:(\d{1,2})\s+)?([A-Za-z]+)\s+(\d{4})$/;

const parseDate = (
  date?: string,
): { day: number | null; month: number; year: number } | null => {
  const match = date?.trim().match(DATE);

  if (!match) {
    return null;
  }

  const [, day, monthName, year] = match;
  const month = MONTHS.findIndex(
    (m) => m.toLowerCase() === monthName.slice(0, 3).toLowerCase(),
  );
  const parsedYear = parseInt(year, 10);

  if (month < 0 || Number.isNaN(parsedYear)) {
    return null;
  }

  return {
    day: day === undefined ? null : parseInt(day, 10),
    month,
    year: parsedYear,
  };
};

/** An absolute month number. Sorting and track stats count in months only. */
export const toMonthIndex = (date?: string): number | null => {
  const parsed = parseDate(date);

  return parsed === null ? null : parsed.year * 12 + parsed.month;
};

/** What the log prints: `"3 Aug 2026"`, or `"Aug 2026"` with no day recorded. */
export const formatDate = (date?: string): string | null => {
  const parsed = parseDate(date);

  if (parsed === null) {
    return null;
  }

  return [parsed.day, MONTHS[parsed.month], parsed.year]
    .filter((part) => part !== null)
    .join(" ");
};

export const formatMonth = (index: number) =>
  `${MONTHS[index % 12]} ${Math.floor(index / 12)}`;

/**
 * When it ran: two labelled dates, and nothing computed on top of them. Not a
 * range — an arrow needs both ends to mean anything, and most of the log has
 * one end at most — and no elapsed time either. The dates are the fact; how
 * long ago that was is the reader's arithmetic to do or ignore.
 *
 * A missing date is simply a line that is not printed.
 */
export const spanOf = (
  item: LearningItem,
): { started: string | null; ended: string | null } => ({
  started: formatDate(item.startDate),
  ended: formatDate(item.endDate),
});

/**
 * The widest a meter gets. Up to this many parts every cell *is* a part, so
 * the bar can be counted as well as read; past it the cells stop mapping one
 * to one and become a proportion, which keeps a hundred-lecture series from
 * drawing a hundred hairlines.
 */
const METER_CELLS = 24;

/**
 * The meter drawn beside a part-count, as cell counts. Only items that come in
 * more than one part get one: a 1/1 bar is a fact the row already carries.
 */
export const progressMeter = ({
  done,
  total,
}: {
  done: number;
  total: number;
}): { cells: number; filled: number } | null => {
  if (total < 2) {
    return null;
  }

  const cells = Math.min(total, METER_CELLS);
  const ratio = Math.min(Math.max(done, 0) / total, 1);

  return {
    cells,
    // Any progress at all lights a cell. Rounding a long series' first lecture
    // down to zero would draw an empty bar next to "1/40 watched".
    filled: Math.min(
      cells,
      Math.max(done > 0 ? 1 : 0, Math.round(ratio * cells)),
    ),
  };
};

/**
 * Reading order for the log: what is live, then what is next, then what is
 * behind me. Inside each group the most recent first.
 */
const statusRank: Record<Status, number> = {
  [Status.Running]: 0,
  [Status.Queued]: 1,
  [Status.Done]: 2,
  [Status.Dropped]: 3,
};

const recencyOf = (item: LearningItem) =>
  toMonthIndex(item.endDate) ?? toMonthIndex(item.startDate) ?? -Infinity;

export const sortItems = (items: LearningItem[]): LearningItem[] =>
  [...items].sort(
    (a, b) =>
      statusRank[a.status] - statusRank[b.status] ||
      recencyOf(b) - recencyOf(a),
  );

export const statusLabel: Record<Status, string> = {
  [Status.Running]: "running",
  [Status.Queued]: "queued",
  [Status.Done]: "done",
  [Status.Dropped]: "dropped",
};

/** The counts printed above the log — the same fact the rows carry, totalled. */
export const countByStatus = (items: LearningItem[]) =>
  (Object.values(Status) as Status[])
    .map((status) => ({
      status,
      count: items.filter((item) => item.status === status).length,
    }))
    .filter((entry) => entry.count > 0);

/**
 * Every tag in a set of items, the most-used first so the chips a reader is
 * most likely to want sit at the front of the row. Equal counts fall back to
 * alphabetical — arbitrary, but stable.
 */
export const tagsOf = (items: LearningItem[]): string[] => {
  const counts = new Map<string, number>();

  items.forEach((item) =>
    new Set(item.tags).forEach((tag) =>
      counts.set(tag, (counts.get(tag) ?? 0) + 1),
    ),
  );

  return [...counts.entries()]
    .sort(
      ([aTag, aCount], [bTag, bCount]) =>
        bCount - aCount || aTag.localeCompare(bTag),
    )
    .map(([tag]) => tag);
};

/**
 * A track's dates and progress are derived from the items pointing at it, so
 * a track is never a second place to keep the same date up to date.
 */
export const trackStats = (trackId: string, items: LearningItem[]) => {
  const own = items.filter((item) => item.track === trackId);
  const starts = own
    .map((item) => toMonthIndex(item.startDate))
    .filter((month): month is number => month !== null);

  return {
    total: own.length,
    running: own.filter((item) => item.status === Status.Running).length,
    since: starts.length > 0 ? formatMonth(Math.min(...starts)) : null,
  };
};

export const itemsByMedium = (medium: Medium) =>
  learningItems.filter((item) => item.medium === medium);

export const mediumOf = (item: LearningItem) => mediaConfig[item.medium];
