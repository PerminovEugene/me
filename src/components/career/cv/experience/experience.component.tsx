import { Fragment } from "react";
import allExperience from "./experience.data";
import { Experience, ExperienceProject } from "./experience.types";

const onlyYear = (date: string) => date.split(" ")[1];

/**
 * The employer's name, linked only when the company actually has somewhere to
 * point at. Without a link it stays black text: a blue underlined name that
 * leads nowhere reads as a broken link, not as a company.
 */
const CompanyLink = ({ experience }: { experience: Experience }) => {
  if (!experience.link) {
    return <h4 className="font-semibold">{experience.company}</h4>;
  }
  return (
    <h4 className="font-semibold text-blue-500 hover:underline">
      <a target="_blank" href={experience.link as string}>
        {experience.company}
      </a>
    </h4>
  );
};

const ProjectName = ({
  project,
  noteClassName = "",
}: {
  project: ExperienceProject;
  /** Lets a block keep its note at line size while the name grows. */
  noteClassName?: string;
}) => (
  <>
    <a
      target="_blank"
      rel="noopener noreferrer"
      href={project.link}
      className="font-semibold text-blue-500 hover:underline"
    >
      {project.name}
    </a>{" "}
    <span className={noteClassName}>({project.note})</span>
  </>
);

/**
 * The products shipped under one company, on one line. The label is there
 * because the line answers a question the company name raises — what did this
 * company actually ship — and the sheet has no room to answer it twice.
 *
 * Used when no project carries its own bullets; otherwise the products are
 * worth more room than a line, and `ProjectBlocks` below prints them instead.
 */
const Projects = ({ projects }: { projects: ExperienceProject[] }) => (
  <div className="mt-0.5 flex items-baseline">
    <span className="mr-2 shrink-0 text-[9px] font-semibold uppercase tracking-[0.14em] text-gray-500">
      Projects
    </span>
    <span className="text-xs leading-snug text-gray-600">
      {projects.map((project, index) => (
        <Fragment key={project.link}>
          {index > 0 && <span className="mx-1.5 text-gray-400">/</span>}
          <ProjectName project={project} />
        </Fragment>
      ))}
    </span>
  </div>
);

/** `limit` unset or 0 means "print everything". */
const capped = (items: string[], limit?: number) =>
  limit && limit > 0 ? items.slice(0, limit) : items;

/**
 * One block per product: the name and what it is, then the work done on that
 * product. This is what a role with more than one shipped thing looks like
 * when the bullets belong to the products rather than to the company.
 */
const ProjectBlocks = ({ projects }: { projects: ExperienceProject[] }) => (
  <div className="mt-1.5 space-y-2">
    {projects.map((project) => (
      // The left rule is what says "this hangs off the role above": the block
      // is indented past the role's own text, so the product cannot be read as
      // another employer. Same device as CV v3's role projects.
      <div
        key={project.link}
        className="cv-entry border-l-2 border-gray-300 pl-2"
      >
        <div className="mb-1 text-sm leading-snug text-gray-700">
          <ProjectName
            project={project}
            noteClassName="text-xs text-gray-500"
          />
        </div>
        {project.bullets && (
          <ul className="list-disc pl-5">
            {capped(project.bullets, project.cvBulletLimit).map(
              (item, index) => (
                <li className="text-sm leading-snug" key={index}>
                  {item}
                </li>
              ),
            )}
          </ul>
        )}
      </div>
    ))}
  </div>
);

const isSameYear = (e: Experience) => {
  return onlyYear(e.startDate) === onlyYear(e.endDate);
};

const ExperienceEpisode = ({ experience }: { experience: Experience }) => {
  const projects = experience.projects;
  // One product's worth of bullets anywhere is enough to print every product
  // as a block: mixing a block and a naming line inside one role would read as
  // two different kinds of thing.
  const splitByProject = projects?.some((p) => p.bullets?.length);

  return (
    <div className="cv-entry mb-3 text-black last:mb-0">
      <div className="flex items-center text-md">
        <h4 className="font-semibold">{experience.title}</h4>,
        <span className="ml-1">
          {!isSameYear(experience)
            ? `${onlyYear(experience.startDate)} - ${
                experience.endDate
                  ? onlyYear(experience.endDate)
                  : "current time"
              }`
            : `${experience.startDate} - ${experience.endDate ? experience.endDate : "current time"}
`}
        </span>
      </div>
      <div className="flex items-center text-md">
        {experience.merged && experience.items ? (
          <div className="flex flex-row">
            {experience.items.flatMap((e, i) => [
              <CompanyLink key={`company-link-${e.link}`} experience={e} />,
              i < (experience.items as Experience[]).length - 1
                ? ",\u00A0"
                : "",
            ])}
          </div>
        ) : (
          <CompanyLink experience={experience} />
        )}

        <span className="ml-1">{experience.location}</span>
      </div>
      {projects && !splitByProject && <Projects projects={projects} />}
      {experience.responsibilities.length > 0 && (
        <div>
          <ul className="list-disc pl-5 mt-1">
            {experience.responsibilities.map((item, index) => (
              <li className="text-sm leading-snug" key={index}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
      {projects && splitByProject && <ProjectBlocks projects={projects} />}
    </div>
  );
};

const ExperienceBlock = ({ page }: { page: number }) => {
  const exp =
    page === 0 ? allExperience.slice(0, 2) : allExperience.slice(2, 6); // CV is splited on pages. First page contains 2 items
  return (
    <div className="pb-1">
      {exp.map((experience) => {
        if (typeof experience.company === "object") {
          return (
            <ExperienceEpisode
              key={`key-${experience.company.join()}`}
              experience={experience}
            />
          );
        }
        return (
          <ExperienceEpisode
            key={`key-${experience.company}`}
            experience={experience}
          />
        );
      })}
    </div>
  );
};

export default ExperienceBlock;
