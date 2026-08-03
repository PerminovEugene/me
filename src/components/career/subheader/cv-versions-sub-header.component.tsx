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

const CVSubHeader = () => (
  <Pane title="Actions" className="paint w-full p-3">
    <a
      href="/files/Evgenii_Perminov_CV_2026.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className={actionClasses}
    >
      <span aria-hidden="true">↓</span> Download PDF
    </a>
  </Pane>
);

/**
 * Shared by the print-rendered CVs (v2, v3): the page itself is the document,
 * so the browser's print dialog produces the PDF. Same label as the static-file
 * CV — from the reader's side the outcome is identical.
 */
const PrintCVSubHeader = () => (
  <Pane title="Actions" className="paint w-full p-3">
    <button
      type="button"
      onClick={() => window.print()}
      className={actionClasses}
    >
      <span aria-hidden="true">↓</span> Download PDF
    </button>
  </Pane>
);

const { cv, cvV2, cvV3 } = routes.career.next;

export const cvVersionPaths = ["CV", "CV-v2", "CV-v3"];

export const cvVersionsConfig: HeaderConfig = [
  {
    link: cv.link,
    text: cv.text,
    path: "CV",
    subHeaderComponent: CVSubHeader,
  },
  {
    link: cvV2.link,
    text: cvV2.text,
    path: "CV-v2",
    subHeaderComponent: PrintCVSubHeader,
  },
  {
    link: cvV3.link,
    text: cvV3.text,
    path: "CV-v3",
    subHeaderComponent: PrintCVSubHeader,
  },
];

/**
 * The versions pane. It sits at the same tree depth as the Career pane above
 * it — the versions differ in the same path segment (`/career/CV-v2`), so it
 * reads the same segment its parent row does.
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
