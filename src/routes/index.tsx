import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TheGap } from "@/components/TheGap";
import { HowItWorks } from "@/components/HowItWorks";
import { EvidenceSources } from "@/components/EvidenceSources";
import { FeatureSpotlights } from "@/components/FeatureSpotlights";
import { FrameworksSection } from "@/components/FrameworksSection";
import { TrustArchitecture } from "@/components/TrustArchitecture";
import { EnterpriseSection } from "@/components/EnterpriseSection";
import { FitCheck } from "@/components/FitCheck";
import { HomepageFAQ } from "@/components/HomepageFAQ";
import { FAQS } from "@/lib/faq";
import { Footer } from "@/components/Footer";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { buildMeta, DOWNLOAD_URL, SITE_URL, TIERS, VERSION, salesMailto } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

export const Route = createFileRoute("/")({
  head: () => ({
    ...buildMeta({
      title: "ComplianceGuard | SOC 2 evidence that never leaves your machine",
      description:
        "Collect, score and sign SOC 2 evidence straight from your Windows, macOS and Linux endpoints. Five frameworks, one scan, evidence never leaves your network.",
      path: "/",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "ComplianceGuard",
          applicationCategory: "SecurityApplication",
          operatingSystem: "Windows, macOS, Linux",
          version: VERSION,
          description:
            "Endpoint compliance evidence collection for SOC 2, ISO 27001, HIPAA and GDPR. Evidence stays on your machine.",
          url: SITE_URL,
          offers: TIERS.map((t) => ({
            "@type": "Offer",
            name: t.name,
            price: String(t.monthly),
            priceCurrency: "USD",
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: LandingPage,
});

const COMPARE: [string, string, string, string][] = [
  ["Evidence source", "The endpoint itself", "Cloud and SaaS integrations", "Cloud and SaaS integrations"],
  ["Evidence stays on your machine", "yes", "no", "no"],
  ["Works offline or air-gapped", "yes", "no", "no"],
  ["Frameworks", "SOC 2 · ISO 27001 · HIPAA · GDPR · NIST", "Broad multi-framework", "Broad multi-framework"],
  ["Pricing", "Flat rate, real free tier", "Annual platform fee", "Annual platform fee"],
  ["Time to first score", "Minutes", "Days to weeks", "Days to weeks"],
  ["Source code", "BSL 1.1, source available", "Proprietary", "Proprietary"],
  ["Free tier", "yes", "no", "no"],
];

function Mark({ value }: { value: string }) {
  if (value === "yes") return <span className="font-mono text-[12px] text-ink">Yes</span>;
  if (value === "no") return <span className="font-mono text-[12px] text-ink-3">No</span>;
  return <span className="text-[13.5px] text-ink-2">{value}</span>;
}

function Comparison() {
  return (
    <section>
      <div className="container-cg py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="display-2 max-w-[16ch]">Different by architecture.</h2>
          <p className="max-w-[38ch] text-[15px] leading-[1.6] text-ink-2">
            Cloud-first platforms automate evidence through SaaS, cloud, identity and MDM
            integrations. ComplianceGuard collects it from the machine. The difference is where the
            evidence comes from and where it stays.
          </p>
        </div>

        {/* Mobile: one entry per capability. */}
        <div className="mt-10 border-t border-ink md:hidden">
          {COMPARE.map((row) => (
            <div key={row[0]} className="border-b border-hairline py-4">
              <p className="text-[14px] font-medium text-ink">{row[0]}</p>
              <p className="mt-1.5 flex items-baseline gap-2">
                <span className="font-mono text-[10.5px] text-ink-3">Here</span>
                <Mark value={row[1]} />
              </p>
              <p className="mt-1 text-[12px] text-ink-3">
                Vanta: {row[2]} &middot; Drata: {row[3]}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 hidden overflow-x-auto md:block">
          <table className="log-table" style={{ minWidth: 640 }}>
            <thead>
              <tr>
                <th style={{ width: "30%" }}>Capability</th>
                <th style={{ color: "var(--ink)", borderBottomColor: "var(--ink)" }}>
                  ComplianceGuard
                </th>
                <th>Vanta</th>
                <th>Drata</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((row) => (
                <tr key={row[0]}>
                  <td className="font-medium text-ink">{row[0]}</td>
                  <td>
                    <Mark value={row[1]} />
                  </td>
                  <td>
                    <Mark value={row[2]} />
                  </td>
                  <td>
                    <Mark value={row[3]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[12px] text-ink-3">
          Competitor capabilities from public information as of 2026. Comparison of collection
          reach, not vendor quality.
        </p>
      </div>
    </section>
  );
}

function PricingPreview() {
  return (
    <section className="bg-[var(--fog)]">
      <div className="container-cg py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="display-2">Start free. Scale when ready.</h2>
          <p className="max-w-[34ch] text-[15px] leading-[1.6] text-ink-2">
            Self-hosted and billed annually. Managed hosting on every paid plan.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TIERS.map((t) => (
            <div key={t.name} className={`tier-sheet ${t.featured ? "lift" : ""}`}>
              <div className="tier-meta">
                <span>SELF-HOSTED</span>
                <span>{t.name === "Free" ? "FREE FOREVER" : "BILLED ANNUALLY"}</span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[14px] font-medium text-ink">{t.name}</p>
                {t.featured && (
                  <span className="font-mono text-[10.5px] text-azure">Audit pack</span>
                )}
              </div>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="tnum text-[46px] font-semibold leading-none tracking-[-0.04em] text-ink">
                  ${t.monthly.toLocaleString("en-US")}
                </span>
                <span className="text-[13px] text-ink-3">
                  {t.monthly === 0 ? "forever" : "/month"}
                </span>
              </div>

              <p className="mt-4 max-w-[32ch] text-[14px] leading-[1.55] text-ink-2">{t.tagline}</p>

              <ul className="mt-6 flex-1">
                {t.features.slice(0, 4).map((x) => (
                  <li
                    key={x}
                    className="border-t border-[var(--hairline)] py-2.5 text-[13.5px] leading-[1.5] text-ink-2"
                  >
                    {x}
                  </li>
                ))}
              </ul>

              <a
                href={t.cta.href}
                className={`${t.featured ? "btn-primary" : "btn-outline"} mt-7 w-full`}
                onClick={() =>
                  trackConversion(
                    t.name === "Free" ? "download_click" : "contact_sales_click",
                    `home-${t.name.toLowerCase()}`,
                  )
                }
              >
                {t.cta.label}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[12.5px] text-ink-3">
            No card for the free tier. Cancel a paid plan any time.
          </p>
          <Link to="/pricing" className="ref-link text-[13.5px]">
            All plans and managed hosting
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="on-dark bg-ink">
      <div className="container-cg py-24 md:py-32">
        <h2 className="display-2 max-w-[20ch] text-white">
          Walk into the audit with the evidence already collected.
        </h2>
        <div className="mt-10 flex flex-col gap-8 border-t border-white/20 pt-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[48ch] text-[15.5px] leading-[1.65] text-white/65">
            Scored, hashed and under your control. The free tier covers all 43 SOC 2 criteria on one
            machine, with no account and no card.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={DOWNLOAD_URL}
              className="btn-on-navy"
              onClick={() => trackConversion("download_click", "home-bottom-cta")}
            >
              Download for free
            </a>
            <a
              href={salesMailto("ComplianceGuard sales enquiry")}
              className="btn-ghost-on-navy"
              onClick={() => trackConversion("contact_sales_click", "home-bottom-cta")}
            >
              Contact sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main">
        <Hero />
        <TheGap />
        <HowItWorks />
        <EvidenceSources />
        <FeatureSpotlights />
        <FrameworksSection />
        <TrustArchitecture />
        <Comparison />
        <EnterpriseSection />
        <FitCheck />
        <PricingPreview />
        <HomepageFAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
