"use client";

import React from "react";
import { HeaderLevel } from "@/components/header/header-level.component";
import { HeaderConfig, HeaderConfigItem } from "@/components/header/config";
import { routes } from "@/routing/routing";
import { learningRoutes } from "../learning.lib";

/**
 * The medium is the filter, and the navigation is where it lives — picking
 * Books is the same act as picking a branch of the tree, so the log itself
 * carries no medium control.
 *
 * Search comes first because it is the whole log, unfiltered: the row you
 * land on from the root nav, and the way back once a medium has narrowed
 * things down. It owns the empty segment — `/learning` has nothing at this
 * level — so it reads as selected exactly when no medium is.
 */
export const learningSubHeaderConfig: HeaderConfig = [
  {
    link: routes.learning.link,
    text: "Search",
    path: "",
    subHeaderComponent: null,
  },
  ...learningRoutes.map((route) => ({
    link: route.link,
    text: route.label,
    path: route.slug,
    subHeaderComponent: null,
  })),
];

const LearningSubHeader = ({
  onSelected,
}: {
  onSelected: (item: HeaderConfigItem) => void;
}) => (
  <HeaderLevel
    headerConfig={learningSubHeaderConfig}
    text="Learning"
    level={2}
    onSelected={onSelected}
  />
);

export default LearningSubHeader;
