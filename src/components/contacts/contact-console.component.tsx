"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Pane } from "@/components/header/design";
import ContactsForm from "./contacts.form";
import TransferLog, { TraceKind, TraceLine } from "./transfer-log.component";
import "./contacts.css";

/**
 * The contact console: a compose pane, the wire, and the log of the session
 * they are running together.
 *
 * The session state lives here rather than in the form because the log is a
 * view of it — an address that parses prints `MAIL FROM`, the first keystroke
 * in the body opens `DATA`, the send prints what the endpoint actually
 * answered. Nothing in the log is invented; if the form did not do it, it is
 * not on screen.
 */

const ENDPOINT = "https://formspree.io/f/mkgoboyz";
const RECIPIENT = "perminov.eugene@gmail.com";

/** Deliberately loose: the endpoint is the real authority on an address. */
const looksLikeAddress = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const banner: TraceLine[] = [
  { id: 0, kind: "shell", text: "tail -f /var/log/mail.log", delay: 0.15 },
  {
    id: 1,
    kind: "ok",
    text: "220 evgeniiperminov.dev ESMTP ready",
    delay: 0.45,
  },
  {
    id: 2,
    kind: "note",
    text: "replies leave Tallinn within a day, usually",
    delay: 0.75,
  },
];

/**
 * The edge between the panes — the same edge the home page draws between a
 * node and its children, and drawn the same way: a 1px rule plus a single
 * arrowhead glyph. The line is CSS rather than a run of `─`, because a run of
 * box-drawing characters is not in the loaded font subset and comes apart into
 * mismatched fallbacks (see mail-drift). One glyph on its own is safe.
 *
 * While the POST is open the edge carries one teal cell from the compose pane
 * to the log — the only moment on this page when something is in transit.
 */
const Wire = ({ active }: { active: boolean }) => (
  <div
    aria-hidden="true"
    className="relative flex shrink-0 items-center justify-center lg:self-center"
  >
    {/* Stacked: the edge drops from one pane to the next. */}
    <span className="flex flex-col items-center lg:hidden">
      <span className="h-5 w-px bg-rule" />
      <span className="-mt-px font-mono text-[11px] leading-none text-rule">
        ▼
      </span>
    </span>

    {/* Side by side: the same edge, turned to face the flow. */}
    <span className="hidden items-center lg:flex">
      <span className="h-px w-8 bg-rule" />
      <span className="-ml-px font-mono text-[11px] leading-none text-rule">
        ▶
      </span>
    </span>

    {active && (
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="wire-cell wire-cell--down font-mono text-[13px] leading-none text-teal lg:hidden">
          ▪
        </span>
        <span className="wire-cell hidden font-mono text-[13px] leading-none text-teal lg:block">
          ▪
        </span>
      </span>
    )}
  </div>
);

const ContactConsole = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isQueued, setIsQueued] = useState(false);
  const [error, setError] = useState("");
  const [trace, setTrace] = useState<TraceLine[]>(banner);

  // Session bookkeeping: each of these prints exactly once per session, the
  // way the real conversation only happens once.
  const nextId = useRef(banner.length);
  const announcedSender = useRef("");
  const openedData = useRef(false);
  const redirect = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(redirect.current), []);

  // Ids are minted before the updater runs, not inside it: an updater has to
  // be pure, and React calls it twice in development.
  const print = useCallback((lines: [TraceKind, string][]) => {
    const printed = lines.map(([kind, text]) => ({
      id: nextId.current++,
      kind,
      text,
    }));
    setTrace((current) => [...current, ...printed]);
  }, []);

  /**
   * Print the envelope for an address, once per distinct address. The
   * recipient follows the first sender that parses — a real session does not
   * ask for a recipient until it has one to deliver from.
   */
  const announceSender = useCallback(
    (value: string) => {
      const address = value.trim();
      if (address === "" || address === announcedSender.current) return;
      announcedSender.current = address;

      if (!looksLikeAddress(address)) {
        print([["fail", "501 5.1.7 sender address unparsable"]]);
        return;
      }

      print([
        ["out", `MAIL FROM:<${address}>`],
        ["ok", "250 2.1.0 sender ok"],
        ["out", `RCPT TO:<${RECIPIENT}>`],
        ["ok", "250 2.1.5 recipient ok"],
      ]);
    },
    [print],
  );

  const handleMessageChange = (value: string) => {
    setMessage(value);
    if (!openedData.current && value.trim() !== "") {
      openedData.current = true;
      print([
        ["out", "DATA"],
        ["hold", "354 go ahead, end with <CRLF>.<CRLF>"],
      ]);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError("");

    announceSender(email);
    print([
      ["out", "."],
      ["out", `POST ${ENDPOINT.replace("https://", "")}`],
    ]);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });

      if (!response.ok) {
        print([
          ["fail", `421 4.4.2 relay refused the message (${response.status})`],
        ]);
        setError(
          "The message did not send. Check your connection and try again.",
        );
        setIsSubmitting(false);
        return;
      }

      print([["ok", "250 2.0.0 accepted for delivery"]]);
      setIsQueued(true);
      setEmail("");
      setMessage("");
      // Long enough to read the line that says it worked, short enough that
      // nobody wonders whether the button did anything.
      redirect.current = setTimeout(
        () => router.push("/contacts/thank-you"),
        700,
      );
    } catch (cause) {
      const reason = (cause as Error).message;
      print([["fail", `451 4.3.0 ${reason}`]]);
      setError("The message did not send: " + reason);
      setIsSubmitting(false);
    }
  };

  // Real bytes, counted the way the wire counts them.
  const bytes = new TextEncoder().encode(message).length;

  const status = isQueued
    ? "queued · opening receipt"
    : isSubmitting
      ? "handing off to relay…"
      : bytes > 0
        ? `${bytes.toLocaleString("en-US")} bytes buffered`
        : "waiting for envelope";

  return (
    <div className="flex flex-col items-stretch gap-6 lg:flex-row lg:gap-4">
      <Pane title="Compose" className="paint flex-1 px-5 pb-5 pt-7">
        <ContactsForm
          email={email}
          message={message}
          isSubmitting={isSubmitting || isQueued}
          error={error}
          onEmailChange={setEmail}
          onEmailBlur={() => announceSender(email)}
          onMessageChange={handleMessageChange}
          onSubmit={handleSubmit}
        />
      </Pane>

      <Wire active={isSubmitting} />

      <Pane
        title="Transfer log"
        meta="mail.log"
        className="paint flex flex-col px-5 pb-5 pt-7 lg:w-[38%] lg:max-w-[420px]"
      >
        <TransferLog trace={trace} status={status} />
      </Pane>
    </div>
  );
};

export default ContactConsole;
