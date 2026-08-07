"use client";

import Link from "next/link";
import { createContext, useContext } from "react";
import { HeaderConfig, HeaderConfigItem } from "./config";
import classNames from "classnames";
import { Connector, Pane } from "./design";
import {
  useNavigationPath,
  useNavigationTransition,
} from "./navigation-path.context";

/**
 * True once an ancestor level is already animating this subtree, so a nested
 * level never fades a second time inside a fade that already covers it.
 */
const AnimatedBranchContext = createContext(false);

/**
 * One level of the navigation tree. Each level is a pane; the selected row
 * carries the amber marker, and an arrow drops to the pane for whatever
 * that row opened up.
 */
export const HeaderLevel = ({
  headerConfig,
  text,
  level,
  onSelected,
}: {
  headerConfig: HeaderConfig;
  level: number;
  text: string;
  onSelected: (item: HeaderConfigItem) => void;
}) => {
  const path = useNavigationPath();
  const { phase, fromPath, toPath } = useNavigationTransition();
  const isInsideAnimatedBranch = useContext(AnimatedBranchContext);

  // A URL that stops short of this level is the level's own index — the row
  // that owns `""` (Learning → Search) rather than no row at all.
  const segmentOf = (candidate: string) => candidate.split("/")[level] ?? "";
  const ownerOf = (segment: string) =>
    headerConfig.find(
      (item) => item.path === segment || !!item.matchPaths?.includes(segment),
    );

  const levelPath = segmentOf(path);
  const ownsLevelPath = (item: HeaderConfigItem) =>
    item.path === levelPath || !!item.matchPaths?.includes(levelPath);
  const subHeaderConfig = ownerOf(levelPath);
  // Rendered as an element, not called: the branch keeps its own hooks and
  // its own state instead of folding them into this level's render.
  const SubBranch = subHeaderConfig?.subHeaderComponent;

  // The branch below this level only leaves the screen when the navigation
  // actually replaces it. Picking a sibling deeper down — another CV version
  // — keeps this branch open, so it must not flash out and back in; the level
  // that owns the change animates instead.
  const branchOf = (candidate: string) =>
    ownerOf(segmentOf(candidate))?.subHeaderComponent ?? null;
  const isAnimating =
    phase !== "idle" &&
    !isInsideAnimatedBranch &&
    branchOf(fromPath) !== branchOf(toPath);

  return (
    <div className="w-full">
      <Pane title={text} className="paint w-full py-3">
        <nav>
          <ul className="flex flex-col">
            {headerConfig.map((item) => {
              const isSelected =
                ownsLevelPath(item) || item.link === `/${levelPath}`;

              return (
                <li key={item.link}>
                  <Link
                    href={item.link}
                    // Selected marks the whole active branch, so only the row
                    // that actually points at the open page announces itself
                    // as the current one.
                    aria-current={item.link === path ? "page" : undefined}
                    onClick={() => onSelected(item)}
                    className={classNames(
                      // Roomy enough to hit with a thumb in the drawer; back
                      // to a tight tree row once it is a pointer target.
                      "group flex min-h-[44px] items-center gap-2 border-l-2 py-2.5 pl-3 pr-3",
                      "lg:min-h-0 lg:py-1.5",
                      "font-mono text-[13px] transition-colors duration-150",
                      isSelected
                        ? "border-amber bg-pane-2 text-amber"
                        : "border-transparent text-fg hover:border-teal hover:bg-pane-2 hover:text-teal"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={classNames(
                        "transition-opacity duration-150",
                        isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      )}
                    >
                      ▸
                    </span>
                    {item.text}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Pane>

      {SubBranch && (
        <div
          className={classNames("navigation-branch", {
            "navigation-branch--exiting": isAnimating && phase === "exiting",
            "navigation-branch--entering": isAnimating && phase === "entering",
          })}
        >
          <AnimatedBranchContext.Provider
            value={isInsideAnimatedBranch || isAnimating}
          >
            <Connector />
            <SubBranch onSelected={onSelected} />
          </AnimatedBranchContext.Provider>
        </div>
      )}
    </div>
  );
};
