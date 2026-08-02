import { metadataBase } from "../../metadata";
import { Metadata } from "next";
import CvV2 from "@/components/career/cv-v2/cv-v2.component";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: CV",
  description:
    "CV of Evgenii Perminov — Staff Full-stack Engineer. Node.js/TypeScript backends, RAG/LLM pipelines, event-driven microservices and cloud-native delivery.",
};

const CVv2Page = () => {
  return (
    <div className="p-4 print:p-0">
      <CvV2 />
    </div>
  );
};

export default CVv2Page;
