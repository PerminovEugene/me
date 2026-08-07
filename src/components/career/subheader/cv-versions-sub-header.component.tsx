"use client";

import { routes } from "@/routing/routing";
import React from "react";
import { HeaderLevel } from "@/components/header/header-level.component";
import { HeaderConfig, HeaderConfigItem } from "@/components/header/config";
import { Pane } from "@/components/header/design";
import { useNavigationPath } from "@/components/header/navigation-path.context";

/** Terminal-plain action control: a command, not a pill button. */
const actionClasses =
  "flex w-full items-center justify-center gap-2 border border-teal/50 bg-teal/10 px-3 py-2 " +
  "font-mono text-[12px] text-teal transition-colors hover:bg-teal hover:text-bg";

/**
 * Every version downloads a pre-generated file from `public/files/cv` (see
 * `scripts/generate-cv-pdfs.mjs`) — the served PDF is the same sheet the page
 * renders, so the reader gets the document rather than a print dialog.
 */
const cvFiles: Record<string, string> = {
  "hand-crafted": "CV_Evgenii_Perminov.pdf",
  "full-stack-engineer": "CV_Evgenii_Perminov_Full_Stack.pdf",
  "ai-engineer": "CV_Evgenii_Perminov_AI_Engineer.pdf",
};

/**
 * One pane for all three versions, reading the file off the open route: the
 * versions are siblings, so moving between them must only move the marker —
 * a pane per version would tear this one down and build it back on every
 * switch.
 */
const DownloadCVSubHeader = () => {
  const version = useNavigationPath().split("/")[3] ?? "";
  const file = cvFiles[version];

  if (!file) return null;

  return (
    <Pane title="Actions" className="paint w-full p-3">
      <a href={`/files/cv/${file}`} download={file} className={actionClasses}>
        <span aria-hidden="true">↓</span> Download PDF
      </a>
    </Pane>
  );
};

const { cv, cvV2, cvV3 } = routes.career.next;

export const cvVersionsConfig: HeaderConfig = [
  {
    link: cv.link,
    text: cv.text,
    path: "hand-crafted",
    subHeaderComponent: DownloadCVSubHeader,
  },
  {
    link: cvV2.link,
    text: cvV2.text,
    path: "full-stack-engineer",
    subHeaderComponent: DownloadCVSubHeader,
  },
  {
    link: cvV3.link,
    text: cvV3.text,
    path: "ai-engineer",
    subHeaderComponent: DownloadCVSubHeader,
  },
];

/**
 * The versions pane reads the segment after `/career/cv`, where the three
 * versions differ from one another.
 */
const CvVersionsSubHeader = ({
  onSelected,
}: {
  onSelected: (item: HeaderConfigItem) => void;
}) => (
  <HeaderLevel
    headerConfig={cvVersionsConfig}
    text="Versions"
    level={3}
    onSelected={onSelected}
  />
);

export default CvVersionsSubHeader;
