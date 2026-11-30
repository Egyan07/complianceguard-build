import { Link } from "@tanstack/react-router";
import { DOWNLOAD_URL } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

/**
 * The disqualifier. Saying who should not buy is the cheapest way to make the
 * rest of the page credible, so it gets real space and names the alternative.
 */

const NOT_A_FIT = [
  {
    title: "Your audit is cloud-only",
    body: "If your SOC 2 story is your AWS configuration and nothing that runs on the machines your team uses, a cloud-first platform covers it better.",
    alternatives: [
      { label: "Vanta", href: "https://www.vanta.com/" },
      { label: "Drata", href: "https://drata.com/" },
    ],
  },
  {
    title: "Nothing may run on the endpoints",
    body: "Collection happens on the machine. Managed hosting removes the server work, not the desktop app, so a tool that reads through your MDM or identity provider may fit.",
    alternatives: [],
  },
  {
    title: "You want a whole GRC suite",
    body: "Policies, risk registers, training and vendor intake in one hosted product with SSO. That is a different category, and a dedicated platform is the right purchase.",
    alternatives: [],
  },
];

const FITS = [
  "You run Windows, macOS or Linux endpoints, Intel or Apple silicon",
  "Your next audit is SOC 2, ISO 27001, HIPAA, GDPR or NIST CSF 2.0 readiness",
  "You want evidence from the machine, not only from cloud APIs",
  "You need it offline, air-gapped or fully self-hosted",
];

export function FitCheck() {
  return (
    <section>
      <div className="container-cg py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 className="display-2 max-w-[18ch]">Some teams should not use us.</h2>
            <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.65] text-ink-2">
              Sending you to a better tool costs us a download and saves you a quarter. If any of
              these is your situation, take the alternative.
            </p>

            <div className="mt-10 border-t border-ink">
              {NOT_A_FIT.map((n) => (
                <div key={n.title} className="border-b border-hairline py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[16px] font-semibold text-ink">{n.title}</h3>
                    <span className="shrink-0 font-mono text-[10.5px] text-ink-3">Not a fit</span>
                  </div>
                  <p className="mt-2 max-w-[52ch] text-[14.5px] leading-[1.65] text-ink-2">
                    {n.body}
                  </p>
                  {n.alternatives.length > 0 && (
                    <p className="mt-2 text-[13.5px] text-ink-2">
                      <span className="text-ink-3">Better fit: </span>
                      {n.alternatives.map((a, i) => (
                        <span key={a.label}>
                          {i > 0 && <span className="text-ink-3"> / </span>}
                          <a href={a.href} target="_blank" rel="noreferrer" className="ref-link">
                            {a.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="paper-note">
              <p className="mono-tag">A fit if</p>
              <ul className="mt-5">
                {FITS.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-[var(--hairline)] py-3.5 text-[14.5px] leading-[1.55] text-ink-2 last:border-b-0"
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
              <p className="mt-5 text-[13px] leading-[1.6] text-ink-3">
                The free tier scores all 43 SOC 2 criteria on your first machine before you pay
                anything.
              </p>
              <a
                href={DOWNLOAD_URL}
                className="btn-primary mt-5 w-full"
                onClick={() => trackConversion("download_click", "fitcheck")}
              >
                Download for free
              </a>
              <Link to="/pricing" className="ref-link mt-4 text-[13.5px]">
                Compare plans
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
