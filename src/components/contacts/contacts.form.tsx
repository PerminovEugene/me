"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const ContactsForm = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("https://formspree.io/f/mkgoboyz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, message }),
      });

      if (response.ok) {
        setSuccess("Message sent.");
        setEmail("");
        setMessage("");
        router.push("/contacts/thank-you");
      } else {
        setError("The message did not send. Check your connection and try again.");
      }
    } catch (error) {
      setError(
        "The message did not send: " + (error as Error).message
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // 16px on phones: anything smaller makes iOS Safari zoom the page in when
  // the field takes focus, and it never zooms back out.
  const fieldClasses =
    "mt-1.5 block w-full border border-rule bg-pane-2 px-3 py-2.5 font-mono text-[16px] " +
    "sm:py-2 sm:text-[13px] " +
    "text-fg placeholder:text-muted/60 transition-colors focus:border-teal";

  const labelClasses = "chrome block text-muted";

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {/* Email Input */}
      <div className="mb-5">
        <label htmlFor="email" className={labelClasses}>
          Your email
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={fieldClasses}
          required
        />
      </div>

      {/* Message Input */}
      <div className="mb-5">
        <label htmlFor="message" className={labelClasses}>
          Your message
        </label>
        <textarea
          id="message"
          rows={7}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What are you working on?"
          className={`${fieldClasses} resize-y`}
          required
        ></textarea>
      </div>

      {/* Status Messages */}
      {error && (
        <p
          role="alert"
          className="mb-3 border-l-2 border-red-400 pl-3 font-mono text-[12px] text-red-400"
        >
          {error}
        </p>
      )}
      {success && (
        <p
          role="status"
          className="mb-3 border-l-2 border-teal pl-3 font-mono text-[12px] text-teal"
        >
          {success}
        </p>
      )}

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex min-h-[44px] w-full items-center justify-center border border-teal/50 bg-teal/10 px-4 py-2.5 font-mono text-[13px] text-teal transition-colors hover:bg-teal hover:text-bg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-teal/10 disabled:hover:text-teal"
        >
          {isSubmitting ? (
            <>
              <svg
                className="mr-2 h-4 w-4 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </button>
      </div>
    </form>
  );
};

export default ContactsForm;
