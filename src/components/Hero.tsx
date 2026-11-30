import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { DOWNLOAD_URL, VERSION } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";
import { EvidenceTape } from "./EvidenceTape";
import { OPEN_CRITERIA, SOC2_CRITERIA } from "@/lib/soc2";

/**
 * Home hero: the evidence pack.
 *
 * A warm paper ground, one object with depth. Five fanned sheets carry the
 * cover of a real export: the score, the 43 criteria, the seven still open,
 * a wax seal and the pack fingerprint. Three small cards hold the numbers
 * around it. The tape runs beneath.
 *
 * Motion is one settle, one stamp, three slow drifts. Reduced motion disables
 * all of it in the base layer.
 */

const ROWS: { id: string; value: string; open?: boolean }[] = [
  { id: "CC5.3", value: "no policy", open: true },
  { id: "CC6.6", value: "no evidence", open: true },
  { id: "A1.2 · A1.3", value: "open", open: true },
  { id: "C1.2 · PI1.5", value: "open", open: true },
  { id: "CC6.1", value: "4f9c72…a8e1" },
  { id: "CC6.2", value: "1c07be…32f4" },
  { id: "CC7.1", value: "8d2e55…90ba" },
];

type PackProps = {
  at: string;
  hashShort: string;
  stamping: boolean;
  onReseal: () => void;
};

function Pack({ at, hashShort, stamping, onReseal }: PackProps) {
  return (
    <>
    <div className="hero-deck">
      <div className="hero-sheet b5" aria-hidden="true" />
      <div className="hero-sheet b4" aria-hidden="true" />
      <div className="hero-sheet b3" aria-hidden="true" />
      <div className="hero-sheet b2" aria-hidden="true" />
      <div className="hero-sheet front">
        <div className="pack-head" aria-hidden="true">
          <span>
            <b>EVIDENCE PACK</b> / SOC 2
          </span>
          <span>{at}</span>
        </div>
        <div className="pack-title">Coverage, sealed.</div>
        <div className="pack-num">
          <b>36</b>
          <span>/43 evidenced</span>
        </div>
        <div className="pack-sub">HOST WS-014 · v{VERSION} · 2,148 CHECKS</div>
        <div className="pack-grid">
          {SOC2_CRITERIA.map((c) => (
            <i key={c.id} className={OPEN_CRITERIA.has(c.id) ? "open" : undefined} />
          ))}
        </div>
        <div className="pack-rows">
          {ROWS.map((r) => (
            <span key={r.id}>
              <em className={r.open ? "miss" : undefined}>{r.id}</em>
              <em className={r.open ? "miss" : undefined}>{r.value}</em>
            </span>
          ))}
        </div>
        <div className="pack-foot" aria-hidden="true">
          <span>{hashShort}</span>
          <span>ED25519 SIGNED</span>
        </div>
        <button
          type="button"
          className="pack-seal"
          data-stamping={stamping ? "true" : undefined}
          onClick={onReseal}
          aria-label="Re-seal this sample pack"
        >
          <span className="ring" aria-hidden="true" />
          <b>SEALED</b>
        </button>
      </div>
    </div>
    </>
  );
}

export function Hero() {
  const [at, setAt] = useState("2026-11-27 10:42 UTC");
  const [fingerprint, setFingerprint] = useState("9f3a1c4e7b02d18a5c63…c21d");
  const [stamping, setStamping] = useState(false);
  const [note, setNote] = useState("");

  const hashShort = `SHA256 ${fingerprint.slice(0, 6).toUpperCase()}…${fingerprint
    .slice(-4)
    .toUpperCase()}`;

  /** Press the seal again: new moment, new fingerprint, same pack. */
  const reseal = () => {
    const now = new Date();
    const p = (n: number) => String(n).padStart(2, "0");
    const stamp = `${now.getUTCFullYear()}-${p(now.getUTCMonth() + 1)}-${p(
      now.getUTCDate(),
    )} ${p(now.getUTCHours())}:${p(now.getUTCMinutes())} UTC`;
    const hex = Array.from(
      { length: 24 },
      () => "0123456789abcdef"[Math.floor(Math.random() * 16)],
    ).join("");

    setAt(stamp);
    setFingerprint(`${hex.slice(0, 20)}…${hex.slice(-4)}`);
    setNote(`Pack re-sealed at ${stamp}.`);
    setStamping(false);
    requestAnimationFrame(() => setStamping(true));
    window.setTimeout(() => setStamping(false), 720);
  };

  return (
    <section data-hero className="relative overflow-hidden pt-16">
      <div className="container-wide">
        <div className="grid items-center gap-4 pb-8 pt-10 lg:min-h-[calc(100svh-64px-52px)] lg:grid-cols-[0.94fr_1.06fr] lg:gap-3 lg:pb-0 lg:pt-0">
          <div className="lg:pb-10">
            <div className="hero-chip">
              <b>SOC 2</b> CONTINUOUS EVIDENCE · 43 CRITERIA
            </div>

            <h1 className="hero-h1">Your auditor asks for proof. This hands it over.</h1>

            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.62] text-ink-2">
              One pass on the machine scores every criterion, collects what it can prove, and seals
              it into a pack. The seven it cannot prove are named on the cover.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={DOWNLOAD_URL}
                onClick={() => trackConversion("download_click", "hero")}
                className="btn-primary"
              >
                Download for free
              </a>
              <Link
                to="/trust"
                className="text-[14.5px] text-ink-2 underline decoration-[#c9c2b5] underline-offset-[5px] transition-colors hover:text-ink"
              >
                See a sample pack
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-ink-3">
              <span>Windows, macOS, Linux</span>
              <span className="h-3.5 w-px bg-[#d5cfc3]" />
              <span>Runs offline</span>
              <span className="hidden h-3.5 w-px bg-[#d5cfc3] sm:block" />
              <span className="hidden sm:block">Evidence never leaves the machine</span>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-glow" aria-hidden />
            <Pack at={at} hashShort={hashShort} stamping={stamping} onReseal={reseal} />
            <p className="sr-only" aria-live="polite">
              {note}
            </p>

            <div className="hero-card c1" aria-hidden="true">
              <div className="k">CRITERIA EVIDENCED</div>
              <div className="v">36 of 43</div>
              <div className="bar">
                {Array.from({ length: 7 }, (_, i) => (
                  <i key={i} className={i < 6 ? "on" : undefined} />
                ))}
              </div>
            </div>

            <div className="hero-card c2" aria-hidden="true">
              <div className="k">CHAIN</div>
              <div className="row">
                <span className="led" />
                214 blocks verified
              </div>
            </div>

            <div className="hero-card c3" aria-hidden="true">
              <div className="k">PACK FINGERPRINT</div>
              <div className="h">{fingerprint}</div>
            </div>
          </div>
        </div>
      </div>

      <EvidenceTape flush />
    </section>
  );
}
