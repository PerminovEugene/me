import { metadataBase } from "../../../metadata";
import { Metadata } from "next";
import CvV3 from "@/components/career/cv-v3/cv-v3.component";
import { SheetPageRule } from "@/components/career/cv-sheet.component";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: CV — Applied AI / Retrieval Engineer",
  description:
    "CV of Evgenii Perminov — Applied AI / Retrieval Engineer: RAG pipelines, chunking and embeddings, hybrid dense and BM25 search, reranking and retrieval evaluation, on top of 11 years of Node.js/TypeScript distributed backends.",
};

const CVv3Page = () => {
  return (
    <div className="overflow-x-auto print:overflow-visible print:p-0">
      <SheetPageRule />
      <CvV3 />
    </div>
  );
};

export default CVv3Page;
