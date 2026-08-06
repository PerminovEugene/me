"use client";

import { routes } from "@/routing/routing";
import React from "react";
import { HeaderLevel } from "@/components/header/header-level.component";
import { HeaderConfig, HeaderConfigItem } from "@/components/header/config";
import CvVersionsSubHeader, {
  cvVersionPaths,
} from "./cv-versions-sub-header.component";

const { cv, allStack } = routes.career.next;

export const careerSubHeaderConfig: HeaderConfig = [
  {
    // One CV in this pane. Picking a version is the next step down the tree,
    // so all three version routes keep this row selected.
    link: cv.link,
    text: "CV",
    path: "hand-crafted",
    matchPaths: cvVersionPaths,
    subHeaderComponent: CvVersionsSubHeader,
  },
  {
    link: allStack.link,
    text: allStack.text,
    path: "all-stack",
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
