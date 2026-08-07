"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Technologies,
  technologyToType,
  TechType,
} from "@/components/career/cv/experience/technologies";
import allExperience from "@/components/career/cv/experience/experience.data";
import {
  Experience,
  ExperienceType,
  UsedTechnology,
} from "../cv/experience/experience.types";
import classNames from "classnames";
import { Pane } from "@/components/header/design";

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

/** "August 2021" -> an absolute month number. Empty date means "still running". */
const toMonthIndex = (date: string): number | null => {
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

const formatMonthIndex = (index: number) =>
  `${MONTHS[index % 12]} ${Math.floor(index / 12)}`;

type Span = {
  experience: Experience;
  start: number;
  end: number;
  ongoing: boolean;
};

const buildSpans = (experiences: Experience[], now: number): Span[] =>
  experiences
    .reduce<Span[]>((spans, experience) => {
      const start = toMonthIndex(experience.startDate);

      if (start === null) {
        return spans;
      }

      const parsedEnd = toMonthIndex(experience.endDate);
      const ongoing = parsedEnd === null;

      spans.push({
        experience,
        start,
        end: Math.min(ongoing ? now : parsedEnd, now),
        ongoing,
      });

      return spans;
    }, [])
    .sort((a, b) => b.start - a.start);

/**
 * The month the career starts. The strip is always drawn over this domain, so
 * picking a different technology moves the fill and never the axis — the whole
 * point of the chart is where a skill sits inside one career, not how wide its
 * own span happens to be.
 */
const careerStart = (() => {
  const starts: number[] = [];

  const walk = (list: Experience[]) => {
    list.forEach((experience) => {
      const start = toMonthIndex(experience.startDate);

      if (start !== null) {
        starts.push(start);
      }

      if (experience.items) {
        walk(experience.items);
      }
    });
  };

  walk(allExperience);

  return Math.min(...starts);
})();

/**
 * The right edge of every strip. Read once per load rather than once per
 * render: the chart's spans are memoised, and a domain that changed identity
 * every render would rebuild them every render.
 */
const nowMonthIndex = (() => {
  const now = new Date();

  return now.getFullYear() * 12 + now.getMonth();
})();

/**
 * Everything a stint touched, including the sub-roles of a merged one — a
 * merged entry is a company, and its stack is what its roles used.
 */
const collectStack = (experience: Experience): Set<Technologies> => {
  const technologies = new Set<Technologies>();

  const walk = (node: Experience) => {
    node.stack?.forEach(({ technology }) => technologies.add(technology));
    node.items?.forEach(walk);
  };

  walk(experience);

  return technologies;
};

type CellKind = "idle" | "pet" | "work";

/** The height of one month's cell, and what colour it is drawn in. */
type Bar = { height: string; color: string };

/** Every month gets the same box; only the bar inside it moves. */
const ROW_HEIGHT = 20;

/**
 * The strip is one cell per month — the site is built of character cells, so
 * the chart is too. Commercial work stands a tall bar, a pet project stands the
 * same bar at a third of the ink, and a month with neither is a baseline
 * hairline rather than a grey block: the empty years should read as the floor
 * the work stands on, not as more data. At rest the strip carries no accent
 * colour at all. Whether a stint is still running is not a hue, it is the bar
 * reaching the right edge — and the right edge is always this month.
 */
const REST_BAR: Record<CellKind, Bar> = {
  idle: { height: "2px", color: "var(--rule)" },
  pet: { height: "13px", color: "color-mix(in srgb, var(--fg) 32%, transparent)" },
  work: { height: "13px", color: "var(--fg)" },
};

/**
 * Reading a stint turns the strip into a level meter. Its months rise to the
 * full height of the row and go amber — the warm mark the rest of the site uses
 * for position, which is exactly what a selected stint is — while every other
 * month lies back down toward the baseline, keeping just enough height to say
 * what kind of month it was. Washing the rest out in grey was the old behaviour
 * and it failed: grey at 19% and grey at 11% are the same grey to the eye.
 * Height is the difference you can actually see; the amber only confirms it.
 */
const READ_BAR: Record<"pet" | "work", Bar> = {
  pet: { height: `${ROW_HEIGHT}px`, color: "color-mix(in srgb, var(--amber) 55%, transparent)" },
  work: { height: `${ROW_HEIGHT}px`, color: "var(--amber)" },
};

/** Pinned but currently previewing something else — held, not read. */
const HELD_BAR: Bar = {
  height: "13px",
  color: "color-mix(in srgb, var(--amber) 45%, transparent)",
};

type Cell = {
  kind: CellKind;
  /** Indexes into `spans` — which stints put the skill in this month. */
  owners: number[];
  /**
   * The stint this month answers for when you point at it. Paid work wins over
   * a pet project running alongside it, matching what the bar already shows.
   */
  primaryOwner: number | null;
};

const buildCells = (
  spans: Span[],
  domainStart: number,
  monthCount: number,
): Cell[] =>
  Array.from({ length: monthCount }, (_, offset) => {
    const month = domainStart + offset;
    const owners: number[] = [];
    let workOwner: number | null = null;
    let pet = false;

    spans.forEach((span, index) => {
      if (month < span.start || month > span.end) {
        return;
      }

      owners.push(index);

      if (span.experience.type === ExperienceType.PetProject) {
        pet = true;
      } else if (workOwner === null) {
        workOwner = index;
      }
    });

    // Paid work outranks a pet project in the same month: the stronger claim is
    // the one worth reading, and the stint list below still names both.
    const kind: CellKind = workOwner !== null ? "work" : pet ? "pet" : "idle";

    return {
      kind,
      owners,
      primaryOwner: workOwner ?? (owners.length > 0 ? owners[0] : null),
    };
  });

const getAllExperiencesWithTechnology = (
  experiences: Experience[],
  technology: Technologies,
): Experience[] => {
  const result: Experience[] = [];

  const traverse = (list: Experience[]) => {
    list.forEach((experience) => {
      const hasTechnology = experience.stack?.some(
        (t: UsedTechnology) => t.technology === technology,
      );

      if (hasTechnology) {
        result.push(experience);
      }

      if (experience.items && experience.items.length > 0) {
        traverse(experience.items);
      }
    });
  };

  traverse(experiences);

  return result;
};

const TechnologyExperience = ({
  technology,
  onStintStackChange,
}: {
  technology: Technologies;
  /**
   * The stack of the stint being read, handed to the chip list below so the
   * chart can mark the rest of that company's tools. `null` means nothing is
   * being read — the chips go back to their own colours.
   */
  onStintStackChange: (stack: Set<Technologies> | null) => void;
}) => {
  // Two ways in, one result. Pointing at a stint previews it; clicking pins it
  // so it survives the pointer leaving — which is the only way this works at
  // all on a phone, where there is no hover. A preview always wins over the
  // pin, so you can look around without losing the one you are holding.
  const [hoveredSpan, setHoveredSpan] = useState<number | null>(null);
  const [pinnedSpan, setPinnedSpan] = useState<number | null>(null);
  const activeSpan = hoveredSpan ?? pinnedSpan;

  const filteredExperience = useMemo(
    () => getAllExperiencesWithTechnology(allExperience, technology),
    [technology],
  );

  const calculateExperience = (type: string) => {
    return filteredExperience.reduce((acc, experience) => {
      if (experience.type === type) {
        acc += experience.months;
      }
      return acc;
    }, 0);
  };

  const commercialExperienceMonths = calculateExperience(
    ExperienceType.Commercial,
  );
  const petProjectExperienceMonths = calculateExperience(
    ExperienceType.PetProject,
  );

  const formatExperience = (months: number) => {
    const years = Math.trunc(months / 12);
    const remainingMonths = months % 12;
    return (
      [
        years > 0 && `${years} year${years === 1 ? "" : "s"}`,
        remainingMonths > 0 &&
          `${remainingMonths} month${remainingMonths === 1 ? "" : "s"}`,
      ]
        .filter(Boolean)
        .join(" ") || "-"
    );
  };

  // A kind of experience the technology has none of says nothing worth a line
  // of its own — "pet projects -" is noise, so the segment is simply absent.
  const breakdown = [
    { label: "commercial", months: commercialExperienceMonths },
    { label: "pet projects", months: petProjectExperienceMonths },
  ].filter((segment) => segment.months > 0);

  const spans = useMemo(
    () => buildSpans(filteredExperience, nowMonthIndex),
    [filteredExperience],
  );

  const domainStart = careerStart;
  const monthCount = nowMonthIndex - domainStart + 1;
  const cells = buildCells(spans, domainStart, monthCount);

  // Reading a stint is a statement about a company, not only about the
  // technology in the pane above it: the chips below light up with everything
  // else that company shipped with, so one hover answers "what was the stack
  // there" as well as "when was I there".
  const activeStack = useMemo(
    () =>
      activeSpan === null ? null : collectStack(spans[activeSpan].experience),
    [activeSpan, spans],
  );

  useEffect(() => {
    onStintStackChange(activeStack);

    // Letting go of the chart — a different technology, or the chart closing —
    // has to let go of the highlight with it.
    return () => onStintStackChange(null);
  }, [activeStack, onStintStackChange]);

  // A month can belong to a job and a pet project at once. When one of them is
  // being read, the cell answers for *that* stint — not for whichever claim
  // outranks the other at rest.
  const activeIsPet =
    activeSpan !== null &&
    spans[activeSpan].experience.type === ExperienceType.PetProject;

  // Only the selected months move. Everything else keeps the colour and height
  // it has at rest — dimming the whole strip around a selection made the chart
  // flicker between two greys every time the pointer crossed it, and the amber
  // is loud enough on its own.
  const barOf = (cell: Cell): Bar => {
    if (activeSpan !== null && cell.owners.includes(activeSpan)) {
      return READ_BAR[activeIsPet ? "pet" : "work"];
    }

    // A pin you are looking past keeps an amber footprint, so the thing you are
    // holding never disappears while you browse the rest of the list.
    if (pinnedSpan !== null && cell.owners.includes(pinnedSpan)) {
      return HELD_BAR;
    }

    return REST_BAR[cell.kind];
  };

  // Every other January: enough to read the decade, few enough to fit the
  // labels on a phone. The right edge is the current month by construction, so
  // it is marked "now" rather than given a year of its own.
  const firstYear = Math.ceil(domainStart / 12);
  const lastYear = Math.floor(nowMonthIndex / 12);
  const ticks: number[] = [];
  for (let year = firstYear; year < lastYear; year += 2) {
    ticks.push(year);
  }

  const positionOfYear = (year: number) =>
    ((year * 12 - domainStart) / monthCount) * 100;

  return (
    <div>
      {/* Total and breakdown read as one sentence — the same number split
          across two type sizes, not two separate facts — so they share a
          baseline row and the pane stays a single line tall. */}
      <Pane title={`Total · ${technology}`} className="px-5 pb-2.5 pt-4">
        <p className="flex flex-wrap items-baseline font-mono">
          <span className="text-base font-bold text-amber">
            {formatExperience(
              commercialExperienceMonths + petProjectExperienceMonths,
            )}
          </span>
          {breakdown.map((segment) => (
            <span key={segment.label} className="text-[11px] text-muted">
              <span className="px-2 text-rule">│</span>
              {segment.label} {formatExperience(segment.months)}
            </span>
          ))}
        </p>
      </Pane>

      {spans.length > 0 && (
        <div className="mt-7">
          {/* Axis. Labels sit on their tick, and the tick itself drops to meet
              the strip, so the year marks read as part of the same instrument. */}
          <div aria-hidden="true" className="relative mb-1 h-4">
            {ticks.map((year, index) => (
              <span key={year}>
                <span
                  className={classNames(
                    "chrome absolute top-0 text-muted",
                    index > 0 && "-translate-x-1/2",
                  )}
                  style={{ left: `${positionOfYear(year)}%` }}
                >
                  {year}
                </span>
                <span
                  className="absolute bottom-0 h-1 w-px bg-rule"
                  style={{ left: `${positionOfYear(year)}%` }}
                />
              </span>
            ))}
            {/* "now" is the axis telling you where the strip stops, not a
                highlight — the right edge is this month for every technology,
                so it is set in the same muted chrome as the years. */}
            <span className="chrome absolute right-0 top-0 text-muted">now</span>
            <span className="absolute bottom-0 right-0 h-1 w-px bg-rule" />
          </div>

          {/* One cell per month of the whole career, so the bar is the answer to
              "when" and its position inside the row is the answer to "where in
              the career" — same axis for every technology. It reads both ways:
              pointing at a month raises the stint it belongs to, in the strip
              and in the list at once, so "what was I doing in 2019" is as good
              a starting point as a company name. */}
          <div
            className="grid gap-px border-y border-rule py-1.5"
            style={{
              gridTemplateColumns: `repeat(${monthCount}, minmax(0, 1fr))`,
            }}
            onMouseLeave={() => setHoveredSpan(null)}
            role="img"
            aria-label={`${technology}: ${spans
              .map(
                (span) =>
                  `${formatMonthIndex(span.start)} to ${
                    span.ongoing ? "now" : formatMonthIndex(span.end)
                  }`,
              )
              .join(", ")}`}
          >
            {cells.map((cell, index) => {
              const bar = barOf(cell);

              return (
                <span
                  key={index}
                  className={classNames(
                    "flex items-center",
                    cell.primaryOwner !== null && "cursor-pointer",
                  )}
                  style={{ height: ROW_HEIGHT }}
                  onMouseEnter={() => setHoveredSpan(cell.primaryOwner)}
                  onClick={() =>
                    cell.primaryOwner !== null &&
                    setPinnedSpan(
                      pinnedSpan === cell.primaryOwner
                        ? null
                        : cell.primaryOwner,
                    )
                  }
                >
                  <span
                    className="w-full transition-[height,background-color] duration-200 ease-out"
                    style={{ height: bar.height, backgroundColor: bar.color }}
                  />
                </span>
              );
            })}
          </div>

          {/* The list is the chart's control panel, so it says so: what the
              stints are, and — only once you are holding one — how to let go. */}
          <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-rule pb-1.5">
            <span className="chrome text-muted">
              {spans.length} stint{spans.length === 1 ? "" : "s"} · click to
              isolate
            </span>
            {pinnedSpan !== null && (
              <button
                type="button"
                onClick={() => setPinnedSpan(null)}
                className="chrome text-amber hover:text-fg"
              >
                clear ✕
              </button>
            )}
          </div>

          {/* The stints double as the legend: each marker is the exact bar its
              months carry in the strip, so no separate key is needed. Each one
              is also the control that isolates itself — hover to preview, click
              to hold, Escape to let go. */}
          {/* Columns are filled by the track, not by a reserved height: a
              technology with two stints is two entries on one row, not two
              entries in a 3.5rem box. The old column-wrap needed a floor to
              know where to break, which meant every technology paid for the
              tallest one. */}
          <ul
            className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] gap-x-2 gap-y-0.5"
            onKeyDown={(event) =>
              event.key === "Escape" && setPinnedSpan(null)
            }
          >
            {spans.map((span, index) => {
              const isPet =
                span.experience.type === ExperienceType.PetProject;
              const company = Array.isArray(span.experience.company)
                ? span.experience.company.join(", ")
                : span.experience.company;
              // A pet project keeps a one-line pitch in `company`; its title is
              // the name people would recognise. A job is the other way round.
              const name = isPet ? span.experience.title : company;
              const isPinned = pinnedSpan === index;
              const isActive = activeSpan === index;

              return (
                <li key={`${span.experience.title}-${span.start}`}>
                  <button
                    type="button"
                    aria-pressed={isPinned}
                    onClick={() =>
                      setPinnedSpan(isPinned ? null : index)
                    }
                    onMouseEnter={() => setHoveredSpan(index)}
                    onMouseLeave={() => setHoveredSpan(null)}
                    onFocus={() => setHoveredSpan(index)}
                    onBlur={() => setHoveredSpan(null)}
                    className={classNames(
                      "flex w-full items-baseline gap-2 border-l-2 py-1 pl-2 pr-2 text-left transition-colors",
                      // The pin keeps its rule even while another stint is
                      // being previewed, so what you are holding is never in
                      // doubt.
                      isPinned ? "border-amber" : "border-transparent",
                      isActive ? "bg-pane-2" : "hover:bg-pane",
                    )}
                  >
                    {/* The marker is the stint's own bar, standing at the same
                        height it stands at in the strip: reading one raises
                        both. */}
                    <span
                      aria-hidden="true"
                      className="flex w-[9px] shrink-0 translate-y-px items-end"
                      style={{ height: 11 }}
                    >
                      <span
                        className="w-full transition-[height,background-color] duration-200 ease-out"
                        style={{
                          height: isActive ? 11 : isPinned ? 9 : 7,
                          backgroundColor: isActive
                            ? READ_BAR[isPet ? "pet" : "work"].color
                            : isPinned
                              ? HELD_BAR.color
                              : REST_BAR[isPet ? "pet" : "work"].color,
                        }}
                      />
                    </span>
                    {/* Name and dates stack: the company is what you scan for,
                        the span is what you check once you have found it. Side
                        by side they competed for the same line and the dates
                        pushed long company names into a wrap of their own. */}
                    <span className="min-w-0 flex-1">
                      <span
                        className={classNames(
                          "block text-[13px] leading-5 transition-colors",
                          isActive ? "text-amber" : "text-fg",
                        )}
                      >
                        {name}
                        {isPet && (
                          <span className="chrome ml-2 text-muted">pet</span>
                        )}
                      </span>
                      <span className="block font-mono text-[11px] leading-4 text-muted">
                        {formatMonthIndex(span.start)} →{" "}
                        {span.ongoing ? "now" : formatMonthIndex(span.end)}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

/**
 * Category hue lives on the group label, not on every chip. Grouping is
 * what makes a hundred technologies readable; colouring each chip on top
 * of that was thirteen hues competing to say the same thing twice.
 */
const techTypeColors: Record<TechType, string> = {
  [TechType.ProgrammingLanguages]: "text-sky-300",
  [TechType.FrontEnd]: "text-amber-300",
  [TechType.BackEnd]: "text-orange-300",
  [TechType.Databases]: "text-rose-300",
  [TechType.Testing]: "text-fuchsia-300",
  [TechType.DevOps]: "text-violet-300",
  [TechType.Infra]: "text-slate-300",
  [TechType.Blockchain]: "text-teal-300",
  [TechType.ThirdPartyIntegrations]: "text-cyan-300",
  [TechType.SoftSkills]: "text-lime-300",
  [TechType.Protocols]: "text-blue-300",
  [TechType.Principles]: "text-emerald-300",
  [TechType.Architecture]: "text-yellow-300",
  [TechType.AppliedAI]: "text-purple-300",
  [TechType.RetrievalEngineering]: "text-indigo-300",
  [TechType.AITools]: "text-pink-300",
};

/**
 * Months behind each technology — the same sum the chart puts in its "Total"
 * pane, so the order of the chips and the number that appears when you click
 * one are the same fact told twice.
 */
const technologyMonths = (() => {
  const months = new Map<Technologies, number>();

  const walk = (list: Experience[]) => {
    list.forEach((experience) => {
      // A stack can name the same technology twice — the lists were written by
      // hand and `...principles` overlaps what is spelled out above it. A stint
      // counts once per technology, not once per mention, or the duplicates
      // become years of experience nobody worked.
      const stack = new Set(
        experience.stack?.map(({ technology }) => technology),
      );

      stack.forEach((technology) => {
        months.set(
          technology,
          (months.get(technology) ?? 0) + experience.months,
        );
      });

      if (experience.items) {
        walk(experience.items);
      }
    });
  };

  walk(allExperience);

  return months;
})();

/**
 * The order the categories are read in. The AI buckets lead: they are the work
 * this page exists to argue for, and they were last in the enum only because
 * they were typed in last. Everything after them keeps its declaration order.
 */
const GROUP_ORDER: TechType[] = [
  TechType.AppliedAI,
  TechType.RetrievalEngineering,
  TechType.AITools,
  ...Object.values(TechType).filter(
    (type) =>
      type !== TechType.AppliedAI &&
      type !== TechType.RetrievalEngineering &&
      type !== TechType.AITools,
  ),
];

/**
 * Technologies bucketed by category, in `GROUP_ORDER`, and inside each bucket
 * the most-used first. Declaration order was an accident of when a technology
 * got typed into the enum; time spent is the thing a reader is actually ranking
 * by, so the front of every row is the strongest claim it has. Equal time falls
 * back to alphabetical — arbitrary, but stable.
 */
const groupedTechnologies = GROUP_ORDER.map((type) => ({
  type,
  technologies: Object.values(Technologies)
    .filter((technology) => technologyToType[technology] === type)
    .sort(
      (a, b) =>
        (technologyMonths.get(b) ?? 0) - (technologyMonths.get(a) ?? 0) ||
        a.localeCompare(b),
    ),
})).filter((group) => group.technologies.length > 0);

/** Long enough to read as a movement, short enough not to be a wait. */
const CHART_TRANSITION_MS = 260;

const AllStackComponent = () => {
  const [selectedTechnology, setSelectedTechnology] =
    useState<Technologies | null>(null);
  // Selection is the intent; these two are the animation. The chart outlives
  // its deselection by one transition so the page can close the gap instead of
  // snapping shut, and it mounts closed so opening is a movement too.
  const [chartTechnology, setChartTechnology] = useState<Technologies | null>(
    null,
  );
  const [isChartOpen, setIsChartOpen] = useState(false);
  const [query, setQuery] = useState("");
  // What the stint being read in the chart was built with. Owned here because
  // the chips are here; the chart only reports.
  const [stintStack, setStintStack] = useState<Set<Technologies> | null>(null);

  useEffect(() => {
    if (selectedTechnology) {
      setChartTechnology(selectedTechnology);
      const frame = requestAnimationFrame(() => setIsChartOpen(true));
      return () => cancelAnimationFrame(frame);
    }

    setIsChartOpen(false);
    const timer = setTimeout(
      () => setChartTechnology(null),
      CHART_TRANSITION_MS,
    );
    return () => clearTimeout(timer);
  }, [selectedTechnology]);

  const handleTechnologyClick = (technology: Technologies) => {
    setSelectedTechnology(
      selectedTechnology === technology ? null : technology,
    );
  };

  const search = query.trim().toLowerCase();

  // A category name is a legitimate search term — "backend" should surface the
  // whole bucket rather than only the technologies spelled that way.
  const visibleGroups = search
    ? groupedTechnologies
        .map((group) =>
          group.type.toLowerCase().includes(search)
            ? group
            : {
                ...group,
                technologies: group.technologies.filter((technology) =>
                  technology.toLowerCase().includes(search),
                ),
              },
        )
        .filter((group) => group.technologies.length > 0)
    : groupedTechnologies;

  const matchCount = visibleGroups.reduce(
    (count, group) => count + group.technologies.length,
    0,
  );

  return (
    <div>
      {/* Sticky sits outside the collapsing box on purpose: an `overflow:
          hidden` ancestor would become the sticky element's scroll container
          and quietly unpin it. The chip list is long and the chart is the
          answer to clicking a chip, so unpinned every switch costs a scroll up
          and back down. It pins only from lg — below that the drawer toggle
          floats over the top of the viewport and the chart would slide under
          it. */}
      <div className="lg:sticky lg:top-0 lg:z-30 lg:bg-bg">
        <div
          className={classNames(
            "grid transition-[grid-template-rows,opacity] ease-out",
            isChartOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0",
          )}
          style={{ transitionDuration: `${CHART_TRANSITION_MS}ms` }}
        >
          {/* The clip that makes the collapse possible; all of the chart's own
              spacing lives inside it, so it folds away with the chart. */}
          <div className="overflow-hidden">
            <div className="mb-8 lg:max-h-[70vh] lg:overflow-y-auto lg:border-b lg:border-rule lg:pb-5 lg:pt-4">
              {chartTechnology && (
                // Keyed so switching technology starts the chart clean: a pin
                // belongs to the stint list it was made in, not to the chart.
                <TechnologyExperience
                  key={chartTechnology}
                  technology={chartTechnology}
                  onStintStackChange={setStintStack}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <p className="mb-5 max-w-2xl text-[15px] leading-relaxed text-muted">
        {Object.values(Technologies).length} technologies I have shipped with.
        Pick one to see how long I used it, where, and when.
      </p>

      <div className="mb-8 max-w-sm">
        <label htmlFor="stack-search" className="chrome block text-muted">
          Search
        </label>
        <div className="relative mt-1.5">
          {/* 16px on phones: anything smaller makes iOS Safari zoom the page in
              when the field takes focus, and it never zooms back out. */}
          <input
            id="stack-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => event.key === "Escape" && setQuery("")}
            placeholder="react, postgres, devops…"
            className={classNames(
              "block w-full border border-rule bg-pane-2 py-2.5 pl-3 pr-16 font-mono text-[16px]",
              "sm:py-2 sm:text-[13px]",
              "text-fg transition-colors placeholder:text-muted/60 focus:border-teal",
              "[&::-webkit-search-cancel-button]:appearance-none",
            )}
          />
          {search && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="chrome absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-teal"
            >
              clear ✕
            </button>
          )}
        </div>
        {search && (
          <p className="chrome mt-2 text-muted">
            {matchCount} match{matchCount === 1 ? "" : "es"}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-6">
        {visibleGroups.map((group) => (
          <div key={group.type}>
            <h2
              className={classNames(
                "chrome mb-2",
                techTypeColors[group.type] ?? "text-muted",
              )}
            >
              {group.type}
            </h2>
            <ul className="flex flex-wrap gap-1.5">
              {group.technologies.map((technology) => {
                const isSelected = selectedTechnology === technology;
                // The chip you picked is already the loudest thing on the page;
                // its company's other tools are marked, not promoted.
                const isInStintStack =
                  !isSelected && (stintStack?.has(technology) ?? false);

                return (
                  <li key={technology}>
                    <input
                      type="checkbox"
                      id={`tech-${technology}`}
                      className="peer sr-only"
                      checked={isSelected}
                      onChange={() => handleTechnologyClick(technology)}
                    />
                    <label
                      htmlFor={`tech-${technology}`}
                      className={classNames(
                        // A hundred chips can't each be 44px, but they can be
                        // comfortably bigger than a pointer needs on a phone.
                        "block cursor-pointer border px-2.5 py-1.5 font-mono text-[12px] transition-colors sm:px-2 sm:py-1",
                        "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber",
                        isSelected
                          ? "border-amber bg-amber font-bold text-bg"
                          : isInStintStack
                            ? // Amber again, because this is still "where you
                              // are" — held at the same weight the strip gives
                              // a pin it is not currently reading, so a stint's
                              // thirty tools never shout over the one chip that
                              // opened the chart.
                              "border-[color-mix(in_srgb,var(--amber)_55%,transparent)] bg-pane-2 text-amber hover:border-teal hover:text-teal"
                            : "border-rule bg-pane text-fg hover:border-teal hover:text-teal",
                      )}
                    >
                      {technology}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {matchCount === 0 && (
        <p className="font-mono text-[13px] text-muted">
          No technology matches “{query.trim()}”.
        </p>
      )}
    </div>
  );
};

export default AllStackComponent;
