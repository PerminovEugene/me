"use client";

import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
import { toShellPath } from "@/routing/shell-path";
import { useNavigationPath } from "@/components/header/navigation-path.context";

/**
 * The persistent bottom bar, borrowed from tmux: where you are on the left,
 * what you can do here in the middle, where to find me on the right.
 * It replaces the footer — a status line is a footer that earns its keep.
 */

// What each section offers, in the bar's own voice. Keyed by first path
// segment; the CV pages get their action called out by full path.
const hints: Record<string, string> = {
  "": "Four sections · pick one from the navigation on the left",
  career: "Eleven years, laid out end to end",
  learning: "What I'm working through · filter by tag",
  blog: "Notes from the things I broke first",
  contacts: "The form reaches my inbox directly",
};

const pathHints: Record<string, string> = {
  "/career/cv/hand-crafted": "Download this CV as a PDF from the Actions pane",
  "/career/cv/full-stack-engineer":
    "Download this CV as a PDF from the Actions pane",
  "/career/cv/ai-engineer": "Download this CV as a PDF from the Actions pane",
  "/career/tech-stack": "Pick a technology to see where I used it",
  "/contacts/thank-you": "Message received — I'll reply from Tallinn",
};

const StatusBar = () => {
  const pathname = useNavigationPath();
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
          <a
            href="https://www.threads.com/@taxem_tbma"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full items-center gap-1.5 px-2 text-muted transition-colors hover:text-teal lg:px-0"
            aria-label="Threads profile"
          >
            <FaThreads size={12} />
            <span className="hidden sm:inline">threads</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default StatusBar;
