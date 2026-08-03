"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";

/**
 * The persistent bottom bar, borrowed from tmux: where you are on the left,
 * what you can do here in the middle, local time on the right.
 * It replaces the footer — a status line is a footer that earns its keep.
 */

// What each section offers, in the bar's own voice. Keyed by first path
// segment; the CV pages get their action called out by full path.
const hints: Record<string, string> = {
  "": "four sections · pick one from the tree",
  career: "eleven years, laid out end to end",
  articles: "notes from the things I broke first",
  contacts: "the form reaches my inbox directly",
};

const pathHints: Record<string, string> = {
  "/career/CV": "download the PDF from the tree",
  "/career/CV-v2": "download the PDF from the tree",
  "/career/CV-v3": "download the PDF from the tree",
  "/career/all-stack": "pick a technology to see where I used it",
  "/contacts/thank-you": "message received — I'll reply from Tallinn",
};

/** `/career/CV` reads as a shell path: `~/career/cv`. */
const toShellPath = (pathname: string) => {
  if (pathname === "/") return "~";
  return "~" + pathname.toLowerCase();
};

const Clock = () => {
  // Rendered client-side only: the server has no idea what time it is in
  // Tallinn, and a mismatch here would be a hydration error.
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Tallinn",
        }).format(new Date())
      );

    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums text-muted">
      TLL {time ?? "--:--"} <span className="cursor-block" />
    </span>
  );
};

const StatusBar = () => {
  const pathname = usePathname();
  const section = pathname.split("/")[1] ?? "";
  const hint = pathHints[pathname] ?? hints[section] ?? "";

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 print:hidden border-t border-rule bg-pane">
      <div className="flex h-bar items-center gap-3 pl-3 pr-1 font-mono text-[11px] leading-none lg:gap-4 lg:pr-3">
        <span className="max-w-[45vw] truncate bg-amber px-2 py-[5px] font-bold tracking-[0.12em] text-bg sm:max-w-none">
          {toShellPath(pathname)}
        </span>

        <span className="hidden truncate text-muted lg:block">{hint}</span>

        <div className="ml-auto flex h-full items-center gap-1 lg:gap-4">
          <a
            href="https://github.com/PerminovEugene"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full items-center gap-1.5 px-2 text-muted transition-colors hover:text-teal lg:px-0"
            aria-label="GitHub profile"
          >
            <FaGithub size={12} />
            <span className="hidden sm:inline">github</span>
          </a>
          <a
            href="https://www.linkedin.com/in/Eugene-Perminov/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full items-center gap-1.5 px-2 text-muted transition-colors hover:text-teal lg:px-0"
            aria-label="LinkedIn profile"
          >
            <FaLinkedinIn size={12} />
            <span className="hidden sm:inline">linkedin</span>
          </a>
          <Clock />
        </div>
      </div>
    </footer>
  );
};

export default StatusBar;
