import { Link } from "@tanstack/react-router";
import { Github } from "lucide-react";
import { LogoMark } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { DOWNLOAD_URL, GITHUB_URL, VERSION, salesMailto } from "@/lib/site";
import { trackConversion, type ConversionEvent } from "@/lib/analytics";

const productLinks = [
  { label: "Product", to: "/" },
  { label: "Pricing", to: "/pricing" },
  { label: "Changelog", to: "/changelog" },
  { label: "Download", href: DOWNLOAD_URL, track: "download_click" as const },
  { label: "GitHub", href: GITHUB_URL },
] as const;

const companyLinks = [
  { label: "About", to: "/about" },
  { label: "Security", to: "/security" },
  { label: "Trust", to: "/trust" },
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  {
    label: "Contact sales",
    href: salesMailto("ComplianceGuard sales enquiry"),
    track: "contact_sales_click" as const,
  },
] as const;

const resourceLinks = [
  { label: "What is SOC 2?", to: "/resources/what-is-soc2" },
  { label: "SOC 2 checklist", to: "/resources/soc2-checklist" },
  { label: "Vanta alternative", to: "/resources/vanta-alternative" },
  { label: "Documentation", href: `${GITHUB_URL}#readme` },
  { label: "Releases", href: `${GITHUB_URL}/releases` },
] as const;

const linkClass = "block py-1.5 text-[13px] text-ink-2 transition-colors hover:text-ink";

const NEWSLETTER_ENABLED = import.meta.env.VITE_NEWSLETTER_ENABLED === "1";

type FooterLink = { label: string; to?: string; href?: string; track?: ConversionEvent };

function FooterColumn({ label, links }: { label: string; links: readonly FooterLink[] }) {
  return (
    <nav aria-label={label}>
      <p className="text-[12px] font-semibold text-ink">{label}</p>
      <ul className="mt-3">
        {links.map((l) => {
          const track = l.track;
          return (
            <li key={l.label}>
              {l.href ? (
                <a
                  href={l.href}
                  className={linkClass}
                  onClick={track ? () => trackConversion(track, "footer") : undefined}
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {l.label}
                </a>
              ) : (
                <Link to={l.to!} className={linkClass}>
                  {l.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-[var(--fog)]">
      <div className="container-cg py-14 md:py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="ComplianceGuard home">
              <LogoMark size={24} />
              <span className="text-[15px] font-semibold text-ink" style={{ letterSpacing: "-0.02em" }}>
                ComplianceGuard
              </span>
            </Link>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-[1.55] text-ink-2">
              Endpoint evidence for SOC 2, ISO 27001, HIPAA, GDPR and NIST CSF 2.0. Collected on the
              machine, kept under your control.
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ComplianceGuard on GitHub"
              className="mt-5 inline-flex text-ink-3 transition-colors hover:text-ink"
            >
              <Github size={17} />
            </a>
            {NEWSLETTER_ENABLED && (
              <div className="mt-6">
                <NewsletterForm />
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <FooterColumn label="Product" links={productLinks} />
          </div>
          <div className="md:col-span-2">
            <FooterColumn label="Company" links={companyLinks} />
          </div>
          <div className="md:col-span-3">
            <FooterColumn label="Resources" links={resourceLinks} />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-hairline pt-6 text-[12px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 ComplianceGuard. Source available under BSL 1.1.</p>
          <p className="font-mono">v{VERSION}</p>
        </div>
      </div>
    </footer>
  );
}
