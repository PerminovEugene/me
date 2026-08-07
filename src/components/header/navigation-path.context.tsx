"use client";

import { createContext, ReactNode, useContext } from "react";
import { usePathname } from "next/navigation";

const NavigationPathContext = createContext<string | null>(null);

/**
 * Lets the navigation render a short-lived, previous route while its branch
 * leaves the screen. The page can move on immediately; only the navigation
 * tree uses this deliberately delayed path.
 */
export const NavigationPathProvider = ({
  pathname,
  children,
}: {
  pathname: string;
  children: ReactNode;
}) => (
  <NavigationPathContext.Provider value={pathname}>
    {children}
  </NavigationPathContext.Provider>
);

export const useNavigationPath = () => {
  const pathname = usePathname();
  return useContext(NavigationPathContext) ?? pathname;
};
