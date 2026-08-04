import {
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaGlobe,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { cvData, CvExperience, CvProject } from "./cv.data";
import Sheet from "../cv-sheet.component";

const contactIcon = {
  email: MdOutlineEmail,
  phone: FaPhone,
  location: FaMapMarkerAlt,
  github: FaGithub,
  linkedin: FaLinkedin,
  website: FaGlobe,
};

const {
  sheetBreakAfter,
  showEntryStacks,
  showFocusChips,
  projectBulletLimit,
  roleBulletLimit,
} = cvData.layout;

/** `limit: 0` means "print everything". */
const capped = (items: string[], limit: number) =>
  limit > 0 ? items.slice(0, limit) : items;

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-2 border-b border-slate-300 pb-1 text-[12.5px] font-bold uppercase tracking-[0.22em] text-indigo-700">
    {children}
  </h2>
);

const Stack = ({ items, muted }: { items: string[]; muted?: boolean }) =>
  showEntryStacks ? (
    <p
      className={`mt-2 font-mono text-[10.5px] leading-snug ${
        muted ? "text-slate-500" : "text-slate-600"
      }`}
    >
      {items.join(" · ")}
    </p>
  ) : null;

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-1 space-y-1">
    {items.map((b, i) => (
      <li
        key={i}
        className="relative pl-3.5 text-[12px] leading-[1.4] text-slate-700 before:absolute before:left-0 before:top-[6px] before:h-[4px] before:w-[4px] before:rounded-full before:bg-indigo-500"
      >
        {b}
      </li>
    ))}
  </ul>
);

const Project = ({ item }: { item: CvProject }) => (
  <article className="cv-entry mb-3 border-l-2 border-indigo-200 pl-3 last:mb-0">
    <div className="flex flex-wrap items-baseline gap-x-2">
      <h3 className="text-[14px] font-bold text-slate-900">{item.name}</h3>
      <span className="text-slate-400">—</span>
      <span className="text-[12px] text-slate-700">{item.tagline}</span>
    </div>
    <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 font-mono text-[10.5px] text-slate-500">
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-indigo-700 hover:underline"
      >
        {item.linkLabel}
      </a>
      <span className="text-slate-300">|</span>
      <span>{item.meta}</span>
    </div>
    <Bullets items={capped(item.bullets, projectBulletLimit)} />
    <Stack items={item.stack} />
  </article>
);

const Role = ({ item }: { item: CvExperience }) => (
  <article className="cv-entry mb-3 last:mb-0">
    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
      <h3 className="text-[13.5px] font-bold text-slate-900">
        {item.role}
        <span className="font-normal text-slate-400"> at </span>
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-700 hover:underline"
          >
            {item.company}
          </a>
        ) : (
          <span>{item.company}</span>
        )}
      </h3>
      <span className="shrink-0 font-mono text-[11px] font-medium text-slate-700">
        {item.period}
      </span>
    </div>
    <div className="font-mono text-[10.5px] text-slate-500">
      {item.location}
      {item.note ? ` · ${item.note}` : ""}
    </div>
    <Bullets items={capped(item.bullets, roleBulletLimit)} />
    <Stack items={item.stack} muted />
  </article>
);

const sheetClass = "cvv3-root px-12 py-10 text-slate-800";

const CvV3 = () => {
  const rolesOnSheetOne = cvData.experience.slice(0, sheetBreakAfter);
  const rolesOnSheetTwo = cvData.experience.slice(sheetBreakAfter);

  return (
    <>
      <Sheet className={sheetClass}>
        {/* ---------- Header ---------- */}
        <header>
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <h1 className="text-[30px] font-extrabold leading-none tracking-tight text-slate-900">
              {cvData.name}
            </h1>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-indigo-700">
              {cvData.title}
            </p>
          </div>
          <p className="mt-1.5 text-[12px] text-slate-600">{cvData.tagline}</p>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 border-y border-slate-300 py-1.5 text-[11px]">
            {cvData.contacts.map((c) => {
              const Icon = contactIcon[c.icon];
              return (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-1.5 text-slate-700 transition-colors hover:text-indigo-700"
                >
                  <Icon className="shrink-0 text-indigo-500" />
                  <span className="min-w-0 break-words">{c.label}</span>
                </a>
              );
            })}
          </div>

          <p className="mt-1.5 text-[11px] leading-snug text-slate-600">
            {cvData.availability}
          </p>
        </header>

        {/* ---------- Summary ---------- */}
        <section className="mt-3">
          <p className="text-[12px] leading-[1.45] text-slate-700">
            {cvData.summary}
          </p>
          {showFocusChips && (
            <div className="mt-2 flex flex-wrap gap-1">
              {cvData.focus.map((f) => (
                <span
                  key={f}
                  className="rounded border border-indigo-200 bg-indigo-50 px-1.5 font-mono text-[10.5px] font-medium text-indigo-800"
                >
                  {f}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* ---------- Selected work ---------- */}
        <section className="mt-4">
          <SectionTitle>Selected Work</SectionTitle>
          {cvData.projects.map((p) => (
            <Project key={p.name} item={p} />
          ))}
        </section>

        {/* ---------- Experience (continues on sheet two) ---------- */}
        <section className="mt-4">
          <SectionTitle>Experience</SectionTitle>
          {rolesOnSheetOne.map((e) => (
            <Role key={e.company} item={e} />
          ))}
        </section>
      </Sheet>

      <Sheet className={sheetClass} last>
        <section>
          {rolesOnSheetTwo.map((e) => (
            <Role key={e.company} item={e} />
          ))}
        </section>

        {/* ---------- Skills ---------- */}
        <section className="mt-4">
          <SectionTitle>Technical Skills</SectionTitle>
          <dl className="space-y-1">
            {cvData.skills.map((s) => (
              <div key={s.group} className="cv-entry flex gap-3">
                <dt className="w-[130px] shrink-0 text-[11.5px] font-bold text-slate-900">
                  {s.group}
                </dt>
                <dd className="text-[11.5px] leading-[1.4] text-slate-700">
                  {s.items}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Education, languages ---------- */}
        <section className="cv-entry mt-4">
          <SectionTitle>Education &amp; More</SectionTitle>
          <div className="space-y-1 text-[11.5px] text-slate-700">
            <div className="flex gap-3">
              <span className="w-[130px] shrink-0 font-bold text-slate-900">
                Education
              </span>
              <span>
                <a
                  href={cvData.education.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-indigo-700 hover:underline"
                >
                  {cvData.education.place}
                </a>
                <span className="text-slate-400"> — </span>
                {cvData.education.line}
              </span>
            </div>
            <div className="flex gap-3">
              <span className="w-[130px] shrink-0 font-bold text-slate-900">
                Languages
              </span>
              <span>{cvData.languages}</span>
            </div>
          </div>
        </section>
      </Sheet>
    </>
  );
};

export default CvV3;
