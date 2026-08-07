"use client";

import { headerConfig } from "./config";
import classNames from "classnames";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  HeaderLevel,
  type NavigationTransitionPhase,
} from "./header-level.component";
import HiddenArea from "./hidden-area.component";

const Header = ({
  transitionPhase,
}: {
  transitionPhase: NavigationTransitionPhase;
}) => {
  // Desktop keeps the tree open permanently — this only drives the drawer
  // below `md`, so the server can render it closed without a flash.
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isDrawerOpen) return;

    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [isDrawerOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsDrawerOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <HiddenArea
        isVisible={isDrawerOpen}
        onClick={() => setIsDrawerOpen(false)}
      />

      <header
        id="site-navigation"
        className={classNames(
          "fixed bottom-bar left-0 top-0 z-40 flex w-nav flex-col overflow-y-auto",
          // Below lg the toggle is fixed over this panel, so the tree starts
          // clear of it and the button reads as the drawer's own header.
          "border-r border-rule bg-bg px-4 pb-4 pt-20 lg:pt-5 print:hidden",
          "transition-transform duration-200 ease-out lg:translate-x-0",
          isDrawerOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <p className="chrome mb-5 truncate text-muted">
          evgeniiperminov<span className="text-rule">.dev</span>
        </p>

        <HeaderLevel
          headerConfig={headerConfig}
          text="Navigation"
          level={1}
          onSelected={() => setIsDrawerOpen(false)}
          transitionPhase={transitionPhase}
        />

      </header>

      <button
        type="button"
        aria-expanded={isDrawerOpen}
        aria-controls="site-navigation"
        className={classNames(
          "fixed left-3 top-3 z-40 flex min-h-[44px] items-center gap-2 lg:hidden print:hidden",
          "border border-rule bg-pane px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em]",
          "text-fg transition-colors hover:border-teal hover:text-teal"
        )}
        onClick={() => setIsDrawerOpen((open) => !open)}
      >
        <span aria-hidden="true" className="text-amber">
          {isDrawerOpen ? "▾" : "▸"}
        </span>
        Navigation
      </button>
    </>
  );
};

export default Header;
