import { cvData, CvExperience } from "./cv.data";
import Sheet from "../cv-sheet.component";

/**
 * CV v3 — Applied AI / Retrieval Engineer.
 *
 * The PDF is this page printed, so the markup is written to survive PDF text
 * extraction, which is what an ATS actually reads:
 *
 *  - DOM order is reading order. Header, summary, skills, project, experience,
 *    education, languages, top to bottom, with nothing repositioned by CSS.
 *  - No CSS columns, no absolute positioning of content, no grid areas, no
 *    flex `order`. Every block is a plain block in normal flow.
 *  - No text-carrying pseudo-elements: list markers come from real `<ul>`s.
 *  - No decorative letter-spacing. Wide tracking is extracted as spaced-out
 *    single characters ("S U M M A R Y"), which parsers do not recognise.
 *  - Contacts are selectable text, not icons.
 *
 * Sheets are hard 794x1123px pages (see ../cv-sheet.component.tsx), so the
 * screen is the PDF: what does not fit on a sheet here would not fit on paper.
 * Fit is controlled by `cvData.layout`, never by deleting facts from the data.
 */

const {
  sheetBreakAfter,
  showSecondaryProject,
  projectBulletLimit,
  roleBulletLimit,
} = cvData.layout;

/** `limit: 0` means "print everything". */
const capped = (items: string[], limit: number) =>
  limit > 0 ? items.slice(0, limit) : items;

/** The sheet's own margin — @page has none. 11mm x 9mm at 96dpi. */
const sheetClass = "cv-v3 px-[42px] py-[34px] text-slate-800";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-1.5 border-b border-slate-300 pb-[3px] text-[11.5px] font-bold uppercase tracking-[0.04em] text-indigo-700">
    {children}
  </h2>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-1 list-disc space-y-[3px] pl-[15px] marker:text-indigo-500">
    {items.map((b, i) => (
      <li key={i} className="text-[11.5px] leading-[1.4] text-slate-700">
        {b}
      </li>
    ))}
  </ul>
);

/** Meta line under a heading: plain text, one line, extraction-safe. */
const MetaLine = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-[2px] font-mono text-[10.5px] leading-snug text-slate-600">
    {children}
  </p>
);

const Separator = () => <span className="px-1 text-slate-400">|</span>;

const Role = ({ item }: { item: CvExperience }) => (
  <article className="cv-entry mb-2.5 last:mb-0">
    <h3 className="text-[12.5px] font-bold leading-tight text-slate-900">
      {item.role}
    </h3>
    <MetaLine>
      {item.link ? (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-indigo-700 hover:underline"
        >
          {item.company}
        </a>
      ) : (
        <span className="font-semibold text-slate-700">{item.company}</span>
      )}
      <Separator />
      {item.location}
      <Separator />
      {item.period}
    </MetaLine>
    <Bullets items={capped(item.bullets, roleBulletLimit)} />
  </article>
);

const CvV3 = () => {
  const rolesOnSheetOne = cvData.experience.slice(0, sheetBreakAfter);
  const rolesOnSheetTwo = cvData.experience.slice(sheetBreakAfter);
  const { project, secondaryProject, education } = cvData;

  return (
    <article className="cv-v3-root">
      <Sheet className={sheetClass}>
        {/* ---------- 1. Header ---------- */}
        <header>
          <h1 className="text-[27px] font-bold leading-none text-slate-900">
            {cvData.name}
          </h1>
          <p className="mt-[5px] text-[13px] font-bold uppercase text-indigo-700">
            {cvData.title}
          </p>
          <p className="mt-[2px] text-[11.5px] text-slate-600">
            {cvData.tagline}
          </p>

          {/* One paragraph, not a grid: it wraps, but reading order is DOM
              order and every value stays selectable text. */}
          <p className="mt-2 border-y border-slate-300 py-[5px] text-[11px] leading-[1.6] text-slate-700">
            {cvData.contacts.map((c, i) => (
              <span key={c.label}>
                {i > 0 && <Separator />}
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-indigo-700"
                >
                  {c.label}
                </a>
              </span>
            ))}
          </p>

          <p className="mt-[5px] text-[11px] leading-snug text-slate-600">
            {cvData.availability}
          </p>
        </header>

        {/* ---------- 2. Professional Summary ---------- */}
        <section className="mt-3">
          <SectionTitle>Professional Summary</SectionTitle>
          <p className="text-[11.5px] leading-[1.45] text-slate-700">
            {cvData.summary}
          </p>
        </section>

        {/* ---------- 3. Core Skills ---------- */}
        <section className="mt-3">
          <SectionTitle>Core Skills</SectionTitle>
          <ul className="space-y-[3px]">
            {cvData.skills.map((s) => (
              <li
                key={s.group}
                className="cv-entry text-[11px] leading-[1.4] text-slate-700"
              >
                <span className="font-bold text-slate-900">{s.group}:</span>{" "}
                {s.items}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- 4. Selected AI Project ---------- */}
        <section className="mt-3">
          <SectionTitle>Selected AI Project</SectionTitle>
          <div className="cv-entry">
            <h3 className="text-[12.5px] font-bold leading-tight text-slate-900">
              {project.name} — {project.tagline}
            </h3>
            <MetaLine>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-indigo-700 hover:underline"
              >
                {project.linkLabel}
              </a>
              <Separator />
              {project.year}
            </MetaLine>
            <Bullets items={capped(project.bullets, projectBulletLimit)} />
            <p className="mt-1 text-[10.5px] leading-snug text-slate-600">
              <span className="font-bold text-slate-900">Stack:</span>{" "}
              {project.stack}
            </p>
          </div>

          {showSecondaryProject && (
            <div className="cv-entry mt-2">
              <h3 className="text-[11.5px] font-bold leading-tight text-slate-900">
                <a
                  href={secondaryProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-900 hover:text-indigo-700"
                >
                  {secondaryProject.name}
                </a>
              </h3>
              <p className="mt-[2px] text-[11px] leading-[1.4] text-slate-700">
                {secondaryProject.line}
              </p>
            </div>
          )}
        </section>

        {/* ---------- 5. Professional Experience (runs onto sheet two) ---------- */}
        <section className="mt-3">
          <SectionTitle>Professional Experience</SectionTitle>
          {rolesOnSheetOne.map((e) => (
            <Role key={e.company} item={e} />
          ))}
        </section>
      </Sheet>

      <Sheet className={sheetClass} last>
        <section>
          <SectionTitle>Professional Experience (continued)</SectionTitle>
          {rolesOnSheetTwo.map((e) => (
            <Role key={e.company} item={e} />
          ))}
        </section>

        {/* ---------- 6. Education ---------- */}
        <section className="cv-entry mt-4">
          <SectionTitle>Education</SectionTitle>
          <h3 className="text-[12.5px] font-bold leading-tight text-slate-900">
            <a
              href={education.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-900 hover:text-indigo-700"
            >
              {education.place}
            </a>
          </h3>
          <MetaLine>
            {education.degree}
            <Separator />
            {education.period}
          </MetaLine>
        </section>

        {/* ---------- 7. Languages ---------- */}
        <section className="cv-entry mt-4">
          <SectionTitle>Languages</SectionTitle>
          <ul className="space-y-[2px] text-[11.5px] leading-[1.4] text-slate-700">
            {cvData.languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>
      </Sheet>
    </article>
  );
};

export default CvV3;
