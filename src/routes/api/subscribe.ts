import { createFileRoute } from "@tanstack/react-router";

/**
 * Newsletter signup → Kit.
 *
 * Two calls, in this order, because Kit's form endpoint needs a subscriber id:
 *   1. POST /v4/subscribers            (create or update the subscriber)
 *   2. POST /v4/forms/{id}/subscribers/{id}  (add to the form → incentive email)
 *
 * The form association is what triggers double opt-in: the address is only
 * active once the subscriber clicks Kit's confirmation link.
 *
 * Secrets: KIT_API_KEY and KIT_FORM_ID are Worker secrets (wrangler secret put).
 * They are never exposed to the client — this file only runs on the server.
 * Without them the route returns 503 and the footer form stays hidden, so a
 * preview deploy or a local build behaves exactly as it does today.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL = 254;

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export const Route = createFileRoute("/api/subscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Only accept JSON from our own origin; this is not a public API.
        const origin = request.headers.get("origin");
        const host = request.headers.get("host");
        if (origin && host && new URL(origin).host !== host) {
          return json({ error: "invalid origin" }, 403);
        }

        let payload: { email?: unknown; website?: unknown };
        try {
          payload = (await request.json()) as typeof payload;
        } catch {
          return json({ error: "invalid json" }, 400);
        }

        // Honeypot: a hidden field real people never fill. Answer 200 so bots
        // get no signal, but write nothing to Kit.
        if (typeof payload.website === "string" && payload.website.trim() !== "") {
          return json({ ok: true }, 200);
        }

        const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
        if (email.length === 0 || email.length > MAX_EMAIL || !EMAIL.test(email)) {
          return json({ error: "invalid email" }, 400);
        }

        const key = process.env.KIT_API_KEY;
        const formId = process.env.KIT_FORM_ID;
        const base = process.env.KIT_API_BASE ?? "https://api.kit.com";

        if (!key || !formId) {
          return json({ error: "not configured" }, 503);
        }

        const headers = { "content-type": "application/json", "X-Kit-Api-Key": key };

        try {
          const created = await fetch(`${base}/v4/subscribers`, {
            method: "POST",
            headers,
            body: JSON.stringify({ email_address: email }),
          });

          if (!created.ok) {
            console.error("kit: create subscriber failed", created.status);
            return json({ error: "upstream" }, 502);
          }

          const { subscriber } = (await created.json()) as { subscriber?: { id?: number } };
          const id = subscriber?.id;
          if (!id) {
            console.error("kit: no subscriber id in response");
            return json({ error: "upstream" }, 502);
          }

          const added = await fetch(`${base}/v4/forms/${formId}/subscribers/${id}`, {
            method: "POST",
            headers,
            body: JSON.stringify({}),
          });

          if (!added.ok) {
            console.error("kit: add to form failed", added.status);
            return json({ error: "upstream" }, 502);
          }

          return json({ ok: true }, 202);
        } catch (error) {
          console.error("kit: request threw", error instanceof Error ? error.message : "unknown");
          return json({ error: "upstream" }, 502);
        }
      },
    },
  },
});
