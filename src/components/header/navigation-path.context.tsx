"use client";

import { createContext, ReactNode, useContext, useMemo } from "react";
import { usePathname } from "next/navigation";

export type NavigationTransitionPhase = "idle" | "exiting" | "entering";

export type NavigationTransition = {
  phase: NavigationTransitionPhase;
  /** The route the tree is leaving, and the one it is heading for. */
  fromPath: string;
  toPath: string;
};

type NavigationState = {
  path: string;
  transition: NavigationTransition;
};

const NavigationPathContext = createContext<NavigationState | null>(null);

/**
 * Lets the navigation render a short-lived, previous route while its branch
 * leaves the screen. The page can move on immediately; only the navigation
 * tree uses this deliberately delayed path.
 *
 * Both ends of the move travel with it, so each level of the tree can tell
 * whether the navigation swaps the branch below it or only moves the marker
 * within it.
 */
export const NavigationPathProvider = ({
  pathname,
  phase,
  fromPath,
  toPath,
  children,
}: {
  pathname: string;
  phase: NavigationTransitionPhase;
  fromPath: string;
  toPath: string;
  children: ReactNode;
}) => {
  const value = useMemo(
    () => ({ path: pathname, transition: { phase, fromPath, toPath } }),
    [pathname, phase, fromPath, toPath],
  );

  return (
    <NavigationPathContext.Provider value={value}>
      {children}
    </NavigationPathContext.Provider>
  );
};

export const useNavigationPath = () => {
  const pathname = usePathname();
  return useContext(NavigationPathContext)?.path ?? pathname;
};

export const useNavigationTransition = (): NavigationTransition => {
  const pathname = usePathname();
  return (
    useContext(NavigationPathContext)?.transition ?? {
      phase: "idle",
      fromPath: pathname,
      toPath: pathname,
    }
  );
};
