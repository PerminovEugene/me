import { Metadata } from "next";
import Link from "next/link";
import { H1 } from "@/components/main/h1.component";
import { Pane } from "@/components/header/design";
import { StatusRows } from "@/components/main/status-rows.component";
import { KnownPaths } from "@/components/main/known-paths.component";
import RequestedPath from "@/components/main/requested-path.component";
import { routes } from "@/routing/routing";

/**
 * A 404 is a fact the server already produced, so the page reports it rather
 * than performing it: the status pane prints the code, the path that missed
 * and the plain reason, in the same key/value rows the mail receipt uses.
 * Below it, the paths that do resolve.
 *
 * Deliberately not indexed — and no canonical, since this page stands for
 * whatever URL was asked for, not for one of its own.
 */
export const metadata: Metadata = {
  title: "404 · No such page | Evgenii Perminov",
  description:
    "Nothing is served at this path on evgeniiperminov.dev. The sections that do exist are listed here.",
  robots: {
    index: false,
    follow: true,
  },
};

const NotFoundPage = () => {
  return (
    <div className="pb-8">
      <H1 text="No such page" />

      <Pane
        title="Exit status"
        meta="404"
        className="paint max-w-2xl px-5 pb-5 pt-7"
      >
        <StatusRows
          rows={[
            ["status", "404 not found"],
            ["path", <RequestedPath key="path" />],
            ["cause", "moved, mistyped, or never here in the first place"],
          ]}
        />

        <div className="my-5 h-px w-full bg-rule" />

        <p className="mb-5 text-[15px] leading-relaxed text-muted">
          Nothing is served at that path. A few URLs from the old site did move
          when it was rebuilt — if you followed a link from somewhere, the
          section you wanted is almost certainly still below.
        </p>

        <Link
          href={routes.main.link}
          className="inline-flex min-h-[44px] items-center justify-center border border-teal bg-pane-2 px-4 py-2.5 font-mono text-[13px] text-teal transition-colors hover:bg-teal hover:text-bg"
        >
          ← Back to home
        </Link>
      </Pane>

      <KnownPaths />
    </div>
  );
};

export default NotFoundPage;
