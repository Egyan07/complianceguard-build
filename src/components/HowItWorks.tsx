/**
 * How it works: four steps in a row, then the screen the fourth step produces.
 * The steps are numbered because the order is the product, and the seam
 * between them is a hairline rather than an arrow.
 */


const STEPS: { title: string; body: string }[] = [
  {
    title: "Install",
    body: "Run the installer on Windows, macOS or Linux. No admin rights, no API keys, no agent fleet.",
  },
  {
    title: "Collect",
    body: "One pass reads the OS directly: policy, firewall, encryption, logging, accounts, software.",
  },
  {
    title: "Score",
    body: "Every item maps to a control. Coverage, gaps and remediation scripts appear as it finishes.",
  },
  {
    title: "Export",
    body: "A PDF evidence pack, mapped control by control, plus NDJSON for your own tooling.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20">
      <div className="container-cg py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="display-2 max-w-[16ch]">Four steps to an evidence pack.</h2>
          <p className="max-w-[34ch] text-[15px] leading-[1.6] text-ink-2">
            The free tier needs no server. Install it and the first score is minutes away.
          </p>
        </div>

        <ol className="mt-12 grid gap-px border-t border-hairline pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="lg:pr-8">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11.5px] text-ink-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
                  {s.title}
                </h3>
              </div>
              <p className="mt-2.5 max-w-[34ch] text-[14.5px] leading-[1.6] text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>

        <figure className="mt-16 md:mt-20">
          <div className="shot">
            <img
              src="/screenshots/FrameworkBrowser.png"
              alt="Framework browser listing SOC 2, ISO 27001, HIPAA, GDPR and NIST CSF 2.0 with their control counts"
              width={1483}
              height={923}
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[12.5px] text-ink-3">
            <span>The control library, mapped to evidence</span>
            <span className="font-mono">43 SOC 2 criteria &middot; five frameworks</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
