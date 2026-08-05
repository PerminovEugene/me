import { Metadata } from "next";
import { metadataBase } from "../metadata";
import { H1 } from "@/components/main/h1.component";
import ContactConsole from "@/components/contacts/contact-console.component";
import MailDrift from "@/components/contacts/mail-drift.component";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: Contact me",
};

/**
 * The page is one thing: a mail session. The form composes it, the log beside
 * it prints what the session actually did, and the envelopes drifting behind
 * both are the traffic the whole page is about.
 *
 * `isolate` is load-bearing — it gives the drift a stacking context to sit
 * behind. Without it the layer would land under `main`'s opaque background
 * and never be seen.
 */
const ContactsPage = () => {
  return (
    <div className="relative isolate print:p-0">
      <MailDrift />

      <H1 text="Contact me" />

      <p className="paint mb-10 max-w-2xl text-[15px] leading-relaxed text-muted">
        Work, a question about something I wrote, or an argument about database
        indexes — all welcome. The form goes straight to my inbox.
      </p>

      <ContactConsole />
    </div>
  );
};

export default ContactsPage;
