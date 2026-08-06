import { ReactNode } from "react";

/**
 * Key/value rows in the shape a log prints them — the same rows the delivery
 * receipt on `/contacts/thank-you` uses. Every page that reports on a request
 * (404, a thrown error) reports it this way, so the facts always land in the
 * same column.
 */
export const StatusRows = ({ rows }: { rows: [string, ReactNode][] }) => (
  <dl className="flex flex-col gap-2 font-mono text-[13px] leading-relaxed">
    {rows.map(([key, value]) => (
      <div
        key={key}
        className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline"
      >
        <dt className="text-muted sm:w-20 sm:shrink-0">{key}</dt>
        <dd className="min-w-0 break-words text-fg">{value}</dd>
      </div>
    ))}
  </dl>
);
