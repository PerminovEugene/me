import { metadataBase } from "../../metadata";
import { Metadata } from "next";
import CvV2 from "@/components/career/cv-v2/cv-v2.component";
import PrintButton from "@/components/career/cv-v2/print-button.component";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: CV (Node.js & AI)",
  description:
    "CV of Evgenii Perminov — Senior Node.js & AI Engineer. RAG pipelines, LLM integration, event-driven microservices and cloud-native delivery.",
};

const CVv2Page = () => {
  return (
    <div className="p-4 print:p-0">
      <div className="mx-auto mb-4 flex w-full max-w-4xl items-center justify-between print:hidden">
        <p className="text-sm text-slate-500">
          Node.js &amp; AI focused · fits 2 A4 pages when printed
        </p>
        <PrintButton />
      </div>
      <CvV2 />
    </div>
  );
};

export default CVv2Page;
