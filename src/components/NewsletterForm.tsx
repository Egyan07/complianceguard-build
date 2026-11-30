import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { trackConversion } from "@/lib/analytics";

/**
 * Footer newsletter capture. Posts to /api/subscribe, which holds the Kit key.
 *
 * Rendered only when VITE_NEWSLETTER_ENABLED is set (see Footer), so the field
 * never appears on a build that has no Kit credentials behind it.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending" || state === "sent") return;
    setState("sending");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, website: honeypot }),
      });

      if (!response.ok) {
        setState("error");
        return;
      }

      trackConversion("newsletter_signup", "footer");
      setState("sent");
      setEmail("");
    } catch {
      setState("error");
    }
  }

  return (
    <div>
      <p className="text-[13px] font-semibold text-ink">
        One email when there is something worth sending
      </p>
      <p className="mt-1 text-[13px] text-ink-2">
        Evidence-collection notes and product changes. No drip campaign.
      </p>

      <form onSubmit={submit} className="mt-3 flex max-w-[360px] gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={state === "sent"}
          className="min-w-0 flex-1 rounded-full border border-hairline bg-snow px-3.5 py-2 text-[14px] text-ink placeholder:text-ink-3 focus:border-azure focus:outline-none disabled:opacity-60"
        />

        {/* Honeypot: off-screen, not focusable, ignored by real people. */}
        <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="newsletter-website">Website</label>
          <input
            id="newsletter-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={state === "sending" || state === "sent"}
          className="btn-primary inline-flex shrink-0 items-center gap-1.5 px-4 py-2 text-[14px] disabled:opacity-60"
        >
          {state === "sent" ? "Check your inbox" : "Subscribe"}
          {state === "sent" ? null : <ArrowRight size={14} aria-hidden />}
        </button>
      </form>

      <p role="status" aria-live="polite" className="mt-2 min-h-[18px] text-[13px] text-ink-2">
        {state === "sent" ? "Confirm the email we just sent and you are in." : null}
        {state === "error" ? "That did not go through. Try again in a moment." : null}
      </p>
    </div>
  );
}
