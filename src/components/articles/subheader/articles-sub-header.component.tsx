"use client";

import React from "react";
import { routes } from "@/routing/routing";
import { HeaderLevel } from "@/components/header/header-level.component";
import { HeaderConfig, HeaderConfigItem } from "@/components/header/config";
import { Connector } from "@/components/header/design";
import { LinkPane, PaneLink } from "@/components/header/link-pane.component";
import { series } from "@/app/articles/series";

const { solidityGasOptimizationArticleData } = routes.articles.next;

/** Written here, on the site. Mirrors what the articles index publishes. */
export const articlesSubHeaderConfig: HeaderConfig = [
  {
    link: solidityGasOptimizationArticleData.link,
    text: solidityGasOptimizationArticleData.text,
    path: "solidity-gas-optimization-1",
    subHeaderComponent: null,
  },
];

/**
 * The series is a real sequence — part 2 assumes part 1 — so the parts are
 * numbered, and they sit in their own pane because every one of them lands
 * on dev.to rather than here.
 */
const seriesLinks: PaneLink[] = series.flatMap((s) =>
  s.parts.map((part, index) => ({
    href: part.link,
    text: part.navTitle,
    marker: String(index + 1).padStart(2, "0"),
    label: part.title,
  })),
);

const ArticlesSubHeader = ({
  onSelected,
}: {
  onSelected: (item: HeaderConfigItem) => void;
}) => (
  <>
    <HeaderLevel
      headerConfig={articlesSubHeaderConfig}
      text="Articles"
      level={2}
      onSelected={onSelected}
    />

    <div className="animate-fadeIn">
      <Connector />
      <LinkPane title="Series · dev.to" links={seriesLinks} />
    </div>
  </>
);

export default ArticlesSubHeader;
