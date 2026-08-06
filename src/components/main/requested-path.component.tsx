"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { toShellPath } from "@/routing/shell-path";

/**
 * The path that missed, printed the way the status bar prints the one you are
 * on. The 404 is a static page — at build time there is no request to read —
 * so the value only exists in the browser, and the row holds a placeholder
 * until mount rather than rendering one path on the server and another here.
 */
const RequestedPath = () => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return <>{mounted ? toShellPath(pathname) : "…"}</>;
};

export default RequestedPath;
