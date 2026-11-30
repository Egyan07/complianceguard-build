import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";

import appCss from "../styles.css?url";
import { PageTransition } from "@/components/PageTransition";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* React 19 hoists these into <head>; the route has no head of its own. */}
      <title>Page not found | ComplianceGuard</title>
      <meta name="robots" content="noindex" />
      <Navbar />
      <main id="main" className="flex flex-1 items-center pt-16">
        <div className="container-cg w-full py-24">
          <p className="mono-tag">404 &middot; not in the control library</p>
          <h1 className="page-title mt-5 max-w-[16ch]">
            This page isn&rsquo;t part of the framework.
          </h1>
          <p className="body-lg mt-6 max-w-[46ch] text-ink-2">
            We scanned this address and found no evidence it exists. Check the URL, or pick a
            control that passes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn-primary">
              Back to home
            </Link>
            <Link to="/pricing" className="btn-outline">
              View pricing
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-ink-3">
            <Link to="/security" className="transition-colors hover:text-ink">
              Security
            </Link>
            <Link to="/trust" className="transition-colors hover:text-ink">
              Trust
            </Link>
            <Link to="/changelog" className="transition-colors hover:text-ink">
              Changelog
            </Link>
            <Link to="/resources/what-is-soc2" className="transition-colors hover:text-ink">
              What is SOC 2?
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

// Umami, cookieless and consent-free (the privacy policy promises no cookies
// and no personal data). Website ID is read at build time from
// VITE_UMAMI_WEBSITE_ID; the script is only injected when it is present, so
// local builds stay clean. Conversion events fire from @/lib/analytics.
const UMAMI_WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID as string | undefined;

// Cloudflare Web Analytics, legacy slot, dormant until VITE_CF_BEACON_TOKEN is
// set. Umami was chosen for conversion events, which the beacon cannot send.
const CF_BEACON_TOKEN = import.meta.env.VITE_CF_BEACON_TOKEN as string | undefined;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "ComplianceGuard" },
      { name: "theme-color", content: "#f2efe8" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ComplianceGuard" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "alternate icon", href: "/favicon.ico" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "ComplianceGuard",
          url: SITE_URL,
          logo: `${SITE_URL}/favicon.svg`,
          description:
            "Endpoint-level SOC 2, ISO 27001 and HIPAA compliance evidence on your machine, on your terms.",
        }),
      },
      ...(UMAMI_WEBSITE_ID
        ? [
            {
              src: "https://cloud.umami.is/script.js",
              defer: true,
              "data-website-id": UMAMI_WEBSITE_ID,
            },
          ]
        : []),
      ...(CF_BEACON_TOKEN
        ? [
            {
              src: "https://static.cloudflareinsights.com/beacon.min.js",
              defer: true,
              "data-cf-beacon": JSON.stringify({ token: CF_BEACON_TOKEN }),
            },
          ]
        : []),
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[var(--paper)] text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn-primary"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </SmoothScroll>
    </MotionConfig>
  );
}
