import {
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaGlobe,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { cvData, CvExperience, CvProject } from "./cv.data";

const contactIcon = {
  email: MdOutlineEmail,
  phone: FaPhone,
  location: FaMapMarkerAlt,
  github: FaGithub,
  linkedin: FaLinkedin,
  website: FaGlobe,
};

const SectionLabel = ({
  index,
  children,
}: {
  index: string;
  children: React.ReactNode;
}) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="font-mono text-[11px] font-semibold text-teal-600">
      {index}
    </span>
    <h2 className="text-[13px] font-bold uppercase tracking-[0.22em] text-slate-900">
      {children}
    </h2>
    <span className="h-px flex-1 bg-slate-200" />
  </div>
);

const Chip = ({ text }: { text: string }) => (
  <span className="rounded-full border border-slate-300 px-2 py-[1px] font-mono text-[10.5px] leading-tight text-slate-600">
    {text}
  </span>
);

const Role = ({ item, last }: { item: CvExperience; last: boolean }) => (
  <div
    className={`relative break-inside-avoid pl-6 ${last ? "" : "pb-5"}`}
  >
    {/* timeline rail + node */}
    {!last && (
      <span className="absolute left-[5px] top-2 bottom-0 w-px bg-slate-200 print:bg-slate-300" />
    )}
    <span className="absolute left-0 top-[5px] h-[11px] w-[11px] rounded-full border-2 border-teal-500 bg-white" />

    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-[14px] font-bold text-slate-900">
        {item.role}
        <span className="text-slate-400"> · </span>
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-teal-700 hover:underline"
          >
            {item.company}
          </a>
        ) : (
          <span className="font-bold text-slate-700">{item.company}</span>
        )}
      </h3>
      <span className="shrink-0 font-mono text-[11px] text-slate-500">
        {item.period}
      </span>
    </div>

    <div className="mb-1.5 font-mono text-[10.5px] uppercase tracking-wide text-slate-400">
      {item.location}
    </div>

    <ul className="space-y-1">
      {item.bullets.map((b, i) => (
        <li
          key={i}
          className="relative pl-3.5 text-[12px] leading-snug text-slate-700 before:absolute before:left-0 before:top-[8px] before:h-[3px] before:w-[3px] before:rounded-full before:bg-teal-500"
        >
          {b}
        </li>
      ))}
    </ul>

    <div className="mt-2 flex flex-wrap gap-1.5">
      {item.skills.map((s) => (
        <Chip key={s} text={s} />
      ))}
    </div>
  </div>
);

const Project = ({ item }: { item: CvProject }) => (
  <div className="break-inside-avoid">
    <div className="flex items-baseline gap-2">
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[12.5px] font-semibold text-teal-700 hover:underline"
      >
        {item.name}
      </a>
      <span className="font-mono text-[10px] uppercase tracking-wide text-slate-400">
        {item.stack}
      </span>
    </div>
    <p className="text-[11.5px] leading-snug text-slate-600">
      {item.description}
    </p>
  </div>
);

const CvV2 = () => {
  return (
    <div className="cvv2-root mx-auto w-full max-w-3xl bg-white px-8 py-8 text-slate-800 shadow-md sm:px-10 print:px-0 print:py-0 print:shadow-none">
      {/* ---------- Header ---------- */}
      <header className="border-b-2 border-slate-900 pb-4">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h1 className="text-[34px] font-extrabold leading-none tracking-tight text-slate-900">
            {cvData.name}
          </h1>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-teal-600">
            {cvData.title}
          </p>
        </div>
        <p className="mt-2 text-[12px] text-slate-500">{cvData.tagline}</p>

        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[11.5px]">
          {cvData.contacts.map((c) => {
            const Icon = contactIcon[c.icon];
            return (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-600 transition-colors hover:text-teal-700"
              >
                <Icon className="shrink-0 text-teal-500" />
                <span>{c.label}</span>
              </a>
            );
          })}
        </div>
      </header>

      {/* ---------- Summary ---------- */}
      <section className="mt-5">
        <p className="text-[12.5px] leading-relaxed text-slate-700">
          {cvData.summary}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {cvData.focus.map((f) => (
            <span
              key={f}
              className="rounded bg-teal-50 px-2 py-[2px] font-mono text-[10.5px] font-medium text-teal-800"
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section className="mt-7">
        <SectionLabel index="01">Experience</SectionLabel>
        {cvData.experience.map((item, i) => (
          <Role
            key={item.company}
            item={item}
            last={i === cvData.experience.length - 1}
          />
        ))}
      </section>

      {/* ---------- Projects ---------- */}
      <section className="mt-6 break-inside-avoid">
        <SectionLabel index="02">Selected Projects</SectionLabel>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 print:grid-cols-3">
          {cvData.projects.map((p) => (
            <Project key={p.name} item={p} />
          ))}
        </div>
      </section>

      {/* ---------- Education & Languages ---------- */}
      <section className="mt-6 break-inside-avoid">
        <SectionLabel index="03">Education &amp; Languages</SectionLabel>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between print:flex-row print:justify-between">
          <div>
            <a
              href={cvData.education.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12.5px] font-semibold text-teal-700 hover:underline"
            >
              {cvData.education.place}
            </a>
            <div className="text-[11.5px] text-slate-600">
              {cvData.education.line}
            </div>
          </div>
          <div className="text-[11.5px] text-slate-600">
            {cvData.languages}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CvV2;
