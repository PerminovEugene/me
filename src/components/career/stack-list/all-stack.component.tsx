"use client";

import { useEffect, useState } from "react";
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
 * One row of the span chart, read as a Gantt table: period and role are
 * columns in the gutter, and the lane to their right carries nothing but the
 * bar. A dot leader walks the eye across the gap for rows whose bar sits far
 * from its name.
 */
const SpanRow = ({
  span,
  domainStart,
  domainMonths,
}: {
  span: Span;
  domainStart: number;
  domainMonths: number;
}) => {
  const { experience, start, end, ongoing } = span;

  const isPet = experience.type === ExperienceType.PetProject;

  // Pet projects keep a one-line pitch in `company`; a table cell has no room
  // for a sentence, and the project title already names the thing.
  const company = isPet
    ? "pet project"
    : Array.isArray(experience.company)
      ? experience.company.join(", ")
      : experience.company;

  const left = ((start - domainStart) / domainMonths) * 100;
  // A one-month project still has to be visible, hence the floor.
  const width = Math.max(((end - start + 1) / domainMonths) * 100, 0.7);

  const period = `${formatMonthIndex(start)} → ${ongoing ? "now" : formatMonthIndex(end)}`;

  return (
    <li
      className={classNames(
        "group relative py-2",
        // Below md the row unfolds into stacked lines — period, role, bar —
        // and the bar keeps its place on the shared axis.
        "md:grid md:grid-cols-[var(--period-w)_var(--role-w)_1fr] md:items-start md:gap-x-[var(--col-gap)]",
      )}
    >
      {/* A filled row would sit under the amber bar and the dot leader and
          fight both, so the pointer gets a cursor marker instead — the row
          brightens, the surface stays as it was. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-px bg-amber opacity-0 group-hover:opacity-100"
      />

      <p className="font-mono text-[11px] leading-5 text-muted group-hover:text-fg">
        {period}
      </p>

      <div className="min-w-0">
        <p
          className="truncate text-[13px] leading-5 text-fg"
          title={experience.title}
        >
          {experience.title}
        </p>
        <p
          className="truncate font-mono text-[11px] leading-4 text-muted group-hover:text-fg"
          title={company}
        >
          {company}
        </p>
      </div>

      <div className="relative mt-1.5 h-3 md:mt-0 md:h-5">
        {/* The leader stops where the bar starts, so it reads as a reach
            toward the bar rather than a rule running under it. */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-1/2 hidden h-px md:block"
          style={{
            width: `${left}%`,
            backgroundImage:
              "repeating-linear-gradient(to right, var(--rule) 0 1px, transparent 1px 6px)",
          }}
        />
        <div
          aria-hidden="true"
          className={classNames(
            "absolute top-1/2 h-[9px] -translate-y-1/2",
            // Teal is reserved for things you can act on, so a row that is
            // only data highlights by its background, never by turning teal.
            isPet ? "border border-fg" : ongoing ? "bg-amber" : "bg-fg",
          )}
          style={{
            left: `${left}%`,
            width: `${width}%`,
            minWidth: "5px",
            backgroundImage: isPet
              ? "repeating-linear-gradient(45deg, var(--fg) 0 1px, transparent 1px 4px)"
              : undefined,
          }}
        />
      </div>
    </li>
  );
};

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

const TechnologyExperience = ({ technology }: { technology: Technologies }) => {
  const filteredExperience = technology
    ? getAllExperiencesWithTechnology(allExperience, technology)
    : [];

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
        years > 0 && `${years} years`,
        remainingMonths > 0 && `${remainingMonths} months`,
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

  const now = new Date();
  const nowIndex = now.getFullYear() * 12 + now.getMonth();
  const spans = buildSpans(filteredExperience, nowIndex);

  // The axis runs in whole years so the ticks land on something readable.
  const firstYear = Math.floor(
    Math.min(...spans.map((s) => s.start), nowIndex) / 12,
  );
  const lastYear = Math.floor(nowIndex / 12);
  const domainStart = firstYear * 12;
  const domainMonths = (lastYear - firstYear + 1) * 12;

  const yearStep = Math.ceil((lastYear - firstYear + 1) / 8);
  const ticks: number[] = [];
  for (let year = firstYear; year <= lastYear; year += yearStep) {
    ticks.push(year);
  }

  const positionOfYear = (year: number) =>
    ((year * 12 - domainStart) / domainMonths) * 100;
  const nowPosition = ((nowIndex + 1 - domainStart) / domainMonths) * 100;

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
        <div
          className={classNames(
            "mt-8 [--col-gap:0px] [--gutter:0px] [--period-w:0px] [--role-w:0px]",
            // The gutter is two real columns; the chart lane starts after both.
            "md:[--col-gap:0.75rem] md:[--gutter:calc(var(--period-w)+var(--role-w)+2*var(--col-gap))] md:[--period-w:9rem] md:[--role-w:11rem]",
            // xl is the first width where the nav pane no longer eats into the
            // lane, so that is where the columns get their roomy setting.
            "xl:[--col-gap:1rem] xl:[--period-w:10rem] xl:[--role-w:13rem]",
          )}
        >
          <div className="relative h-4 md:grid md:grid-cols-[var(--period-w)_var(--role-w)_1fr] md:gap-x-[var(--col-gap)]">
            <span className="chrome hidden text-muted md:block">Period</span>
            <span className="chrome hidden text-muted md:block">Role</span>
            {/* The lane is its own grid cell, so tick percentages resolve
                against exactly the box the bars are drawn in. */}
            <div className="relative h-full">
              {ticks.map((year, index) => (
                <span
                  key={year}
                  className={classNames(
                    "chrome absolute top-0 text-muted",
                    // The first tick sits on the axis line; centring it would
                    // push the label back into the role column.
                    index > 0 && "-translate-x-1/2",
                  )}
                  style={{ left: `${positionOfYear(year)}%` }}
                >
                  {year}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[var(--gutter)] right-0 md:border-l md:border-rule"
            >
              {ticks.map((year) => (
                <div
                  key={year}
                  className="absolute inset-y-0 w-px bg-rule"
                  style={{ left: `${positionOfYear(year)}%` }}
                />
              ))}
              <div
                className="absolute inset-y-0 w-px"
                style={{
                  left: `${nowPosition}%`,
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, var(--amber) 0 3px, transparent 3px 6px)",
                }}
              />
            </div>

            <ul className="relative border-y border-rule py-1">
              {spans.map((span) => (
                <SpanRow
                  key={`${span.experience.title}-${span.start}-${span.end}`}
                  span={span}
                  domainStart={domainStart}
                  domainMonths={domainMonths}
                />
              ))}
            </ul>
          </div>

          <p className="chrome mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-[9px] w-6 bg-fg"
              />
              commercial
            </span>
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-[9px] w-6 border border-fg"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, var(--fg) 0 1px, transparent 1px 4px)",
                }}
              />
              pet project
            </span>
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-[9px] w-6 bg-amber"
              />
              still in use
            </span>
          </p>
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
  [TechType.AI]: "text-purple-300",
};

/** Technologies bucketed by category, in the order the categories are declared. */
const groupedTechnologies = Object.values(TechType)
  .map((type) => ({
    type,
    technologies: Object.values(Technologies).filter(
      (technology) => technologyToType[technology] === type,
    ),
  }))
  .filter((group) => group.technologies.length > 0);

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
            <div className="mb-12 lg:max-h-[70vh] lg:overflow-y-auto lg:border-b lg:border-rule lg:pb-6 lg:pt-4">
              {chartTechnology && (
                <TechnologyExperience technology={chartTechnology} />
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
