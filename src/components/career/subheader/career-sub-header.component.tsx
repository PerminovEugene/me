"use client";

import { routes } from "@/routing/routing";
import React from "react";
import { HeaderLevel } from "@/components/header/header-level.component";
import { HeaderConfig, HeaderConfigItem } from "@/components/header/config";
import CvVersionsSubHeader from "./cv-versions-sub-header.component";

const { cv, techStack } = routes.career.next;

export const careerSubHeaderConfig: HeaderConfig = [
  {
    // The next URL segment owns the CV branch; the pane below selects the
    // individual version from the following segment.
    link: cv.link,
    text: "CV",
    path: "cv",
    subHeaderComponent: CvVersionsSubHeader,
  },
  {
    link: techStack.link,
    text: techStack.text,
    path: "tech-stack",
    subHeaderComponent: null,
  },
];

const CareerSubHeader = ({
  onSelected,
}: {
  onSelected: (item: HeaderConfigItem) => void;
}) => (
  <HeaderLevel
    headerConfig={careerSubHeaderConfig}
    text="Career"
    level={2}
    onSelected={onSelected}
  />
);

export default CareerSubHeader;
