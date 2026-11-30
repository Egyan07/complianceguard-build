/**
 * The product, shown rather than described: three screens at full width,
 * alternating with their explanation, then four capabilities as ruled rows.
 * Screenshots carry the section; there are no icon tiles.
 */

const SPOTLIGHTS = [
  {
    label: "Dashboard",
    src: "/screenshots/Dashboard.png",
    alt: "ComplianceGuard dashboard at 84 percent, on track, 36 of 43 SOC 2 criteria covered and 7 not yet assessed, with framework tabs below",
    width: 1483,
    height: 923,
    title: "Where you stand, to the control.",
    body: "Coverage updates the moment a pass finishes. See which of the 43 SOC 2 criteria hold the evidence they need, which are missing it, and the remediation script for each gap, before you engage an auditor.",
  },
  {
    label: "Score trend",
    src: "/screenshots/ScoreTrend.png",
    alt: "Evaluation history chart rising to 84 percent over 20 evaluations, up 26 points since September 3, banded by readiness zone",
    width: 1483,
    height: 923,
    title: "Readiness over time, not a snapshot.",
    body: "Each scan lands on the same timeline, banded by zone, so you can show an auditor the direction of travel and the evaluation that produced every point.",
  },
  {
    label: "Fleet view",
    src: "/screenshots/CloudDashboard.png",
    alt: "Cloud dashboard listing five synced machines with their score, last sync date and compliance status",
    width: 1483,
    height: 923,
    title: "Every machine on one page.",
    body: "Synced machines report their score, their last check-in and any drift from the last pass. Pro covers ten machines and ten users, Enterprise covers the fleet.",
  },
];

const CAPABILITIES: [string, string][] = [
  [
    "Cloud evidence in the same pack",
    "Connect an AWS account once. IAM configuration, S3 bucket policies and security settings join the endpoint evidence on every pass.",
  ],
  [
    "A pack an auditor can read",
    "Every report exports as a PDF mapped control by control, with the evidence and the evaluation history behind it.",
  ],
  [
    "Credentials that stay put",
    "AWS credentials are encrypted at rest with HKDF-SHA256-derived Fernet keys and stored on the machine, not with us.",
  ],
  [
    "Runs with no internet",
    "Collection and reporting work fully offline, for restricted networks and air-gapped sites.",
  ],
];

export function FeatureSpotlights() {
  return (
    <section id="features">
      <div className="container-cg pb-20 pt-24 md:pb-24 md:pt-32">
        <h2 className="display-2 max-w-[20ch]">
          The machine keeps its own record.
        </h2>

        <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
          {SPOTLIGHTS.map((s, i) => (
            <div
              key={s.label}
              className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="mono-tag">{s.label}</p>
                <h3 className="display-3 mt-3 max-w-[16ch]">{s.title}</h3>
                <p className="mt-4 max-w-[40ch] text-[15.5px] leading-[1.65] text-ink-2">
                  {s.body}
                </p>
              </div>
              <div className="shot">
                <img
                  src={s.src}
                  alt={s.alt}
                  width={s.width}
                  height={s.height}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-px border-t border-hairline sm:grid-cols-2 md:mt-28">
          {CAPABILITIES.map(([title, body]) => (
            <div key={title} className="border-b border-hairline py-7 sm:pr-10">
              <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-ink">{title}</h3>
              <p className="mt-2 max-w-[46ch] text-[14.5px] leading-[1.65] text-ink-2">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
