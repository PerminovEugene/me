"use client";

/**
 * The compose pane. Fields only — the session it belongs to (the address that
 * parsed, the bytes buffered, the POST) is owned by the console next door, so
 * this component holds no state of its own and can stay a plain surface.
 */

// 16px on phones: anything smaller makes iOS Safari zoom the page in when the
// field takes focus, and it never zooms back out.
const fieldClasses =
  "mt-1.5 block w-full border border-rule bg-pane-2 px-3 py-2.5 font-mono text-[16px] " +
  "sm:py-2 sm:text-[13px] " +
  "text-fg placeholder:text-muted transition-colors focus:border-teal";

const labelClasses = "chrome block text-muted";

const ContactsForm = ({
  email,
  message,
  isSubmitting,
  error,
  onEmailChange,
  onEmailBlur,
  onMessageChange,
  onSubmit,
}: {
  email: string;
  message: string;
  isSubmitting: boolean;
  error: string;
  onEmailChange: (value: string) => void;
  onEmailBlur: () => void;
  onMessageChange: (value: string) => void;
  onSubmit: () => void;
}) => (
  <form
    className="flex w-full flex-col"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  >
    <div className="mb-5">
      <label htmlFor="email" className={labelClasses}>
        From
      </label>
      <input
        type="email"
        id="email"
        value={email}
        onChange={(event) => onEmailChange(event.target.value)}
        onBlur={onEmailBlur}
        placeholder="you@example.com"
        autoComplete="email"
        className={fieldClasses}
        required
      />
    </div>

    <div className="mb-5 flex min-h-0 flex-1 flex-col">
      <label htmlFor="message" className={labelClasses}>
        Message
      </label>
      <textarea
        id="message"
        rows={8}
        value={message}
        onChange={(event) => onMessageChange(event.target.value)}
        placeholder="What are you working on?"
        className={`${fieldClasses} min-h-[10rem] flex-1 resize-y`}
        required
      />
    </div>

    {/* The accessible channel for everything the log next door draws. */}
    {error && (
      <p
        role="alert"
        className="mb-3 border-l-2 border-red-400 pl-3 font-mono text-[12px] leading-relaxed text-red-400"
      >
        {error}
      </p>
    )}

    <button
      type="submit"
      disabled={isSubmitting}
      // Tokens only, no `/opacity` modifiers: the colour scale is CSS vars
      // holding hex, so Tailwind cannot build an alpha channel from them and
      // drops the whole declaration. `bg-teal/10` renders as no fill at all.
      className="flex min-h-[44px] w-full items-center justify-center border border-teal bg-pane-2 px-4 py-2.5 font-mono text-[13px] text-teal transition-colors hover:bg-teal hover:text-bg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-pane-2 disabled:hover:text-teal"
    >
      {isSubmitting ? "Sending…" : "Send message"}
    </button>
  </form>
);

export default ContactsForm;
