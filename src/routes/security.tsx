import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { buildMeta, salesMailto, CONTACT_EMAIL, GITHUB_URL, VERSION } from "@/lib/site";

export const Route = createFileRoute("/security")({
  head: () =>
    buildMeta({
      title: "Security | ComplianceGuard",
      description:
        "How ComplianceGuard protects data: zero-knowledge design, encrypted AWS credentials, offline licence checks, a hash-chained audit log, and open core.",
      path: "/security",
    }),
  component: SecurityPage,
});

const PILLARS: [string, string][] = [
  [
    "Zero knowledge by architecture",
    "Evidence, AWS credentials and reports live in a local SQLite database on your machine. Nothing ships to a server we run unless you turn on Cloud Sync.",
  ],
  [
    "HKDF-SHA256 credential encryption",
    "AWS keys are encrypted at rest with Fernet keys derived through domain-separated HKDF-SHA256. The legacy SHA-256 derivation is kept read-only for migrations.",
  ],
  [
    "Offline public-key licensing",
    "Pro licences are signed with Ed25519 and only the public key ships in the binary. Validation is offline, with no phone-home.",
  ],
  [
    "SHA-256 hash-chained audit log",
    "Enterprise writes a tamper-evident audit log. Every entry chains to the previous hash, and /api/v1/enterprise/audit-log/verify walks the chain from genesis.",
  ],
  [
    "Transport and rate limits",
    "TLS 1.2 or higher, HSTS, a strict CSP and Permissions-Policy. Sign-in is limited to 5 attempts a minute, password and verification endpoints to 3.",
  ],
  [
    "Open core under BSL 1.1",
    "The code that reads your system is public. Roughly 1,365 tests across backend, frontend, Electron and Playwright run green on every commit.",
  ],
];

function SecurityPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main">
        <PageHero
          eyebrow="Security"
          title="Security, by architecture."
          subtitle="Zero knowledge by design. Your evidence stays on your machine unless you explicitly choose otherwise."
        >
          <p className="font-mono text-[12px] text-ink-3">
            AES-256 at rest &middot; Ed25519 licensing &middot; TLS 1.2+ &middot; telemetry off in
            Enterprise
          </p>
        </PageHero>

        <section>
          <div className="container-cg pb-24 md:pb-32">
            <div className="dossier">
              <div className="dossier-head">
                <span>
                  <b>SECURITY DOSSIER</b> / v{VERSION}
                </span>
                <span>LAST REVIEWED NOVEMBER 2026</span>
              </div>

              <div className="grid gap-x-14 md:grid-cols-2">
                {PILLARS.map(([title, body], i) => (
                  <div key={title} className="border-b border-hairline py-6 md:pr-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10.5px] text-ink-3">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-[16.5px] font-semibold tracking-[-0.015em] text-ink">
                        {title}
                      </h2>
                    </div>
                    <p className="mt-2 max-w-[46ch] pl-6 text-[14px] leading-[1.65] text-ink-2">
                      {body}
                    </p>
                  </div>
                ))}
              </div>

              <p className="dossier-foot">
                The desktop build sends one anonymous install ping a day. It carries a random
                install id, the app version and the OS family, and no username, hostname, IP
                address, file path or evidence. Enterprise sends nothing. CG_TELEMETRY_ENABLED=0
                turns it off for good.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[var(--fog)]">
          <div className="container-cg py-24 md:py-32">
            <div className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
              <div>
                <h2 className="display-2">Disclosure and support.</h2>
                <p className="mt-4 text-[12.5px] text-ink-3">Last updated November 2026</p>
              </div>

              <div className="border-t border-ink">
                <div className="border-b border-hairline py-6">
                  <h3 className="text-[17px] font-semibold text-ink">Responsible disclosure</h3>
                  <p className="mt-2 max-w-[62ch] text-[14.5px] leading-[1.7] text-ink-2">
                    If you find a vulnerability, email{" "}
                    <a
                      href={salesMailto("ComplianceGuard security disclosure")}
                      className="text-link"
                    >
                      {CONTACT_EMAIL}
                    </a>{" "}
                    with the subject Security disclosure. We respond within 72 hours and credit
                    researchers who report valid issues.
                  </p>
                </div>

                <div className="border-b border-hairline py-6">
                  <h3 className="text-[17px] font-semibold text-ink">Supported versions</h3>
                  <p className="mt-2 max-w-[62ch] text-[14.5px] leading-[1.7] text-ink-2">
                    Only the latest release receives security updates. Run the current build from{" "}
                    <a href={`${GITHUB_URL}/releases`} className="text-link">
                      the releases page
                    </a>
                    .
                  </p>
                </div>

                <div className="border-b border-hairline py-6">
                  <h3 className="text-[17px] font-semibold text-ink">Contact</h3>
                  <p className="mt-2 text-[14.5px] text-ink-2">
                    <a
                      href={salesMailto("ComplianceGuard security disclosure")}
                      className="text-link"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
