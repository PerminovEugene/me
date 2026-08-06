"use client";

import { routes } from "@/routing/routing";
import React from "react";
import { HeaderLevel } from "@/components/header/header-level.component";
import { HeaderConfig, HeaderConfigItem } from "@/components/header/config";
import { Pane } from "@/components/header/design";

/** Terminal-plain action control: a command, not a pill button. */
const actionClasses =
  "flex w-full items-center justify-center gap-2 border border-teal/50 bg-teal/10 px-3 py-2 " +
  "font-mono text-[12px] text-teal transition-colors hover:bg-teal hover:text-bg";

/**
 * Every version downloads a pre-generated file from `public/files/cv` (see
 * `scripts/generate-cv-pdfs.mjs`) — the served PDF is the same sheet the page
 * renders, so the reader gets the document rather than a print dialog.
 */
const cvFile = (file: string) => {
  const DownloadCVSubHeader = () => (
    <Pane title="Actions" className="paint w-full p-3">
      <a href={`/files/cv/${file}`} download={file} className={actionClasses}>
        <span aria-hidden="true">↓</span> Download PDF
      </a>
    </Pane>
  );

  DownloadCVSubHeader.displayName = `DownloadCVSubHeader(${file})`;

  return DownloadCVSubHeader;
};

const { cv, cvV2, cvV3 } = routes.career.next;

export const cvVersionPaths = [
  "hand-crafted",
  "full-stack-engineer",
  "ai-engineer",
];

export const cvVersionsConfig: HeaderConfig = [
  {
    link: cv.link,
    text: cv.text,
    path: "hand-crafted",
    subHeaderComponent: cvFile("CV_Evgenii_Perminov_Complete.pdf"),
  },
  {
    link: cvV2.link,
    text: cvV2.text,
    path: "full-stack-engineer",
    subHeaderComponent: cvFile("CV_Evgenii_Perminov_Full_Stack.pdf"),
  },
  {
    link: cvV3.link,
    text: cvV3.text,
    path: "ai-engineer",
    subHeaderComponent: cvFile("CV_Evgenii_Perminov_AI_Engineer.pdf"),
  },
];

/**
 * The versions pane. It sits at the same tree depth as the Career pane above
 * it — the versions differ in the same path segment (`/career/ai-engineer`),
 * so it reads the same segment its parent row does.
 */
const CvVersionsSubHeader = ({
  onSelected,
}: {
  onSelected: (item: HeaderConfigItem) => void;
}) => (
  <HeaderLevel
    headerConfig={cvVersionsConfig}
    text="Versions"
    level={2}
    onSelected={onSelected}
  />
);

export default CvVersionsSubHeader;
