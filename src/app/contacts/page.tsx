import ContactsForm from "@/components/contacts/contacts.form";
import { metadataBase } from "../metadata";
import { Metadata } from "next";
import Image from "next/image";
import { H1 } from "@/components/main/h1.component";
import { Pane } from "@/components/header/design";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Evgenii Perminov: Contact me",
};

const ContactsPage = () => {
  return (
    <div className="print:p-0">
      <H1 text="Contact me" />

      <p className="mb-12 max-w-2xl text-[15px] leading-relaxed text-muted">
        Work, a question about something I wrote, or an argument about database
        indexes — all welcome. The form goes straight to my inbox.
      </p>

      {/* The message's path, drawn as the two-node diagram it actually is. */}
      <div className="flex flex-col items-stretch gap-6 lg:flex-row lg:items-stretch lg:gap-4">
        <Pane title="Contact form" className="paint flex-1 px-5 pb-5 pt-7">
          <ContactsForm />
        </Pane>

        {/* Transport edge. Turns to face the flow when the panes stack. */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center justify-center lg:self-center"
        >
          <span className="hidden font-mono text-lg text-rule lg:block">
            ──▶
          </span>
          <span className="font-mono text-lg leading-none text-rule lg:hidden">
            ▼
          </span>
        </div>

        {/* Stretches to the form's height on wide screens; the image takes the
            slack so both panes share one baseline instead of ending short. */}
        <Pane
          title="Message processing unit"
          className="paint flex flex-col px-5 pb-5 pt-7 lg:w-[38%] lg:max-w-[420px]"
        >
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <Image
              src="/files/design/cat-with-mails.webp"
              alt="A cat in glasses sorting a wall of pneumatic mail tubes"
              width={400}
              height={400}
              className="h-auto w-full max-w-[400px] object-contain"
            />
          </div>
          <p className="mt-3 shrink-0 text-center font-mono text-[12px] text-muted">
            unit is staffed and running. average latency: one day.
          </p>
        </Pane>
      </div>
    </div>
  );
};

export default ContactsPage;
