import {
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaGlobe,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { cvData, CvExperience } from "./cv.data";
import Sheet from "../cv-sheet.component";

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
    <span className="font-mono text-[13px] font-semibold text-teal-600">
      {index}
    </span>
    <h2 className="text-[15px] font-bold uppercase tracking-[0.2em] text-slate-900">
      {children}
    </h2>
    <span className="h-px flex-1 bg-slate-200" />
  </div>
);

const Chip = ({ text }: { text: string }) => (
  <span className="rounded-full border border-slate-300 px-2.5 py-[2px] font-mono text-[12px] leading-tight text-slate-700">
    {text}
  </span>
);

const Role = ({ item, last }: { item: CvExperience; last: boolean }) => (
  <div className={`relative pl-7 ${last ? "" : "pb-5"}`}>
    {/* timeline rail + node */}
    {!last && (
      <span className="absolute left-[6px] top-2.5 bottom-0 w-[2px] bg-slate-200 print:bg-slate-300" />
    )}
    <span className="absolute left-0 top-[6px] h-[13px] w-[13px] rounded-full border-2 border-teal-500 bg-white" />

    <div className="break-inside-avoid">
      {/* The period is nowrap, so on a narrow phone it drops to its own
          line rather than forcing the row past the page edge. */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="text-[16.5px] font-bold text-slate-900">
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
        <span className="shrink-0 whitespace-nowrap font-mono text-[13px] text-slate-600">
          {item.period}
        </span>
      </div>

      <div className="font-mono text-[12px] uppercase tracking-wide text-slate-500">
        {item.location}
      </div>
    </div>
    <div className="h-2" />

    <ul className="space-y-2">
      {item.bullets.map((b, i) => (
        <li
          key={i}
          className="relative pl-4 text-[14px] leading-relaxed text-slate-700 before:absolute before:left-0 before:top-[9px] before:h-[5px] before:w-[5px] before:rounded-full before:bg-teal-500"
        >
          {b}
        </li>
      ))}
    </ul>

    <div className="mt-3 flex flex-wrap gap-2">
      {item.skills.map((s) => (
        <Chip key={s} text={s} />
      ))}
    </div>
  </div>
);

const { sheetBreakAfter } = cvData.layout;

const CvV2 = () => {
  const sheetOne = cvData.experience.slice(0, sheetBreakAfter);
  const sheetTwo = cvData.experience.slice(sheetBreakAfter);

  return (
    <>
      <Sheet className="cvv2-root px-12 py-10 text-slate-800">
        {/* ---------- Header ---------- */}
        <header className="border-b-2 border-slate-900 pb-4">
          <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <h1 className="text-[36px] font-extrabold leading-none tracking-tight text-slate-900">
              {cvData.name}
            </h1>
            <p className="font-mono text-[14px] font-medium uppercase tracking-[0.16em] text-teal-600">
              {cvData.title}
            </p>
          </div>
          <p className="mt-2 text-[14px] text-slate-600">{cvData.tagline}</p>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13.5px]">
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
        <section className="mt-6">
          <p className="text-[14.5px] leading-relaxed text-slate-700">
            {cvData.summary}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {cvData.focus.map((f) => (
              <span
                key={f}
                className="rounded bg-teal-50 px-2.5 py-[3px] font-mono text-[12px] font-medium text-teal-800"
              >
                {f}
              </span>
            ))}
          </div>
        </section>

        {/* ---------- Experience (continues on sheet two) ---------- */}
        <section className="mt-7">
          <SectionLabel index="01">Experience</SectionLabel>
          {sheetOne.map((item) => (
            <Role key={item.company} item={item} last={false} />
          ))}
        </section>
      </Sheet>

      <Sheet className="cvv2-root px-12 py-10 text-slate-800" last>
        <section>
          {sheetTwo.map((item, i) => (
            <Role
              key={item.company}
              item={item}
              last={i === sheetTwo.length - 1}
            />
          ))}
        </section>

        {/* ---------- Education & Languages ---------- */}
        <section className="mt-7">
          <SectionLabel index="02">Education &amp; Languages</SectionLabel>
          <div className="flex flex-row items-baseline justify-between gap-2">
            <div>
              <a
                href={cvData.education.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-semibold text-teal-700 hover:underline"
              >
                {cvData.education.place}
              </a>
              <div className="text-[13px] text-slate-600">
                {cvData.education.line}
              </div>
            </div>
            <div className="text-[13px] text-slate-600">{cvData.languages}</div>
          </div>
        </section>
      </Sheet>
    </>
  );
};

export default CvV2;
