import TechStackComponent from "@/components/career/stack-list/tech-stack.component";
import { metadataBase } from "../../metadata";
import { Metadata } from "next";
import { H1 } from "@/components/main/h1.component";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: Tech stack page",
};

const TechStackPage = () => {
  return (
    <div className="print:p-0">
      <H1 text="Tech Stack" />
      <div className="w-full max-w-4xl space-y-6">
        <TechStackComponent />
      </div>
    </div>
  );
};

export default TechStackPage;
