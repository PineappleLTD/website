"use client";

import { useState, type FormEvent } from "react";

// Posts one email to a Google Form. Both ids come from the form's
// "Get pre-filled link" URL:
//   https://docs.google.com/forms/d/e/<formId>/viewform?usp=pp_url&<field>=...
type Props = {
  formId: string;
  field: string;
  submitLabel: string;
  sendingLabel: string;
  doneText: string;
};

type Status = "idle" | "sending" | "done" | "error";

export default function EmailForm({
  formId,
  field,
  submitLabel,
  sendingLabel,
  doneText,
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // Google Forms doesn't send CORS headers, so the response is opaque.
      // A network failure still throws, which is the case worth reporting.
      await fetch(`https://docs.google.com/forms/d/e/${formId}/formResponse`, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({ [field]: email.trim() }),
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return <p className="text-sm text-white/70">{doneText}</p>;
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex gap-2">
        <input
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 border-b border-white/20 bg-transparent py-2 text-sm text-white/90 placeholder:text-white/30 focus:border-white/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 px-1 text-sm text-white/70 transition-colors hover:text-white disabled:text-white/30"
        >
          {status === "sending" ? sendingLabel : submitLabel}
        </button>
      </div>
      {status === "error" && (
        <p className="text-sm text-red-300/80">
          That didn&apos;t go through. Please try again later.
        </p>
      )}
    </form>
  );
}
