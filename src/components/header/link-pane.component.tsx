import { ReactNode } from "react";
import { Pane } from "./design";

export type PaneLink = {
  href: string;
  text: string;
  /** Sits in the left column: an ordinal for a sequence, a mark for a channel. */
  marker?: ReactNode;
  /** Screen-reader label, when the visible text alone is too terse. */
  label?: string;
};

/**
 * A pane of rows that all leave the site. Same row geometry as the nav tree
 * so the column reads as one list, but no row can ever be "you are here" —
 * hence the trailing ↗ instead of the amber marker, matching how outbound
 * links are already drawn on the articles page.
 */
export const LinkPane = ({
  title,
  links,
}: {
  title: string;
  links: PaneLink[];
}) => (
  <Pane title={title} className="paint w-full py-3">
    <nav aria-label={title}>
      <ul className="flex flex-col">
        {links.map((link) => {
          const isHttp = link.href.startsWith("http");

          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-label={link.label}
                {...(isHttp
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={[
                  "group flex min-h-[44px] items-center gap-2 border-l-2 border-transparent py-2.5 pl-3 pr-3",
                  "lg:min-h-0 lg:py-1.5",
                  "font-mono text-[13px] text-fg transition-colors duration-150",
                  "hover:border-teal hover:bg-pane-2 hover:text-teal",
                ].join(" ")}
              >
                {link.marker !== undefined && (
                  <span
                    aria-hidden="true"
                    // Pinned to the first line once the row is a compact tree
                    // row; below lg the 44px target centres everything instead.
                    className="flex w-[18px] shrink-0 justify-center text-[11px] text-muted transition-colors duration-150 group-hover:text-teal lg:mt-[3px] lg:self-start"
                  >
                    {link.marker}
                  </span>
                )}
                <span className="min-w-0 flex-1 leading-snug">{link.text}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-rule transition-colors duration-150 group-hover:text-teal lg:self-start"
                >
                  ↗
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  </Pane>
);
