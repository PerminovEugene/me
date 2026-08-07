"use client";

import classNames from "classnames";
import {
  ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import Header from "@/components/header/header.component";
import {
  NavigationPathProvider,
  type NavigationTransitionPhase,
} from "@/components/header/navigation-path.context";
import StatusBar from "@/components/status-bar/status-bar.component";
import Main from "./main.component";

const ROUTE_EXIT_MS = 180;
const ROUTE_ENTER_MS = 280;

/**
 * Keeps the outgoing route alive long enough to leave the screen, then swaps
 * the page, navigation tree and status path together before the incoming
 * route enters.
 */
const RouteTransitionShell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const [displayedPathname, setDisplayedPathname] = useState(pathname);
  const displayedPathnameRef = useRef(pathname);
  const [transitionPhase, setTransitionPhase] =
    useState<NavigationTransitionPhase>("idle");
  // Both ends of the current move, so the navigation tree can animate only
  // the branch the move actually swaps.
  const [transitionPaths, setTransitionPaths] = useState({
    from: pathname,
    to: pathname,
  });
  const routerContext = useContext(LayoutRouterContext);
  const frozenRouterContextRef = useRef(routerContext);
  const hasPendingRoute = pathname !== displayedPathname;
  const contentRouterContext =
    hasPendingRoute || transitionPhase === "exiting"
      ? frozenRouterContextRef.current
      : routerContext;

  useLayoutEffect(() => {
    if (!hasPendingRoute && transitionPhase !== "exiting") {
      frozenRouterContextRef.current = routerContext;
    }
  }, [hasPendingRoute, routerContext, transitionPhase]);

  useEffect(() => {
    const outgoingPathname = displayedPathnameRef.current;

    if (pathname === outgoingPathname) return;

    setTransitionPaths({ from: outgoingPathname, to: pathname });

    let exitTimer: number | undefined;
    let enterTimer: number | undefined;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const showIncomingRoute = () => {
      displayedPathnameRef.current = pathname;
      setDisplayedPathname(pathname);

      if (reduceMotion) {
        setTransitionPhase("idle");
        return;
      }

      setTransitionPhase("entering");
      enterTimer = window.setTimeout(
        () => setTransitionPhase("idle"),
        ROUTE_ENTER_MS,
      );
    };

    if (reduceMotion) {
      showIncomingRoute();
    } else {
      setTransitionPhase("exiting");
      exitTimer = window.setTimeout(showIncomingRoute, ROUTE_EXIT_MS);
    }

    return () => {
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (enterTimer !== undefined) window.clearTimeout(enterTimer);
    };
  }, [pathname]);

  return (
    <NavigationPathProvider
      pathname={displayedPathname}
      phase={transitionPhase}
      fromPath={transitionPaths.from}
      toPath={transitionPaths.to}
    >
      <Header />
      <Main>
        <LayoutRouterContext.Provider value={contentRouterContext}>
          <div
            className={classNames("route-content", {
              "route-content--exiting": transitionPhase === "exiting",
              "route-content--entering": transitionPhase === "entering",
            })}
          >
            {children}
          </div>
        </LayoutRouterContext.Provider>
      </Main>
      <StatusBar />
    </NavigationPathProvider>
  );
};

export default RouteTransitionShell;
