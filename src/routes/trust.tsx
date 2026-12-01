import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ChainDemo } from "@/components/ChainDemo";
import { buildMeta, CONTACT_EMAIL, DOWNLOAD_URL, GITHUB_URL, VERSION, salesMailto } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

export const Route = createFileRoute("/trust")({
  head: () =>
    buildMeta({
      title: "Trust | ComplianceGuard",
      description:
        "The trust center: source-available code, zero-knowledge design, hash-chained audit logs you can verify, flat pricing, and honest SOC 2 coverage.",
      path: "/trust",
    }),
  component: TrustPage,
});

const NEVER: [string, string][] = [
  [
    "Your evidence",
    "Password policies, firewall rules and event logs are collected into a local database on your machine. Nothing is uploaded unless you turn on Cloud Sync.",
  ],
  [
    "Your credentials",
    "AWS keys are encrypted at rest with Fernet keys derived through domain-separated HKDF-SHA256, and read only during collection.",
  ],
  [
    "Your reports",
    "PDF readiness reports are generated locally and rendered on your machine. Nothing to intercept, because nothing is transmitted.",
  ],
];

const OPEN_CORE: [string, string][] = [
  [
    "Source available under BSL 1.1",
    "Every collector, scoring rule and report template is public. You can read the code that reads your system.",
  ],
  [
    "Tested on every commit",
    "Roughly 1,365 tests across backend, frontend, Electron and Playwright run green in CI before anything ships.",
  ],
  [
    "Built from the tagged source",
    "Every installer is compiled by CI from a tagged release. What is on GitHub is what runs on your machine.",
  ],
];

const FRAMEWORKS: [string, string, string, string][] = [
  ["SOC 2", "43", "criteria", "The 2017 Trust Services Criteria, scored by evidence coverage with per-criterion assessment modes."],
  ["ISO/IEC 27001:2022", "93", "controls", "The complete Annex A. The withdrawn 2013 definition is archived so historical evaluations render unchanged."],
  ["HIPAA Security Rule", "47", "safeguards", "Administrative, physical and technical safeguards across all five 45 CFR Part 164 sections."],
  ["GDPR", "38", "obligations", "Obligations classified by what endpoint evidence can establish. Organizational duties are never scored as done because a scan ran."],
  ["NIST CSF 2.0", "106", "subcategories", "All six functions from Govern to Recover. Recovery sits at manual upload, because a scan cannot verify that a restore worked."],
];

const HONESTY: [string, string][] = [
  [
    "Flat pricing, no per-seat math",
    "One rate per deployment: Pro at $149 a month and Enterprise at $599, billed annually and self-hosted, or managed hosting. No surprises at renewal.",
  ],
  [
    "The free tier is the product",
    "Full collection, all 43 SOC 2 criteria and an overall coverage score on one machine. It exists so you can judge the output before paying.",
  ],
  [
    "No data to monetise",
    "We do not see your evidence, and we never will. There is no database of customer evidence to sell.",
  ],
];

function TrustPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main">
        <PageHero
          eyebrow="Trust center"
          title={
            <>
              Don&rsquo;t believe us.
              <br />
              Verify us.
            </>
          }
          subtitle="We are a small, independent tool asking to sit inside your network. So here is everything to check before saying yes: the source, the data flow, the tamper evidence and the pricing."
        />

        <section>
          <div className="container-cg pb-24 md:pb-32">
            <div className="grid min-w-0 gap-10 border-t border-hairline pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <h2 className="display-2 max-w-[16ch]">Break the chain. Watch it get caught.</h2>
                <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.65] text-ink-2">
                  Enterprise appends every evaluation, collection and configuration change to a
                  hash-chained log. Each entry is keyed with HMAC-SHA256 over all seven fields and
                  linked to the entry before it. Edit one field and the chain breaks. Try it.
                </p>
              </div>

              <div className="ledger min-w-0">
                <ChainDemo />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--fog)]">
          <div className="container-cg py-24 md:py-32">
            <h2 className="display-2 max-w-[16ch]">Nothing we can leak.</h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.65] text-ink-2">
              There is no ComplianceGuard database full of customer evidence, because there is
              nothing to put in it.
            </p>

            <div className="mt-12 grid gap-10 border-t border-ink pt-8 md:grid-cols-3 md:gap-0">
              {NEVER.map(([title, body], i) => (
                <div
                  key={title}
                  className={`md:pr-8 ${i > 0 ? "md:border-l md:border-l-[var(--hairline)] md:pl-8" : ""}`}
                >
                  <p className="font-mono text-[11px] text-ink-3">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.02em] text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-[38ch] text-[14px] leading-[1.65] text-ink-2">{body}</p>
                </div>
              ))}
            </div>

            <Link to="/security" className="ref-link mt-10 text-[15px]">
              Transport, keys, rate limits and the air-gapped bundle
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </section>

        <section>
          <div className="container-cg py-24 md:py-32">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <h2 className="display-2 max-w-[14ch]">Read the code that reads your system.</h2>
                <p className="mt-5 max-w-[36ch] text-[14.5px] leading-[1.65] text-ink-2">
                  Current release v{VERSION}. Every installer is built from source and published
                  with its checksum.
                </p>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ref-link mt-5 text-[15px]"
                >
                  Browse the repository
                  <ArrowRight size={15} aria-hidden />
                </a>
              </div>

              <div className="border-t border-ink">
                {OPEN_CORE.map(([title, body]) => (
                  <div key={title} className="border-b border-hairline py-6">
                    <h3 className="text-[16px] font-semibold text-ink">{title}</h3>
                    <p className="mt-2 max-w-[54ch] text-[14.5px] leading-[1.65] text-ink-2">
                      {body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--fog)]">
          <div className="container-cg py-24 md:py-32">
            <h2 className="display-2 max-w-[18ch]">The exact numbers, not marketing.</h2>
            <div className="mt-12 border-t border-ink">
              {FRAMEWORKS.map(([code, count, unit, body]) => (
                <div
                  key={code}
                  className="grid items-baseline gap-x-8 gap-y-2 border-b border-hairline py-6 md:grid-cols-[15rem_1fr_9rem]"
                >
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-ink">{code}</p>
                  <p className="max-w-[56ch] text-[14px] leading-[1.65] text-ink-2">{body}</p>
                  <div className="md:text-right">
                    <span className="tnum text-[32px] font-semibold leading-none tracking-[-0.03em] text-ink">
                      {count}
                    </span>
                    <span className="ml-2 font-mono text-[11px] text-ink-3">{unit}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-[62ch] text-[12.5px] leading-[1.6] text-ink-3">
              A coverage figure is a count of evidence collected, not a legal or audit determination
              of compliance.
            </p>
          </div>
        </section>

        <section>
          <div className="container-cg py-24 md:py-32">
            <h2 className="display-2 max-w-[20ch]">How we make money: we sell the app.</h2>
            <div className="mt-12 border-t border-ink">
              {HONESTY.map(([title, body], i) => (
                <div
                  key={title}
                  className="grid gap-x-8 gap-y-2 border-b border-hairline py-6 md:grid-cols-[3rem_18rem_1fr]"
                >
                  <span className="font-mono text-[11px] text-ink-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[16px] font-semibold text-ink">{title}</h3>
                  <p className="max-w-[56ch] text-[14.5px] leading-[1.65] text-ink-2">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[13px] text-ink-3">
              Every price is published. Nothing is behind talk to sales.
            </p>
          </div>
        </section>

        <section className="border-t border-hairline bg-[var(--fog)]">
          <div className="container-cg py-20 md:py-24">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="display-3 max-w-[24ch]">
                  A human answers, usually within a day.
                </h2>
                <p className="mt-3 max-w-[52ch] text-[14.5px] leading-[1.6] text-ink-2">
                  You are evaluating a tool that touches your audit trail. Ask the person who wrote
                  it. {CONTACT_EMAIL}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={DOWNLOAD_URL}
                  className="btn-primary"
                  onClick={() => trackConversion("download_click", "trust-cta")}
                >
                  Download for free
                </a>
                <a
                  href={salesMailto("ComplianceGuard pre-sales question")}
                  className="btn-outline"
                  onClick={() => trackConversion("contact_sales_click", "trust-cta")}
                >
                  Ask a question
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
