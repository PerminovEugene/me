"use client";

import { ReactNode, useMemo, useState } from "react";
import classNames from "classnames";
import { Pane } from "@/components/header/design";
import { LearningItem, LearningTrack, Status } from "./learning.types";
import { mediaConfig } from "./learning.data";
import {
  countByStatus,
  progressMeter,
  sortItems,
  spanOf,
  statusLabel,
  tagsOf,
  trackStats,
} from "./learning.lib";

/**
 * The log. Every learning item is a process — it is queued, it runs, and it
 * either exits or gets killed — so the section is drawn as the thing that
 * lists processes: a k9s-style table with a status column, an age column and
 * an amber rule down the left of whatever is live. Amber still means "you are
 * here", which is exactly what a running item is.
 *
 * The medium filter is the navigation itself (Learning → Books / Courses /
 * Articles / Videos), so the only controls here are the ones the nav cannot
 * express: free text, tags, and the track a thing belongs to.
 */

const haystack = (item: LearningItem, tracks: LearningTrack[]) =>
  [
    item.title,
    item.source,
    item.language,
    item.note,
    mediaConfig[item.medium].column,
    statusLabel[item.status],
    tracks.find((track) => track.id === item.track)?.title,
    ...item.tags,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

/**
 * How far in, drawn. One cell per part, the same character-cell strip the
 * tech-stack chart is built from — so a lecture series reads as nine boxes with
 * one filled rather than as a fraction you have to do arithmetic on. It is
 * `aria-hidden` on purpose: the count beside it already says the same thing in
 * words, and a screen reader does not need it twice.
 */
const ProgressMeter = ({
  progress,
  status,
}: {
  progress: { done: number; total: number };
  status: Status;
}) => {
  const meter = progressMeter(progress);

  if (meter === null) {
    return null;
  }

  // Amber for what is running, matching the row's left rule and the month
  // strip's "still going" cells; a dropped item's meter sinks with its title.
  const fill =
    status === Status.Running
      ? "bg-amber"
      : status === Status.Dropped
        ? "bg-muted"
        : "bg-fg";

  return (
    <span
      aria-hidden="true"
      className="ml-2 inline-grid w-24 translate-y-px gap-px align-middle"
      style={{ gridTemplateColumns: `repeat(${meter.cells}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: meter.cells }, (_, index) => (
        <span
          key={index}
          className={classNames("h-2", index < meter.filled ? fill : "bg-rule")}
        />
      ))}
    </span>
  );
};

const LearningLog = ({
  items,
  tracks = [],
}: {
  items: LearningItem[];
  /**
   * The named pursuits, shown above the log as filters. Passed only by the
   * Learning index — a medium page is already a slice, and a second one
   * stacked on top of it would be a filter of a filter.
   */
  tracks?: LearningTrack[];
}) => {
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);

  const search = query.trim().toLowerCase();
  const hasFilter =
    search !== "" || selectedTags.length > 0 || selectedTrack !== null;

  const clearFilters = () => {
    setQuery("");
    setSelectedTags([]);
    setSelectedTrack(null);
  };

  const toggleTag = (tag: string) =>
    setSelectedTags((tags) =>
      tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag],
    );

  // Chips come from everything in scope, not from what survives the current
  // filter, so the row keeps its shape while you narrow instead of reflowing
  // under the pointer.
  const allTags = useMemo(() => tagsOf(items), [items]);

  const matched = useMemo(() => {
    const passes = (item: LearningItem, tags: string[]) =>
      (selectedTrack === null || item.track === selectedTrack) &&
      tags.every((tag) => item.tags.includes(tag)) &&
      (search === "" || haystack(item, tracks).includes(search));

    return {
      items: sortItems(items.filter((item) => passes(item, selectedTags))),
      // Tags are combined with AND — narrowing is what a reader wants once
      // they have picked one — so a chip that would empty the log is dead and
      // says so rather than handing back a blank page.
      available: new Set(
        allTags.filter((tag) =>
          items.some((item) => passes(item, [...selectedTags, tag])),
        ),
      ),
    };
  }, [items, tracks, allTags, search, selectedTags, selectedTrack]);

  const counts = countByStatus(matched.items);

  // A medium page is already one medium, so the column would print the same
  // word down the page. The nav says which slice you are in; the table only
  // carries what varies inside it.
  const showMedium = new Set(items.map((item) => item.medium)).size > 1;

  // Same rule for the language: it belongs to the source line, and it only
  // earns a place there once the list holds more than one. A column of
  // "english" would be six rows saying nothing.
  const showLanguage = new Set(items.map((item) => item.language)).size > 1;

  const columns = {
    template: showMedium
      ? "5.25rem minmax(0, 1fr) 5rem 13rem"
      : "5.25rem minmax(0, 1fr) 13rem",
    dates: showMedium ? 4 : 3,
  };

  return (
    <div>
      {tracks.length > 0 && (
        <section className="mb-10">
          <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-rule pb-1.5">
            <h2 className="chrome text-muted">Tracks · pick one to filter</h2>
            {selectedTrack !== null && (
              <button
                type="button"
                onClick={() => setSelectedTrack(null)}
                className="chrome text-amber hover:text-fg"
              >
                clear ✕
              </button>
            )}
          </div>

          <ul className="grid gap-5 sm:grid-cols-2">
            {tracks.map((track) => {
              const stats = trackStats(track.id, items);
              const isSelected = selectedTrack === track.id;

              return (
                <li key={track.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedTrack(isSelected ? null : track.id)
                    }
                    className="group block h-full w-full text-left"
                  >
                    <Pane
                      title={track.title}
                      className={classNames(
                        "h-full px-5 pb-4 pt-6 transition-colors duration-200",
                        // Amber border plus the lifted fill, the same pair the
                        // nav uses for the row you are on and the log uses for
                        // a running item. Selected is selected, everywhere.
                        isSelected
                          ? "border-amber bg-pane-2"
                          : "group-hover:border-teal group-focus-visible:border-amber",
                      )}
                    >
                      <p className="chrome text-muted transition-colors duration-200 group-hover:text-fg">
                        {stats.total} item{stats.total === 1 ? "" : "s"}
                        {stats.running > 0 && (
                          <>
                            <span className="px-2 text-rule">│</span>
                            <span className="text-amber">
                              {stats.running} running
                            </span>
                          </>
                        )}
                        {stats.since && (
                          <>
                            <span className="px-2 text-rule">│</span>
                            since {stats.since}
                          </>
                        )}
                      </p>
                    </Pane>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:justify-between">
        <div className="w-full max-w-sm">
          <label htmlFor="learning-search" className="chrome block text-muted">
            Search
          </label>
          <div className="relative mt-1.5">
            {/* 16px on phones: anything smaller makes iOS Safari zoom the page
                in when the field takes focus, and it never zooms back out. */}
            <input
              id="learning-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => event.key === "Escape" && setQuery("")}
              placeholder="estonian, llm, karpathy…"
              className={classNames(
                "block w-full border border-rule bg-pane-2 py-2.5 pl-3 pr-16 font-mono text-[16px]",
                "sm:py-2 sm:text-[13px]",
                "text-fg transition-colors placeholder:text-muted focus:border-teal",
                "[&::-webkit-search-cancel-button]:appearance-none",
              )}
            />
            {search !== "" && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="chrome absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-teal"
              >
                clear ✕
              </button>
            )}
          </div>
        </div>

        {/* The header a resource list carries: what is on screen, broken down
            by the same statuses the rows below are sorted into.

            It mirrors the search block's structure — an invisible label line,
            then a box that takes the rest of the row — so the tally lands on
            the field's centre line instead of hanging off its bottom edge, and
            stays there whatever the field's height turns out to be. */}
        <div className="flex flex-col">
          <span
            aria-hidden="true"
            className="chrome hidden sm:invisible sm:block"
          >
            Search
          </span>
          <div className="flex items-center sm:mt-1.5 sm:flex-1">
            <p className="chrome flex flex-wrap items-baseline text-muted">
              <span>
                {hasFilter
                  ? `${matched.items.length} of ${items.length}`
                  : `${items.length} item${items.length === 1 ? "" : "s"}`}
              </span>
              {counts.map(({ status, count }) => (
                <span key={status}>
                  <span className="px-2 text-rule">│</span>
                  <span
                    className={
                      status === Status.Running ? "text-amber" : "text-muted"
                    }
                  >
                    {count} {statusLabel[status]}
                  </span>
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {allTags.length > 0 && (
        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-4">
            <span className="chrome text-muted">Tags</span>
            {selectedTags.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedTags([])}
                className="chrome text-amber hover:text-fg"
              >
                clear ✕
              </button>
            )}
          </div>

          <ul className="mt-2 flex flex-wrap gap-1.5">
            {allTags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              const isAvailable = matched.available.has(tag);

              return (
                <li key={tag}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    disabled={!isAvailable && !isSelected}
                    onClick={() => toggleTag(tag)}
                    className={classNames(
                      // A tag row is short enough that every chip can be a
                      // comfortable target on a phone.
                      "block border px-2.5 py-1.5 font-mono text-[12px] transition-colors sm:px-2 sm:py-1",
                      isSelected
                        ? "border-amber bg-amber font-bold text-bg"
                        : isAvailable
                          ? "border-rule bg-pane text-fg hover:border-teal hover:text-teal"
                          : "cursor-not-allowed border-rule bg-pane text-rule",
                    )}
                  >
                    #{tag}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Column heads, printed only where the columns actually fit. Below
          that each row carries its own meta line instead. */}
      <div
        aria-hidden="true"
        className="chrome mt-8 hidden border-b border-l-2 border-rule border-l-transparent pb-1.5 pl-3 text-muted lg:grid lg:gap-4"
        style={{ gridTemplateColumns: columns.template }}
      >
        <span>status</span>
        <span>title</span>
        {showMedium && <span>medium</span>}
        <span>dates</span>
      </div>

      {matched.items.length > 0 ? (
        <ul>
          {matched.items.map((item) => {
            const isRunning = item.status === Status.Running;
            const isDropped = item.status === Status.Dropped;
            const span = spanOf(item);

            // Who made it, what it is in, how far in I am — one line, and any
            // of the three may be missing.
            const meta: ReactNode[] = [];

            if (item.source) {
              meta.push(item.source);
            }

            if (showLanguage) {
              meta.push(item.language);
            }

            if (item.progress) {
              meta.push(
                <>
                  {/* The count carries the fact, so it is the one part of the
                      line set in full contrast. */}
                  <span className="text-fg">
                    {item.progress.done}/{item.progress.total}
                  </span>{" "}
                  {mediaConfig[item.medium].progressVerb}
                  <ProgressMeter
                    progress={item.progress}
                    status={item.status}
                  />
                </>,
              );
            }

            return (
              <li
                key={`${item.title}-${item.startDate ?? "queued"}`}
                className={classNames(
                  "border-b border-l-2 border-rule py-3 pl-3 pr-2 transition-colors",
                  isRunning
                    ? "border-l-amber bg-pane-2"
                    : "border-l-transparent hover:bg-pane",
                )}
              >
                <div
                  className="lg:grid lg:items-baseline lg:gap-4"
                  style={{ gridTemplateColumns: columns.template }}
                >
                  {/* Status, medium and dates read as one meta line on a
                      phone and as columns once there is room; the wrapper
                      dissolves into the grid rather than becoming a cell of
                      its own. */}
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 lg:contents">
                    <span
                      className={classNames(
                        "chrome lg:row-start-1",
                        isRunning ? "text-amber" : "text-muted",
                      )}
                      style={{ gridColumnStart: 1 }}
                    >
                      {statusLabel[item.status]}
                    </span>
                    {showMedium && (
                      <>
                        <span
                          aria-hidden="true"
                          className="text-rule lg:hidden"
                        >
                          │
                        </span>
                        <span
                          className="chrome text-muted lg:row-start-1"
                          style={{ gridColumnStart: 3 }}
                        >
                          {mediaConfig[item.medium].column}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true" className="text-rule lg:hidden">
                      │
                    </span>
                    {/* One labelled line per date it actually has, and
                        nothing else — no elapsed time, no range. */}
                    <span
                      className="flex flex-wrap items-baseline gap-x-2 font-mono text-[12px] text-muted lg:row-start-1 lg:block"
                      style={{ gridColumnStart: columns.dates }}
                    >
                      {span.started === null && span.ended === null ? (
                        "—"
                      ) : (
                        <>
                          {span.started && (
                            <span className="block">
                              started:{" "}
                              <span className="text-fg">{span.started}</span>
                            </span>
                          )}
                          {span.ended && (
                            <span className="block">
                              ended:{" "}
                              <span className="text-fg">{span.ended}</span>
                            </span>
                          )}
                        </>
                      )}
                    </span>
                  </div>

                  <div
                    className="mt-2 min-w-0 lg:row-start-1 lg:mt-0"
                    style={{ gridColumnStart: 2 }}
                  >
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group font-mono text-[15px] font-bold leading-snug text-fg transition-colors hover:text-teal"
                      >
                        {item.title}{" "}
                        <span
                          aria-hidden="true"
                          className="inline-block text-rule transition-colors group-hover:text-teal"
                        >
                          ↗
                        </span>
                      </a>
                    ) : (
                      <p
                        className={classNames(
                          "font-mono text-[15px] font-bold leading-snug",
                          isDropped ? "text-muted" : "text-fg",
                        )}
                      >
                        {item.title}
                      </p>
                    )}

                    {meta.length > 0 && (
                      <p className="mt-1 font-mono text-[12px] text-muted">
                        {meta.map((part, index) => (
                          <span key={index}>
                            {index > 0 && (
                              <span className="px-2 text-rule">│</span>
                            )}
                            {part}
                          </span>
                        ))}
                      </p>
                    )}

                    {item.note && (
                      <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted">
                        {item.note}
                      </p>
                    )}

                    <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1">
                      {item.tags.map((tag) => (
                        <li key={tag}>
                          <button
                            type="button"
                            aria-pressed={selectedTags.includes(tag)}
                            onClick={() => toggleTag(tag)}
                            className={classNames(
                              "font-mono text-[11px] transition-colors",
                              selectedTags.includes(tag)
                                ? "text-amber"
                                : "text-muted hover:text-teal",
                            )}
                          >
                            #{tag}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-6">
          <p className="font-mono text-[13px] text-muted">
            {hasFilter
              ? "Nothing on the list matches that filter."
              : "Nothing here yet."}
          </p>
          {hasFilter && (
            <button
              type="button"
              onClick={clearFilters}
              className="chrome mt-3 border border-rule bg-pane px-2 py-1 text-fg transition-colors hover:border-teal hover:text-teal"
            >
              Show everything
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default LearningLog;
