import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { buildMeta, VERSION } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () =>
    buildMeta({
      title: "About | ComplianceGuard",
      description:
        "Compliance evidence gathered where it originates: SOC 2, ISO 27001, HIPAA, GDPR and NIST CSF 2.0, scored on the endpoint. Local-first, source-available, built by one developer.",
      path: "/about",
    }),
  component: AboutPage,
});

const STATS: [string, string][] = [
  ["1,365", "tests passing across the stack"],
  ["319", "controls, obligations and subcategories"],
  ["8", "evidence categories per machine"],
  ["3", "operating systems supported"],
  ["7", "CI jobs in the main pipeline"],
  ["0 bytes", "of evidence uploaded, ever"],
];

const PRINCIPLES: [string, string][] = [
  [
    "Data sovereignty by default",
    "Evidence, credentials and reports live in a local database on the machine and stay there. The only outbound call is the anonymous install ping, disclosed on the security page.",
  ],
  [
    "Evidence you can audit",
    "The collector is source available under BSL 1.1. You can read every line of the code that reads your systems, and so can your auditor.",
  ],
  [
    "Honest scope",
    "The product does endpoint evidence, scoring and reporting. It does them rigorously, and it does not claim integrations or services it does not ship.",
  ],
];

const DOES = [
  "Collects endpoint evidence directly on Windows, macOS and Linux",
  "Scores SOC 2, ISO 27001, HIPAA, GDPR and NIST CSF 2.0 in one pass",
  "Stores everything locally, with no evidence upload",
  "Exports a PDF evidence pack, mapped control by control",
];

function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main">
        <PageHero
          eyebrow="About"
          title="Compliance evidence should live where the evidence lives."
          subtitle="ComplianceGuard collects and scores endpoint evidence for SOC 2, ISO 27001, HIPAA, GDPR and NIST CSF 2.0, locally, on the machines being audited."
        />

        <section>
          <div className="container-cg pb-24 md:pb-32">
            <div className="grid gap-12 border-t border-hairline pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
              <div className="max-w-[64ch] space-y-5 text-[16px] leading-[1.7] text-ink-2">
                <p>
                  Compliance platforms moved to the cloud. The evidence did not. Disk encryption
                  status, firewall configuration, patch level and screen-lock policy are the
                  controls auditors actually check, and they live on endpoints, where a cloud
                  integration cannot see them.
                </p>
                <p>
                  Cloud-first platforms such as Vanta solve a different problem well. They
                  orchestrate SaaS and infrastructure integrations at scale, but they ask teams to
                  ship sensitive evidence to a vendor cloud to get it, and they leave the endpoint
                  layer largely uncovered.
                </p>
                <p>
                  That gap is the reason this product exists. Evidence should be collected, scored
                  and signed on the machine where it originates, so readiness can go to an auditor
                  without the infrastructure going anywhere else.
                </p>
              </div>

              <aside className="paper-note self-start">
                <p className="mono-tag">What it actually does</p>
                <ul className="mt-4">
                  {DOES.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 border-b border-[var(--hairline)] py-3 text-[14.5px] leading-[1.55] text-ink last:border-b-0"
                    >
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 11 11"
                        aria-hidden="true"
                        className="mt-1.5 shrink-0"
                      >
                        <path
                          d="M1 6l3 3 6-7"
                          fill="none"
                          stroke="var(--azure)"
                          strokeWidth="1.6"
                          strokeLinecap="square"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[12.5px] text-ink-3">
                  One pass, five frameworks, telemetry off in Enterprise.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-[var(--fog)]">
          <div className="container-cg py-24 md:py-32">
            <h2 className="display-2 max-w-[18ch]">Engineering you can verify.</h2>

            <dl className="mt-12 grid gap-x-12 gap-y-10 border-t border-ink pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {STATS.map(([value, label]) => (
                <div key={label}>
                  <dt className="tnum text-[48px] font-semibold leading-none tracking-[-0.045em] text-ink">
                    {value}
                  </dt>
                  <dd className="mt-3 max-w-[26ch] text-[13.5px] leading-[1.5] text-ink-2">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 max-w-[56ch] text-[12.5px] leading-[1.6] text-ink-3">
              Source available under BSL 1.1. Version {VERSION} ships cross-platform: Windows
              installers, macOS builds for Intel and Apple silicon, and Linux AppImage and deb
              packages.
            </p>
          </div>
        </section>

        <section>
          <div className="container-cg py-24 md:py-32">
            <p className="mono-tag">The product</p>
            <h2 className="display-2 mt-4 max-w-[20ch]">The dashboard you hand to auditors.</h2>
            <figure id="product" className="mt-10 scroll-mt-20">
              <div className="shot">
                <img
                  src="/screenshots/Dashboard.png"
                  alt="ComplianceGuard dashboard at 84 percent, on track, 36 of 43 SOC 2 criteria covered and 7 not yet assessed"
                  width={1483}
                  height={923}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 text-[12.5px] text-ink-3">
                Coverage after a first pass. Every figure traces back to a control.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="border-t border-hairline">
          <div className="container-cg py-24 md:py-32">
            <h2 className="display-2 max-w-[18ch]">Three commitments we build against.</h2>
            <div className="mt-12 border-t border-ink">
              {PRINCIPLES.map(([title, body], i) => (
                <div
                  key={title}
                  className="grid gap-x-8 gap-y-2 border-b border-hairline py-7 md:grid-cols-[3rem_16rem_1fr]"
                >
                  <span className="font-mono text-[11.5px] text-ink-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-ink">{title}</h3>
                  <p className="max-w-[60ch] text-[14.5px] leading-[1.65] text-ink-2">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
