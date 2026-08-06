"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { H1 } from "@/components/main/h1.component";
import { Pane } from "@/components/header/design";
import { StatusRows } from "@/components/main/status-rows.component";
import { KnownPaths } from "@/components/main/known-paths.component";
import { routes } from "@/routing/routing";
import { toShellPath } from "@/routing/shell-path";

/**
 * What a page shows when it threw. Same instrument as the 404 — a status pane
 * over the list of paths that work — because to a reader the two failures are
 * the same event: the thing they asked for is not on screen.
 *
 * The digest is the one identifier worth printing: it is the key the server
 * logged the real stack trace under, so quoting it back to me is enough to
 * find it. In production Next replaces the message of a server-side error with
 * a generic string before it reaches the browser, so nothing here can leak an
 * internal detail that Next did not already decide to send.
 *
 * A thrown error is not an outcome to retry silently, so the recovery is
 * explicit: `reset()` re-renders this route's tree without a full reload.
 */
const ErrorPage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  const pathname = usePathname();

  // The boundary swallows it otherwise, and a client-side error that never
  // reaches the console is one nobody can debug.
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="pb-8">
      <H1 text="Something went wrong" />

      <Pane
        title="Exit status"
        meta="500"
        className="paint max-w-2xl px-5 pb-5 pt-7"
      >
        <StatusRows
          rows={[
            ["status", "unhandled exception"],
            ["path", toShellPath(pathname)],
            ["digest", error.digest ?? "not recorded"],
            ...(error.message
              ? ([["message", error.message]] as [string, string][])
              : []),
          ]}
        />

        <div className="my-5 h-px w-full bg-rule" />

        <p className="mb-5 text-[15px] leading-relaxed text-muted">
          This one is on me, not on you — the page failed while rendering.
          Trying again often works, since a good share of these are transient.
          If it does not, the contact form still reaches my inbox, and the
          digest above is what I need to find it in the logs.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] items-center justify-center border border-teal bg-pane-2 px-4 py-2.5 font-mono text-[13px] text-teal transition-colors hover:bg-teal hover:text-bg"
          >
            ↻ Try again
          </button>
          <Link
            href={routes.main.link}
            className="inline-flex min-h-[44px] items-center justify-center border border-rule bg-pane-2 px-4 py-2.5 font-mono text-[13px] text-muted transition-colors hover:border-teal hover:text-teal"
          >
            ← Back to home
          </Link>
        </div>
      </Pane>

      <KnownPaths />
    </div>
  );
};

export default ErrorPage;
