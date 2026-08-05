import { Metadata } from "next";
import Link from "next/link";
import { metadataBase } from "../../metadata";
import { H1 } from "@/components/main/h1.component";
import { Pane } from "@/components/header/design";
import MailDrift from "@/components/contacts/mail-drift.component";
import { routes } from "@/routing/routing";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: Thanks for contacting me!",
};

/**
 * The last line of the session, given a page. It is a receipt, so it is the
 * same shape as the log that produced it — the same drift behind it, the same
 * response code, and the facts as the key/value rows a mail log would print.
 */
const receipt: [string, string][] = [
  ["status", "accepted for delivery"],
  ["to", "perminov.eugene@gmail.com"],
  ["reply", "within a day, from Tallinn"],
];

const ThankYouPage = () => {
  return (
    <div className="relative isolate">
      <MailDrift />

      <H1 text="Message sent" />

      <Pane
        title="Delivery receipt"
        meta="250 2.0.0"
        className="paint max-w-xl px-5 pb-5 pt-7"
      >
        <dl className="flex flex-col gap-2 font-mono text-[13px] leading-relaxed">
          {receipt.map(([key, value]) => (
            <div
              key={key}
              className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline"
            >
              <dt className="text-muted sm:w-20 sm:shrink-0">{key}</dt>
              <dd className="min-w-0 break-words text-fg">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="my-5 h-px w-full bg-rule" />

        <p className="mb-5 text-[15px] leading-relaxed text-muted">
          It is in my inbox now. No confirmation email, no follow-up sequence —
          the next thing you hear from me is an actual reply.
        </p>

        <Link
          href={routes.main.link}
          className="inline-flex min-h-[44px] items-center justify-center border border-teal bg-pane-2 px-4 py-2.5 font-mono text-[13px] text-teal transition-colors hover:bg-teal hover:text-bg"
        >
          ← Back to home
        </Link>
      </Pane>
    </div>
  );
};

export default ThankYouPage;
