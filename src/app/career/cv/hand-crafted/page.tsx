import { metadataBase } from "../../../metadata";
import { Metadata } from "next";
import Experience from "@/components/career/cv/experience/experience.component";
import BaseInfo from "@/components/career/cv/base-info/base-info";
import Skills from "@/components/career/cv/skills/skills.component";
import Education from "@/components/career/cv/education/education.component";
import Languages from "@/components/career/cv/languages/languages.component";
import Summary from "@/components/career/cv/summary/summary.component";
import Content from "@/components/career/cv/content-block/content-block.component";
import Sheet, { SheetPageRule } from "@/components/career/cv-sheet.component";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: CV",
};

/** Two columns of the printed sheet: experience runs wide, skills run narrow. */
const Columns = ({
  main,
  side,
}: {
  main: React.ReactNode;
  side: React.ReactNode;
}) => (
  <div className="flex flex-row gap-4">
    <div className="w-4/6">{main}</div>
    <div className="w-2/6">{side}</div>
  </div>
);

const CVPage = () => {
  return (
    // The sheets are a fixed pixel size, so a narrow viewport scrolls the
    // paper rather than reflowing it — the layout on screen is the layout
    // that prints.
    <div className="overflow-x-auto print:overflow-visible print:p-0">
      <SheetPageRule />
      <Sheet className="p-6">
        <BaseInfo />
        <Content title="Summary">
          <Summary />
        </Content>
        <Columns
          main={
            <Content title="Experience">
              <Experience page={0} />
            </Content>
          }
          side={
            <Content title="Skills">
              <Skills page={0} />
            </Content>
          }
        />
      </Sheet>
      <Sheet className="p-6" last>
        <Columns
          main={
            <>
              <Content title="Experience (continued)">
                <Experience page={1} />
              </Content>
              <Content title="Education">
                <Education />
              </Content>
            </>
          }
          side={
            <>
              <Content title="Skills (continued)">
                <Skills page={1} />
              </Content>
              <Content title="Languages">
                <Languages />
              </Content>
              {/* Pet Projects is deliberately not printed. It sat last in this
                  column, which is where sheet two runs out of paper, and the
                  section the Architecture group needed room for was this one.
                  Nothing was lost from the file: the projects still carry
                  `visibleOnCv` and their full stacks feed /career/tech-stack,
                  and `pet-projects.component.tsx` is intact - restoring the
                  section is this block and its import. */}
            </>
          }
        />
      </Sheet>
    </div>
  );
};

export default CVPage;
