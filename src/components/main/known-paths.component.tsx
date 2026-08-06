import Link from "next/link";
import { Pane } from "@/components/header/design";
import { routes } from "@/routing/routing";
import { toShellPath } from "@/routing/shell-path";

/**
 * What the site does serve, listed the way a shell answers after a path
 * misses: the paths themselves, spelled as the status bar spells them, one
 * per row. It is the recovery half of the 404 and the error page — the nav
 * tree is already on screen, but on a dead path a reader wants the working
 * ones named outright rather than a tree to go hunting through.
 *
 * Rows use the geometry of `LinkPane`, minus the `↗`: these all stay here.
 */
const paths: { href: string; blurb: string }[] = [
  {
    href: routes.main.link,
    blurb: "Who I am, and the map of everything below",
  },
  {
    href: routes.career.next.cv.link,
    blurb: "Eleven years, role by role — three CVs of it",
  },
  {
    href: routes.career.next.allStack.link,
    blurb: "Every technology, mapped to where I actually used it",
  },
  {
    href: routes.learning.link,
    blurb: "Books, courses and videos — running, finished, dropped",
  },
  {
    href: routes.articles.link,
    blurb: "Notes from the things I broke first",
  },
  {
    href: routes.contacts.link,
    blurb: "A form that lands in my inbox",
  },
];

export const KnownPaths = () => (
  <Pane title="Known paths" className="paint mt-10 w-full py-3">
    <nav aria-label="Known paths">
      <ul className="flex flex-col">
        {paths.map(({ href, blurb }) => (
          <li key={href}>
            <Link
              href={href}
              className="group flex min-h-[44px] flex-col justify-center gap-x-5 border-l-2 border-transparent px-3 py-2.5 transition-colors duration-150 hover:border-teal hover:bg-pane-2 sm:flex-row sm:items-baseline lg:min-h-0 lg:py-2"
            >
              <span className="font-mono text-[13px] leading-snug text-fg transition-colors duration-150 group-hover:text-teal sm:w-44 sm:shrink-0">
                {toShellPath(href)}
              </span>
              <span className="min-w-0 flex-1 text-[14px] leading-snug text-muted">
                {blurb}
              </span>
              <span
                aria-hidden="true"
                className="hidden shrink-0 font-mono text-[13px] text-rule transition-colors duration-150 group-hover:text-teal sm:block"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  </Pane>
);
