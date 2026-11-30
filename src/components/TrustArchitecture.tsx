import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

/**
 * The boundary. Three plain nodes on one line, an empty outbound path, and
 * the numbers that follow from it. No heavy frame: the absence is the point,
 * so it is drawn as whitespace rather than as a box.
 */

const NODES: [string, string][] = [
  ["Endpoint", "Windows, macOS, Linux"],
  ["Local store", "Hashed evidence, on disk"],
  ["Export", "PDF report, NDJSON"],
];

const CLAIMS: [string, string][] = [
  [
    "Offline licence check",
    "Ed25519 public-key verification with no licence server and no phone-home, which is what makes an air gap possible.",
  ],
  [
    "Mapped to the criteria",
    "Every SOC 2 criterion is stored in the structure auditors expect, so a coverage figure traces back to the criterion it belongs to.",
  ],
  [
    "Source available",
    "BSL 1.1. The code that reads your system is the code you can read, line by line.",
  ],
];

export function TrustArchitecture() {
  return (
    <section className="bg-[var(--fog)]">
      <div className="container-cg py-24 md:py-32">
        <h2 className="display-2 max-w-[18ch]">Evidence never leaves your network.</h2>
        <p className="body-lg mt-6 max-w-[52ch] text-ink-2">
          There is no database of customer evidence to leak, because the collection never reaches
          us.
        </p>

        <div className="mt-14 grid gap-6 border-y border-hairline py-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center md:gap-4">
          {NODES.map(([label, detail], i) => (
            <div key={label} className="contents">
              <div>
                <p className="font-mono text-[11px] text-ink-3">{label}</p>
                <p className="mt-1 text-[15px] text-ink">{detail}</p>
              </div>
              {i < NODES.length - 1 && (
                <div className="hidden md:block" aria-hidden>
                  <svg width="72" height="8" viewBox="0 0 72 8" fill="none">
                    <path d="M0 4h64" stroke="var(--ink-3)" strokeWidth="1" />
                    <path d="M64 4l-6-3v6l6-3z" fill="var(--ink-3)" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-mono text-[11px] text-ink">Outbound</span>
          <span className="text-[14px] text-ink-2">
            None. No telemetry, no licence check, no sync. Enterprise ships as an offline bundle.
          </span>
        </div>

        <dl className="mt-14 grid gap-8 sm:grid-cols-3">
          {[
            ["0", "bytes of evidence uploaded to us"],
            ["100%", "of evidence stays on the machine"],
            ["AES-256", "local storage encryption"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="tnum text-[32px] font-semibold leading-none tracking-[-0.03em] text-ink">
                {value}
              </dt>
              <dd className="mt-2 max-w-[24ch] text-[13.5px] leading-[1.5] text-ink-2">{label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 border-t border-ink">
          {CLAIMS.map(([title, body]) => (
            <div
              key={title}
              className="grid gap-1 border-b border-hairline py-5 md:grid-cols-[16rem_1fr] md:gap-10"
            >
              <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
              <p className="max-w-[64ch] text-[14.5px] leading-[1.65] text-ink-2">{body}</p>
            </div>
          ))}
        </div>

        <Link to="/trust" className="ref-link mt-8 text-[15px]">
          Read the trust center
          <ArrowRight size={15} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
