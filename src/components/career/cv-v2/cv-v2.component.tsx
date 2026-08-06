import {
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaGlobe,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { cvData, CvExperience, CvPeriod, CvRoleProject } from "./cv.data";
import Sheet from "../cv-sheet.component";

/**
 * CV v2 - Principal Full-Stack Engineer.
 *
 * The PDF is this page printed, so the markup is written to survive PDF text
 * extraction, which is what an ATS actually reads:
 *
 *  - DOM order is reading order: name, title, contacts, summary, core
 *    technologies, experience (newest first, unbroken across both sheets),
 *    education, languages. Nothing is repositioned by CSS.
 *  - No CSS columns, no `order`, no grid areas, no transforms, and no absolute
 *    positioning of anything that carries text.
 *  - Bullets are real `<ul>`/`<li>` markers, not text glyphs in the content.
 *  - Tracking stays at or under 0.08em. Wide tracking extracts as spaced-out
 *    single characters ("E X P E R I E N C E"), which parsers do not match.
 *  - Contacts and dates are selectable text; icons are decoration only.
 *
 * The timeline spine is the one decorative device, and it is built from
 * aria-hidden absolutely-positioned boxes with no text content, so it draws a
 * career as a sequence on screen and contributes nothing to extraction.
 *
 * Colour note: `tailwind.config.ts` replaces the whole `teal` scale with a
 * single CSS variable for the site's dark TUI theme, so `text-teal-600` and
 * friends do not exist in the compiled CSS - using them silently produced no
 * colour at all (which is why the old bullet dots were invisible on paper).
 * The accent below is therefore a literal hex, picked dark enough to stay
 * legible on white when a printer drops saturation:
 *
 *   ink #0f172a | body #334155 | muted #64748b | rule #cbd5e1
 *   accent #0f766e  (>7:1 on white)
 *
 * Sheets are hard 794x1123px pages (see ../cv-sheet.component.tsx), so the
 * screen is the PDF: what does not fit on a sheet here would not fit on paper.
 * Fit is controlled by `cvData.layout`, never by deleting facts from the data.
 */

const contactIcon = {
  email: MdOutlineEmail,
  phone: FaPhone,
  location: FaMapMarkerAlt,
  github: FaGithub,
  linkedin: FaLinkedin,
  website: FaGlobe,
};

const { sheetBreakAfter, roleBulletLimit } = cvData.layout;

/** `limit: 0` means "print everything". */
const capped = (items: string[], limit: number) =>
  limit > 0 ? items.slice(0, limit) : items;

/** The sheet's own margin - @page has none. */
const sheetClass = "cv-v2 px-12 py-10 text-slate-800";

/**
 * Section heading. The rule runs the full width above the label rather than
 * trailing off after it, because on a sheet this full the sections are
 * separated by a few pixels of white space and nothing else.
 */
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-2 border-t-2 border-[#0f766e] pt-[3px]">
    <h2 className="text-[12.5px] font-bold uppercase tracking-[0.05em] text-slate-900">
      {children}
    </h2>
  </div>
);

/** Prints as text, parses as data. An open range shows its word instead. */
const Period = ({ period }: { period: CvPeriod }) => (
  <>
    <time dateTime={period.startISO}>{period.start}</time>
    {" - "}
    {period.endISO ? (
      <time dateTime={period.endISO}>{period.end}</time>
    ) : (
      period.end
    )}
  </>
);

const Bullets = ({ items, limit }: { items: string[]; limit?: number }) => (
  <ul className="mt-[7px] list-disc space-y-[5px] pl-[17px] marker:text-[#0f766e]">
    {capped(items, limit ?? roleBulletLimit).map((b) => (
      <li key={b} className="text-[13.5px] leading-[1.5] text-slate-700">
        {b}
      </li>
    ))}
  </ul>
);

/**
 * One product shipped inside a role, with the work that belongs to it. The
 * heading is a real `<h4>` under the role's `<h3>`, so the nesting an ATS
 * extracts matches the nesting a reader sees: this work happened at this
 * employer, on this product.
 */
const RoleProject = ({ project }: { project: CvRoleProject }) => (
  <div className="cv-entry mt-2.5">
    <h4 className="text-[13px] font-bold leading-snug text-slate-900">
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-900 hover:text-[#0f766e]"
        >
          {project.name}
        </a>
      ) : (
        project.name
      )}
      {/* Literal separator, for the same reason as the company line below. */}
      <span className="font-mono font-medium text-slate-500">
        {" - "}
        {project.note}
      </span>
    </h4>
    <Bullets items={project.bullets} limit={project.bulletLimit} />
  </div>
);

const Role = ({
  item,
  last,
  continuesOnNextSheet = false,
}: {
  item: CvExperience;
  last: boolean;
  /** Keeps the timeline visible when a page break separates consecutive roles. */
  continuesOnNextSheet?: boolean;
}) => (
  <article className={`cv-entry relative pl-7 ${last ? "" : "pb-[22px]"}`}>
    {/* Decoration only: the spine and its node carry no text, are hidden from
        assistive tech, and never appear in extracted PDF text. The node is
        filled solid on the current role and hollow on everything before it. */}
    {(!last || continuesOnNextSheet) && (
      <span
        aria-hidden
        className="absolute bottom-0 left-[5px] top-[7px] w-[2px] bg-slate-300"
      />
    )}
    <span
      aria-hidden
      className={[
        "absolute left-0 top-[5px] h-[12px] w-[12px] rounded-full border-2 border-[#0f766e]",
        item.current ? "bg-[#0f766e]" : "bg-white",
      ].join(" ")}
    />

    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
      <h3 className="text-[15px] font-bold leading-snug text-slate-900">
        {item.role}
      </h3>
      {/* Nowrap so a narrow screen drops the period to its own line instead of
          pushing the row past the sheet edge. */}
      <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] text-slate-600">
        <Period period={item.period} />
      </span>
    </div>

    <p className="mt-[1px] font-mono text-[11.5px] leading-snug text-slate-600">
      {item.link ? (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#0f766e] hover:underline"
        >
          {item.company}
        </a>
      ) : (
        <span className="font-medium text-slate-700">{item.company}</span>
      )}
      {/* Literal spaces around the pipe, not padding: a gap drawn with CSS is
          not guaranteed to become a space character in extracted PDF text, and
          "Clairbytes OU|Remote" is one token to a parser. */}
      <span aria-hidden className="text-slate-400">
        {" | "}
      </span>
      {item.location}
    </p>

    {item.bullets.length > 0 && <Bullets items={item.bullets} />}
    {item.projects?.map((project) => (
      <RoleProject key={project.name} project={project} />
    ))}
  </article>
);

const CvV2 = () => {
  const rolesOnSheetOne = cvData.experience.slice(0, sheetBreakAfter);
  const rolesOnSheetTwo = cvData.experience.slice(sheetBreakAfter);
  const { education } = cvData;

  return (
    <article className="cv-v2-root">
      <Sheet className={sheetClass}>
        {/* ---------- 1. Name, title, contacts ---------- */}
        <header className="">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h1 className="text-[34px] font-bold leading-none tracking-tight text-slate-900">
              {cvData.name}
            </h1>
            <p className="font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-[#0f766e]">
              {cvData.title}
            </p>
          </div>
          <p className="mt-2 text-[13.5px] leading-snug text-slate-600">
            {cvData.tagline}
          </p>

          {/* Three columns of two, not a wrapping row: a flex-wrap row
              re-flows at print scale and the six values land wherever the
              width allows. The grid fills row-wise, so the columns read
              email/github, phone/linkedin, location/site.

              The tracks are `auto`, not three equal thirds: an equal third is
              ~216px and "linkedin.com/in/Eugene-Perminov" needs more than
              that, so the thirds broke it onto a second line. Content-sized
              tracks give the middle column the width its longest value asks
              for, `justify-between` spends the leftover space on the gaps
              instead of the text, and `whitespace-nowrap` states the rule the
              layout exists to keep: one contact is one unbroken line.

              Every contact is still its own block in the source, so no
              extractor can run two values together into one token, and the
              icons are decoration - the address is readable without them. */}
          <address className="mt-3 not-italic">
            <ul className="grid grid-cols-[auto_auto_auto] justify-between gap-x-6 gap-y-1.5 text-[13px]">
              {cvData.contacts.map((c) => {
                const Icon = contactIcon[c.icon];
                return (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 whitespace-nowrap text-slate-700 transition-colors hover:text-[#0f766e]"
                    >
                      <Icon aria-hidden className="shrink-0 text-[#0f766e]" />
                      <span>{c.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </address>
        </header>

        {/* ---------- 2. Summary ---------- */}
        <section className="mt-5">
          <SectionLabel>Summary</SectionLabel>
          <p className="text-[13.5px] leading-[1.5] text-slate-700">
            {cvData.summary}
          </p>
        </section>

        {/* ---------- 3. Core technologies ---------- */}
        <section className="mt-5">
          <SectionLabel>Core Technologies</SectionLabel>
          <ul className="space-y-[3px]">
            {cvData.coreTech.map((s) => (
              <li
                key={s.group}
                className="cv-entry text-[12.5px] leading-[1.45] text-slate-700"
              >
                <span className="font-semibold text-slate-900">{s.group}:</span>{" "}
                {s.items}
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- 4. Experience (runs onto sheet two) ---------- */}
        <section className="mt-5">
          <SectionLabel>Experience</SectionLabel>
          {rolesOnSheetOne.map((item, i) => (
            <Role
              key={item.company}
              item={item}
              last={i === rolesOnSheetOne.length - 1}
              continuesOnNextSheet={
                i === rolesOnSheetOne.length - 1 && rolesOnSheetTwo.length > 0
              }
            />
          ))}
        </section>
      </Sheet>

      <Sheet className={sheetClass} last>
        <section>
          <SectionLabel>Experience (continued)</SectionLabel>
          {rolesOnSheetTwo.map((item, i) => (
            <Role
              key={item.company}
              item={item}
              last={i === rolesOnSheetTwo.length - 1}
            />
          ))}
        </section>

        {/* ---------- 5. Education ---------- */}
        <section className="cv-entry mt-5">
          <SectionLabel>Education</SectionLabel>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-[13.5px] font-bold leading-snug text-slate-900">
              {education.degree}
            </h3>
            <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] text-slate-600">
              <time dateTime={education.start}>{education.start}</time>
              {" - "}
              <time dateTime={education.end}>{education.end}</time>
            </span>
          </div>
          <p className="mt-[1px] font-mono text-[11.5px] leading-snug text-slate-600">
            <a
              href={education.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0f766e] hover:underline"
            >
              {education.place}
            </a>
          </p>
        </section>

        {/* ---------- 6. Languages ---------- */}
        <section className="cv-entry mt-5">
          <SectionLabel>Languages</SectionLabel>
          <ul className="space-y-[3px]">
            {cvData.languages.map((l) => (
              <li
                key={l.name}
                className="text-[13px] leading-[1.45] text-slate-700"
              >
                <span className="font-semibold text-slate-900">{l.name}:</span>{" "}
                {l.level}
              </li>
            ))}
          </ul>
        </section>
      </Sheet>
    </article>
  );
};

export default CvV2;
