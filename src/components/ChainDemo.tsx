import { useEffect, useRef, useState } from "react";
import { ArrowDown, PencilLine, Plus, RotateCcw } from "lucide-react";

/**
 * Live demo of the tamper-evident audit log, using the product's scheme:
 *
 *   payload = canonical JSON of all 7 entry fields (keys sorted, compact)
 *   key     = SHA-256("complianceguard-audit-chain-v1:" + secret)
 *   hash    = HMAC-SHA256(key, payload)
 *
 * The hashes produced when an entry is appended are kept in `stored`, exactly
 * as the audit log would hold them. Verification recomputes the chain from the
 * current fields and compares. Editing a field therefore leaves the stored
 * hash unmatched, and every entry after it fails too.
 */

const DEMO_SECRET = "demo-secret";
const PREFIX = "complianceguard-audit-chain-v1:";

type Fields = {
  id: number;
  eventType: string;
  userId: number | null;
  framework: string | null;
  score: number | null;
  detail: Record<string, unknown>;
  createdAt: string;
};

const EVENTS: Omit<Fields, "id" | "createdAt">[] = [
  {
    eventType: "evaluation_run",
    userId: 1,
    framework: "soc2",
    score: 82.4,
    detail: { category: "scoring", controls_scored: 43 },
  },
  {
    eventType: "evidence_collected",
    userId: 1,
    framework: null,
    score: null,
    detail: { category: "password_policy", status: "pass" },
  },
  {
    eventType: "export_generated",
    userId: 2,
    framework: "soc2",
    score: null,
    detail: { report: "pdf", scope: "type_2" },
  },
  {
    eventType: "role_assigned",
    userId: 2,
    framework: null,
    score: null,
    detail: { role: "auditor", target_user: 3 },
  },
];

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value !== null && typeof value === "object") {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, k) => {
        acc[k] = sortKeys((value as Record<string, unknown>)[k]);
        return acc;
      }, {});
  }
  return value;
}

function payloadFor(fields: Fields, prevHash: string | null): Record<string, unknown> {
  return {
    prev_hash: prevHash,
    event_type: fields.eventType,
    user_id: fields.userId,
    framework: fields.framework,
    score: fields.score,
    detail: fields.detail,
    created_at: fields.createdAt,
  };
}

let keyPromise: Promise<CryptoKey> | null = null;

function auditKey(): Promise<CryptoKey> {
  if (!keyPromise) {
    keyPromise = (async () => {
      const bytes = new TextEncoder().encode(PREFIX + DEMO_SECRET);
      const digest = await crypto.subtle.digest("SHA-256", bytes);
      return crypto.subtle.importKey("raw", digest, { name: "HMAC", hash: "SHA-256" }, false, [
        "sign",
      ]);
    })();
  }
  return keyPromise;
}

async function hmacHex(key: CryptoKey, payload: Record<string, unknown>): Promise<string> {
  const data = new TextEncoder().encode(JSON.stringify(sortKeys(payload)));
  const sig = await crypto.subtle.sign("HMAC", key, data);
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const shortHash = (h: string | null) => (h ? `${h.slice(0, 10)}…${h.slice(-6)}` : "genesis");

const DEMO_T0 = Date.UTC(2026, 7, 12, 10, 0, 0);

function seedRows(): Fields[] {
  return EVENTS.slice(0, 3).map((e, i) => ({
    ...e,
    id: i + 1,
    createdAt: new Date(DEMO_T0 + i * 60_000).toISOString(),
  }));
}

type Verified = { prev: string | null; hash: string; broken: boolean };

export function ChainDemo() {
  const [rows, setRows] = useState<Fields[]>(() => seedRows());
  const [verified, setVerified] = useState<Verified[]>([]);
  const [status, setStatus] = useState<"computing" | "valid" | "broken">("computing");
  const [brokenAt, setBrokenAt] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  /** Hashes as they were written when each entry was appended. */
  const stored = useRef<string[]>([]);
  const eventRef = useRef(0);
  const nextId = useRef(4);
  const busy = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const key = await auditKey();
        const recomputed: string[] = [];
        let prev: string | null = null;
        for (const row of rows) {
          const hash = await hmacHex(key, payloadFor(row, prev));
          recomputed.push(hash);
          prev = hash;
        }
        if (cancelled) return;

        // First mount, and reset: the stored chain is whatever is on disk now.
        if (stored.current.length !== rows.length) stored.current = recomputed;

        const firstDiff = recomputed.findIndex((h, i) => h !== stored.current[i]);
        const broken = firstDiff !== -1;

        setVerified(
          recomputed.map((hash, i) => ({
            prev: i === 0 ? null : recomputed[i - 1],
            hash,
            broken: broken && i >= firstDiff,
          })),
        );
        setBrokenAt(broken ? firstDiff : null);
        setStatus(broken ? "broken" : "valid");
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [rows]);

  const append = async () => {
    if (busy.current) return;
    busy.current = true;
    try {
      const key = await auditKey();
      const ev = EVENTS[eventRef.current % EVENTS.length];
      eventRef.current += 1;
      const prev = stored.current[stored.current.length - 1] ?? null;
      const row: Fields = {
        ...ev,
        id: nextId.current++,
        createdAt: new Date().toISOString(),
      };
      const hash = await hmacHex(key, payloadFor(row, prev));
      // Write the hash first, exactly as the log would, then show the entry.
      stored.current = [...stored.current, hash];
      setRows((p) => [...p, row]);
    } finally {
      busy.current = false;
    }
  };

  const tamper = () => {
    setRows((prevRows) => {
      if (prevRows.length < 1) return prevRows;
      const next = prevRows.map((r) => ({ ...r }));
      const idx = next.length - 1;
      const r = next[idx];
      if (r.score !== null) next[idx] = { ...r, score: Number((r.score + 12.6).toFixed(1)) };
      else if (r.framework) next[idx] = { ...r, framework: "hipaa" };
      else next[idx] = { ...r, detail: { ...r.detail, status: "fail" } };
      return next;
    });
  };

  const reset = () => {
    eventRef.current = 0;
    nextId.current = 4;
    stored.current = [];
    setRows([...seedRows()]);
  };

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
        <div className="inline-flex items-center gap-2.5" role="status" aria-live="polite">
          {failed && (
            <span className="text-[13px] text-ink-2">
              Hash verification needs Web Crypto. Try a current browser.
            </span>
          )}
          {!failed && status === "computing" && (
            <span className="font-mono text-[11px] text-ink-3">Hashing the chain</span>
          )}
          {status === "valid" && (
            <span className="inline-flex items-center gap-2 text-[13px] text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-azure" aria-hidden />
              Chain intact, {rows.length} entries verified
            </span>
          )}
          {status === "broken" && (
            <span className="inline-flex items-center gap-2 text-[13px] text-[var(--warn)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--warn)]" aria-hidden />
              Tampering detected at entry #{brokenAt !== null ? brokenAt + 1 : "?"}
            </span>
          )}
        </div>
        <p className="font-mono text-[11px] text-ink-3">HMAC-SHA256 &middot; 7 fields &middot; keyed</p>
      </div>

      <div>
        {rows.map((r, i) => {
          const v = verified[i];
          const isBroken = v?.broken;
          return (
            <div
              key={r.id}
              className="border-b border-hairline py-3.5"
              style={isBroken ? { background: "#fbf1ea" } : undefined}
            >
              <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[10.5px] tabular-nums"
                  style={{
                    borderColor: isBroken ? "var(--warn)" : "var(--hairline)",
                    color: isBroken ? "var(--warn)" : "var(--ink-3)",
                    borderRadius: 6,
                  }}
                >
                  {i + 1}
                </span>

                <div className="min-w-0">
                  <p className="truncate font-mono text-[13px] font-medium text-ink">
                    {r.eventType}
                    {isBroken && (
                      <span className="ml-2 align-middle font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--warn)]">
                        tampered
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-ink-3">
                    {r.createdAt.replace("T", " ").slice(0, 19)}Z &middot; user #{r.userId ?? "–"}{" "}
                    &middot; {r.framework ?? "–"} &middot;{" "}
                    {r.score !== null ? `score ${r.score}` : JSON.stringify(r.detail)}
                  </p>
                </div>

                <div className="ml-auto flex max-w-full flex-wrap items-center gap-1.5 font-mono text-[11.5px]">
                  {i > 0 ? (
                    <>
                      <span className="text-ink-3" title={v?.prev ?? undefined}>
                        {shortHash(v?.prev ?? null)}
                      </span>
                      <ArrowDown size={11} className="rotate-[-90deg] text-ink-3" />
                    </>
                  ) : (
                    <span className="text-ink-3">genesis</span>
                  )}
                  <span
                    className="px-2 py-1"
                    style={{
                      background: isBroken ? "#f3ded4" : "var(--fog)",
                      color: isBroken ? "var(--warn)" : "var(--ink)",
                      borderRadius: 4,
                    }}
                    title={v?.hash}
                  >
                    {v ? shortHash(v.hash) : "……"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={append}
          className="btn-outline inline-flex items-center gap-2 px-3.5 py-2 text-[13px]"
        >
          <Plus size={14} aria-hidden />
          Append event
        </button>
        <button
          type="button"
          onClick={tamper}
          className="btn-outline inline-flex items-center gap-2 px-3.5 py-2 text-[13px]"
        >
          <PencilLine size={14} aria-hidden />
          Edit latest entry
        </button>
        <button
          type="button"
          onClick={reset}
          className="btn-outline inline-flex items-center gap-2 px-3.5 py-2 text-[13px]"
        >
          <RotateCcw size={14} aria-hidden />
          Reset
        </button>
      </div>

      <div className="mt-6 border-t border-hairline pt-4">
        <p className="font-mono text-[11.5px] leading-relaxed text-ink-2">
          <span className="text-ink">Verify a real deployment:</span>{" "}
          GET /api/v1/enterprise/audit-log/verify
          <span className="text-ink-3"> walks the chain from genesis and returns </span>
          {'{ valid: true }'}
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-3">
          This demo runs the product&rsquo;s own scheme with a demo key. In your deployment the key
          derives from a secret only you hold.
        </p>
      </div>
    </div>
  );
}
