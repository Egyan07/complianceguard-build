import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { buildMeta, DOWNLOAD_URL, TIERS, salesMailto } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

export const Route = createFileRoute("/pricing")({
  head: () =>
    buildMeta({
      title: "Pricing | ComplianceGuard",
      description:
        "ComplianceGuard pricing: Free forever, Pro from $149/month, Enterprise from $599/month flat. Self-hosted or managed hosting. No per-seat fees.",
      path: "/pricing",
    }),
  component: PricingPage,
});

const FAQS = [
  {
    q: "Is ComplianceGuard a cloud SaaS tool?",
    a: "No. It is a desktop application that runs on your machine. Evidence, AWS credentials and reports are stored in a local database, and endpoint evidence stays there until you explicitly sync it.",
  },
  {
    q: "What is the difference between self-hosted and managed?",
    a: "Self-hosted means you deploy the dashboard on your own infrastructure, so the data stays under your control and the price is lower because you run the server. Managed means we host the dashboard, handle uptime, backups and updates. In both cases endpoint evidence never leaves your machines until you sync.",
  },
  {
    q: "What does the free tier include?",
    a: "Full collection across all eight categories on Windows, macOS or Linux, all 43 SOC 2 criteria with an overall coverage score, for one machine and one user. Per-control scoring, trend history, remediation scripts, PDF reports and the multi-machine dashboard are part of Pro.",
  },
  {
    q: "Can I use it for ISO 27001, HIPAA or GDPR?",
    a: "Yes. Five frameworks share one collection pass: SOC 2 (43 criteria), ISO/IEC 27001:2022 (93 controls), the HIPAA Security Rule (47 safeguards), GDPR (38 obligations) and NIST CSF 2.0 (98 of 106 subcategories).",
  },
  {
    q: "Does a high score mean I am compliant?",
    a: "No. The score measures evidence coverage, meaning whether the evidence each criterion expects has been collected. It is not a legal or audit determination. Criteria that depend on organizational facts stay not assessed until you upload that evidence. The opinion comes from a licensed auditor.",
  },
  {
    q: "Do you store my AWS credentials?",
    a: "They are encrypted at rest on your machine with HKDF-SHA256-derived Fernet keys, and read only during evidence collection.",
  },
  {
    q: "How does licensing work?",
    a: "Licence keys are signed with Ed25519 and verified offline. There is no licence server and no phone-home, which is what makes the air gap possible.",
  },
];

function PricingPage() {
  const [managed, setManaged] = useState(false);

  const visible = managed ? TIERS.filter((t) => t.managedMonthly !== null) : TIERS;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHero
          eyebrow="Pricing"
          title={
            <>
              Flat pricing.
              <br />
              No per-seat math.
            </>
          }
          subtitle="One rate per deployment, billed annually. Run the server yourself, or let us run it for you. Endpoint evidence stays on your machines either way."
        >
          <div className="seg" role="group" aria-label="Hosting model">
            {[
              { label: "Self-hosted", value: false },
              { label: "Managed hosting", value: true },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setManaged(opt.value)}
                aria-pressed={managed === opt.value}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </PageHero>

        <section className="pb-20 md:pb-28">
          <div
            className={`container-cg grid gap-6 ${
              managed ? "mx-auto max-w-[900px] md:grid-cols-2" : "md:grid-cols-3"
            }`}
          >
            {visible.map((t, idx) => {
              const live = managed && t.managedMonthly !== null;
              const monthly = live ? (t.managedMonthly as number) : t.monthly;
              const annual = monthly * 12;
              const n = idx + 1;

              return (
                <article
                  key={t.name}
                  className={`tier-sheet ${t.featured && !managed ? "lift" : ""}`}
                >
                  {t.featured && !managed && <span className="tier-seal">PRO</span>}

                  <div className="tier-meta">
                    <span>{live ? "MANAGED HOSTING" : "SELF-HOSTED"}</span>
                    <span>{String(n).padStart(2, "0")}</span>
                  </div>

                  <h2 className="mt-5 text-[17px] font-semibold tracking-[-0.02em]">
                    {t.name}
                    {live ? " managed" : ""}
                  </h2>

                  <div className="tier-price">
                    <b>${monthly.toLocaleString("en-US")}</b>
                    <span>{monthly === 0 ? "forever" : "/month"}</span>
                  </div>

                  <p className="tier-annual">
                    {monthly === 0
                      ? "NO CARD · NO ACCOUNT"
                      : `$${annual.toLocaleString("en-US")} BILLED ANNUALLY`}
                  </p>

                  <p className="mt-5 max-w-[32ch] text-[14px] leading-[1.55] text-ink-2">
                    {t.tagline}
                  </p>

                  <ul className="mt-6 flex-1">
                    {t.features.map((x) => (
                      <li key={x} className="border-t border-[var(--hairline)] py-2.5 text-[13px] leading-[1.5] text-ink-2">
                        {x}
                      </li>
                    ))}
                    {live && (
                      <>
                        <li className="border-t border-[var(--hairline)] py-2.5 text-[13px] leading-[1.5] text-ink-2">
                          Zero server setup. Uptime, backups and updates handled
                        </li>
                        <li className="border-t border-[var(--hairline)] py-2.5 text-[13px] leading-[1.5] text-ink-2">
                          {t.name === "Enterprise"
                            ? "Dedicated infrastructure and onboarding"
                            : "Onboarding assistance"}
                        </li>
                      </>
                    )}
                  </ul>

                  <a
                    href={t.cta.href}
                    className={`${t.featured ? "btn-primary" : "btn-outline"} mt-8 w-full`}
                    onClick={() =>
                      trackConversion(
                        t.name === "Free" ? "download_click" : "contact_sales_click",
                        `pricing-${t.name.toLowerCase()}${live ? "-managed" : ""}`,
                      )
                    }
                  >
                    {t.cta.label}
                  </a>
                </article>
              );
            })}
          </div>

          <div className="container-cg mt-10">
            <p className="max-w-[64ch] text-[12.5px] leading-[1.6] text-ink-3">
              Self-hosted keeps the server on your infrastructure. Managed hosting moves the
              dashboard to us. Endpoint evidence stays on your machines either way, until you sync.
              Prices are per deployment, billed annually.
            </p>
          </div>
        </section>

        <section className="on-dark bg-ink">
          <div className="container-cg py-16 md:py-20">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="mono-tag">Enterprise</p>
                <h2 className="display-2 mt-4 max-w-[26ch] text-white">
                  Air-gapped, <span className="whitespace-nowrap">tamper-evident</span>, fully
                  sovereign.
                </h2>
                <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.65] text-white/65">
                  SHA-256 hash-chained audit log, admin and auditor roles, custom PDF branding,
                  NDJSON export and a hardened Docker bundle with zero outbound calls.
                </p>
              </div>
              <a
                href={salesMailto("ComplianceGuard Enterprise")}
                className="btn-on-navy shrink-0"
                onClick={() => trackConversion("contact_sales_click", "pricing-enterprise-band")}
              >
                Contact sales
              </a>
            </div>
          </div>
        </section>

        <section className="bg-[var(--fog)]">
          <div className="container-cg py-24 md:py-32">
            <div className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-20">
              <div>
                <h2 className="display-2">Common questions.</h2>
                <p className="mt-4 max-w-[26ch] text-[14px] leading-[1.6] text-ink-2">
                  What buyers ask before they install anything.
                </p>
              </div>
              <div className="border-t border-ink">
                {FAQS.map((f, i) => (
                  <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container-cg py-24 md:py-32">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
              <h2 className="display-2 max-w-[18ch]">Start with the free scan.</h2>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={DOWNLOAD_URL}
                  className="btn-primary"
                  onClick={() => trackConversion("download_click", "pricing-closing")}
                >
                  Download for free
                </a>
                <Link to="/" className="btn-outline">
                  Back to home
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b border-hairline">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-start justify-between gap-6 py-5 text-left"
        >
          <span className="max-w-[52ch] text-[16px] font-medium leading-snug tracking-[-0.015em] text-ink">
            {q}
          </span>
          <Plus
            size={16}
            aria-hidden
            className="mt-1 shrink-0 text-ink-3 transition-transform duration-200"
            style={{ transform: open ? "rotate(45deg)" : undefined }}
          />
        </button>
      </h3>
      <div
        className="grid transition-[grid-template-rows] duration-300"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", transitionTimingFunction: "var(--ease-out)" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-[64ch] pb-6 pr-8 text-[14.5px] leading-[1.7] text-ink-2">{a}</p>
        </div>
      </div>
    </div>
  );
}
