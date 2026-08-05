"use client";

import { ReactNode, useEffect, useRef } from "react";
import "./contacts.css";

/**
 * The transfer log: a `tail -f` on the session the form is actually running.
 *
 * Every line here is printed by a real event on the left-hand pane — an address
 * that parsed, a body that started, a POST that came back — and the byte count
 * under it is the real size of what is in the textarea. It is a readout, not a
 * decoration, which is the only reason a terminal log belongs on a contact page
 * at all.
 *
 * The log mirrors state that the form already announces to assistive tech
 * through its own status and alert lines, so it is hidden from the accessibility
 * tree rather than read out twice.
 */

export type TraceKind = "shell" | "note" | "out" | "ok" | "hold" | "fail";

export type TraceLine = {
  id: number;
  kind: TraceKind;
  text: string;
  /** Seconds of hold before the line prints. Used to sequence the banner. */
  delay?: number;
};

/**
 * `>` is what the client said, `<` is what the other end answered — the way an
 * SMTP session is written down everywhere it is written down. Colour follows
 * the site's split: teal for a step that completed, red for one that did not,
 * amber for the one moment the session is waiting on you.
 */
const style: Record<TraceKind, { prefix: string; className: string }> = {
  shell: { prefix: "$", className: "text-muted" },
  note: { prefix: "#", className: "text-muted" },
  out: { prefix: ">", className: "text-fg" },
  ok: { prefix: "<", className: "text-teal" },
  hold: { prefix: "<", className: "text-amber" },
  fail: { prefix: "<", className: "text-red-400" },
};

const TransferLog = ({
  trace,
  status,
}: {
  trace: TraceLine[];
  /** The live bottom row: what the session is doing right now. */
  status: ReactNode;
}) => {
  const scroller = useRef<HTMLDivElement>(null);

  // A log that has scrolled past its own tail is a log nobody is reading.
  useEffect(() => {
    const element = scroller.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [trace.length]);

  return (
    <div className="flex min-h-0 flex-1 flex-col" aria-hidden="true">
      <div
        ref={scroller}
        className="log-scroll min-h-[168px] flex-1 overflow-y-auto pr-1 font-mono text-[12px] leading-[1.7] sm:min-h-[210px]"
      >
        {trace.map((line) => (
          <p
            key={line.id}
            className="log-line flex gap-2"
            style={
              line.delay ? { animationDelay: `${line.delay}s` } : undefined
            }
          >
            <span className="w-[0.6rem] shrink-0 select-none text-rule">
              {style[line.kind].prefix}
            </span>
            <span className={`min-w-0 break-all ${style[line.kind].className}`}>
              {line.text}
            </span>
          </p>
        ))}
      </div>

      <p className="mt-3 flex shrink-0 items-baseline gap-2 border-t border-rule pt-3 font-mono text-[12px] text-muted">
        <span className="min-w-0 flex-1">{status}</span>
        <span className="cursor-block shrink-0" />
      </p>
    </div>
  );
};

export default TransferLog;
