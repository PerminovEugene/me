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

/** "September 2025" -> an absolute month number, the CV's own date format. */
export const toMonthIndex = (date?: string): number | null => {
  if (!date) {
    return null;
  }

  const [monthName, year] = date.trim().split(" ");
  const month = MONTHS.findIndex(
    (m) => m.toLowerCase() === monthName?.slice(0, 3).toLowerCase(),
  );
  const parsedYear = parseInt(year, 10);

  if (month < 0 || Number.isNaN(parsedYear)) {
    return null;
  }

  return parsedYear * 12 + month;
};

export const formatMonth = (index: number) =>
  `${MONTHS[index % 12]} ${Math.floor(index / 12)}`;

/**
 * Read once per load rather than once per render, so a memoised list never
 * rebuilds itself just because the clock object changed identity.
 */
const nowMonthIndex = (() => {
  const now = new Date();

  return now.getFullYear() * 12 + now.getMonth();
})();

const formatDuration = (months: number) => {
  const years = Math.trunc(months / 12);
  const rest = months % 12;

  return [years > 0 && `${years} yr`, rest > 0 && `${rest} mo`]
    .filter(Boolean)
    .join(" ");
};

/**
 * When it ran, and for how long. A thing finished inside one month is that
 * month — an arrow pointing from March to March says nothing — and a duration
 * only appears once there is more than one month to count.
 */
export const spanOf = (
  item: LearningItem,
): { label: string; duration: string | null } => {
  const start = toMonthIndex(item.startDate);

  if (start === null) {
    return { label: "—", duration: null };
  }

  const end = toMonthIndex(item.endDate);
  const running = item.status === Status.Running;
  const last = end ?? (running ? nowMonthIndex : null);

  const label =
    last === null || last === start
      ? formatMonth(start)
      : `${formatMonth(start)} → ${running ? "now" : formatMonth(last)}`;

  const months = last === null ? 1 : last - start + 1;

  return { label, duration: months > 1 ? formatDuration(months) : null };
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
      statusRank[a.status] - statusRank[b.status] || recencyOf(b) - recencyOf(a),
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
    .sort(([aTag, aCount], [bTag, bCount]) =>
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
