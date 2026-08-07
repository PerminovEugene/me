import { metadataBase } from "../../../metadata";
import { Metadata } from "next";
import CvV2 from "@/components/career/cv-v2/cv-v2.component";
import { SheetPageRule } from "@/components/career/cv-sheet.component";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: CV",
  description:
    "CV of Evgenii Perminov — Principal Full-Stack Engineer. Node.js/TypeScript backends, RAG/LLM pipelines, event-driven microservices and cloud-native delivery.",
};

const CVv2Page = () => {
  return (
    <div className="overflow-x-auto print:overflow-visible print:p-0">
      <SheetPageRule />
      <CvV2 />
    </div>
  );
};

export default CVv2Page;
