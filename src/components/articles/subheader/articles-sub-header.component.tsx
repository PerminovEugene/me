"use client";

import React from "react";
import { HeaderLevel } from "@/components/header/header-level.component";
import { HeaderConfig, HeaderConfigItem } from "@/components/header/config";
import { Connector } from "@/components/header/design";
import { LinkPane, PaneLink } from "@/components/header/link-pane.component";
import { series } from "@/app/articles/series";
import { articles } from "@/app/articles/articles";

/**
 * Written here, on the site — built from the same newest-first list the index
 * page renders, so the tree and the page can never fall out of order.
 */
export const articlesSubHeaderConfig: HeaderConfig = articles.map((article) => ({
  link: article.link,
  text: article.title,
  path: article.link.split("/").pop(),
  subHeaderComponent: null,
}));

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
      text="Blog"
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
