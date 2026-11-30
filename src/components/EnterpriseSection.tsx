import { salesMailto } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

/**
 * Enterprise: the page's second dark band, and its densest piece of evidence.
 * The hash chain is printed as the log it is, with the link between rows
 * visible, so the tamper-evidence claim is something to look at rather than
 * something to believe.
 */

const ROWS: [string, string, string][] = [
  ["0x0f3a", "0x0f3a…b21c", "genesis"],
  ["0x14de", "0x14de…9f08", "0x0f3a"],
  ["0xc9b2", "0xc9b2…5e7d", "0x14de"],
  ["0x4f80", "0x4f80…ae33", "0xc9b2"],
  ["0x2bce", "0x2bce…c640", "0x4f80"],
];

const PILLARS: [string, string][] = [
  [
    "Tamper-evident audit log",
    "Every evaluation, collection and config change appends to a SHA-256 chain. One altered byte breaks it, verifiable end to end.",
  ],
  [
    "Admin and auditor roles",
    "Read-only auditor accounts, a last-admin lockout guard, and the first registered user seeded as admin.",
  ],
  [
    "NDJSON export",
    "Stream every evidence item, evaluation and audit row as newline-delimited JSON, scoped to the tenant.",
  ],
  [
    "Air-gapped deploy",
    "Pre-bundled Docker images and hardened Nginx. Enterprise mode disables telemetry and makes no outbound calls.",
  ],
];

export function EnterpriseSection() {
  return (
    <section className="on-dark bg-ink text-white">
      <div className="container-cg py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="mono-tag">Enterprise &middot; air-gapped</p>
            <h2 className="display-2 mt-5 max-w-[16ch] text-white">
              Built for the rooms the internet does not reach.
            </h2>
            <p className="mt-6 max-w-[42ch] text-[16px] leading-[1.65] text-white/70">
              Government, defence and regulated finance teams need evidence that proves itself
              without phoning home. The bundle ships offline with a cryptographic trail.
            </p>
            <a
              href={salesMailto("ComplianceGuard Enterprise")}
              className="btn-on-navy mt-8"
              onClick={() => trackConversion("contact_sales_click", "enterprise-band")}
            >
              Contact sales
            </a>
          </div>

          <div className="border border-white/20">
            <div className="flex items-center justify-between gap-4 border-b border-white/20 px-5 py-3">
              <span className="font-mono text-[11px] text-white/60">
                Audit log &middot; sha-256 chain
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--azure-bright)]" aria-hidden />
                verified
              </span>
            </div>

            <table className="w-full border-collapse">
              <tbody>
                {ROWS.map(([key, hash, prev]) => (
                  <tr key={key} className="border-b border-white/10 last:border-b-0">
                    <td className="px-5 py-3 font-mono text-[11px] text-white/45">{key}</td>
                    <td className="px-2 py-3 font-mono text-[12.5px] tabular-nums text-white">
                      {hash}
                    </td>
                    <td className="hidden px-5 py-3 text-right font-mono text-[10.5px] text-white/40 sm:table-cell">
                      prev {prev}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/20 px-5 py-3 font-mono text-[11px]">
              <span className="text-white/50">GET /audit-log/verify</span>
              <span className="text-[var(--azure-bright)]">{"{ valid: true }"}</span>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-px border-t border-white/20 sm:grid-cols-2">
          {PILLARS.map(([title, body]) => (
            <div key={title} className="border-b border-white/10 py-7 sm:pr-10">
              <h3 className="text-[15px] font-semibold text-white">{title}</h3>
              <p className="mt-2 max-w-[46ch] text-[14px] leading-[1.6] text-white/65">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
