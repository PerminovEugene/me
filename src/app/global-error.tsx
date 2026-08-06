"use client";

import { useEffect } from "react";
import "./globals.css";
import { Pane } from "@/components/header/design";
import { StatusRows } from "@/components/main/status-rows.component";

/**
 * The last resort: this replaces the root layout, so it runs when the shell
 * itself — header, nav, status bar — failed to render. It has to supply its
 * own `<html>` and `<body>`, and it cannot inherit anything the layout set up.
 *
 * That includes the webfonts: `next/font` injects `--font-jb-mono` through the
 * layout's body class, which does not exist here, so mono text falls back to
 * the system monospace. Tokens and the pane still come from `globals.css`,
 * imported here directly, so the page is recognisably the same site.
 *
 * Recovery is a full reload rather than a `<Link>` — with the root tree dead,
 * client-side navigation has nothing intact to navigate.
 */
const GlobalError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-bg text-fg antialiased">
        <div className="flex min-h-screen flex-col">
          <div className="mx-auto flex w-full max-w-2xl grow items-center px-4 py-16 sm:px-6">
            <div className="w-full">
              <h1 className="mb-8 border-l-2 border-amber pl-3 font-mono text-2xl font-bold leading-tight tracking-tight text-fg md:text-3xl">
                The site failed to load
              </h1>

              <Pane title="Exit status" meta="500" className="px-5 pb-5 pt-7">
                <StatusRows
                  rows={[
                    ["status", "fatal — root layout did not render"],
                    ["digest", error.digest ?? "not recorded"],
                    ...(error.message
                      ? ([["message", error.message]] as [string, string][])
                      : []),
                  ]}
                />

                <div className="my-5 h-px w-full bg-rule" />

                <p className="mb-5 text-[15px] leading-relaxed text-muted">
                  Not a page of mine failing — the whole shell around it did, so
                  there is nothing left to navigate with. A reload is the only
                  useful move from here.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-[44px] items-center justify-center border border-teal bg-pane-2 px-4 py-2.5 font-mono text-[13px] text-teal transition-colors hover:bg-teal hover:text-bg"
                  >
                    ↻ Try again
                  </button>
                  {/* A hard navigation on purpose: `<Link />` would try a
                      client-side transition through the router tree that just
                      died. */}
                  {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                  <a
                    href="/"
                    className="inline-flex min-h-[44px] items-center justify-center border border-rule bg-pane-2 px-4 py-2.5 font-mono text-[13px] text-muted transition-colors hover:border-teal hover:text-teal"
                  >
                    ← Reload the home page
                  </a>
                </div>
              </Pane>
            </div>
          </div>

          {/* The status bar is the site's signature; with the real one gone,
              a static line keeps the page from reading as a different site —
              and it says plainly that it is the shell that broke. */}
          <footer className="border-t border-rule bg-pane">
            <div className="flex h-bar items-center gap-3 pl-3 pr-3 font-mono text-[11px] leading-none">
              <span className="bg-amber px-2 py-[5px] font-bold tracking-[0.12em] text-bg">
                ~
              </span>
              <span className="truncate text-muted">
                the shell itself failed to render
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
};

export default GlobalError;
