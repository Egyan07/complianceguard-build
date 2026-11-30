import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { buildMeta, CONTACT_EMAIL } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () =>
    buildMeta({
      title: "Privacy Policy | ComplianceGuard",
      description:
        "How ComplianceGuard handles data: evidence stays in a local database, the site stores only the emails you submit, and analytics are cookieless.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 border-t border-hairline pt-8">
      <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{title}</h2>
      <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-ink-2">{children}</div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <PageHero
          eyebrow="Legal"
          title="Privacy policy."
          subtitle="Your compliance evidence stays on your machine. The only personal data we hold is an email address you choose to give us."
          ornament="none"
        />

        <div className="container-cg pb-24">
          <div className="max-w-[680px]">
            <p className="mono-tag">Last updated · November 2026</p>

            <Section title="What we collect">
              <p>
                The ComplianceGuard desktop application stores all evidence data, AWS credentials,
                and compliance reports locally on your machine in a SQLite database. The desktop
                application sends none of this to our servers.
              </p>
              <p>
                The ComplianceGuard website collects your email address if you voluntarily submit it
                through the waitlist or contact form. We store it in a secured Supabase database. We
                do not sell, share, or rent your email address to third parties.
              </p>
            </Section>

            <Section title="What we don't collect">
              <p>
                We do not collect your compliance evidence, your AWS credentials, your endpoint scan
                results, your audit reports, or any personally identifiable information beyond what
                you voluntarily provide.
              </p>
              <p>
                The desktop application sends one anonymous install ping a day by default. It carries
                a random install id generated on the machine, the app version and the operating system
                family. It carries no username, hostname, IP address, file path or evidence. Set
                CG_TELEMETRY_ENABLED=0, or run an Enterprise licence, and it stops permanently.
              </p>
            </Section>

            <Section title="Cookies and local storage">
              <p>
                The ComplianceGuard website uses no tracking cookies. It loads one open-source
                analytics script (Umami) that counts aggregate pageviews and button clicks without
                cookies or personal data. No other analytics scripts run. We use localStorage and
                sessionStorage for interface preferences only, for example, dismissed banners and
                saved checklist progress. This data never leaves your browser.
              </p>
            </Section>

            <Section title="Third-party services">
              <p>
                The website uses Supabase to store submitted email addresses. Supabase's privacy
                policy is available at{" "}
                <a
                  href="https://supabase.com/privacy"
                  className="text-link hover:underline"
                  rel="noreferrer"
                >
                  supabase.com/privacy
                </a>
                . The website also uses Umami, an open-source cookieless analytics service, to count
                aggregate pageviews and button clicks, with no cookies, no personal data and no
                cross-site tracking. No other third-party data processors are used.
              </p>
            </Section>

            <Section title="Data retention">
              <p>
                Email addresses submitted to the waitlist are retained until you request deletion.
                To request deletion, email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link hover:underline">
                  {CONTACT_EMAIL}
                </a>{" "}
                with the subject "Delete my data."
              </p>
            </Section>

            <Section title="Your rights">
              <p>
                You have the right to access, correct, or delete any personal data we hold about
                you. Contact{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link hover:underline">
                  {CONTACT_EMAIL}
                </a>{" "}
                for any data request.
              </p>
            </Section>

            <Section title="Contact">
              <p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
