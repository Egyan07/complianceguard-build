import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { LogoMark } from "./Logo";
import { DOWNLOAD_URL, GITHUB_URL } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

const links = [
  { to: "/pricing", label: "Pricing" },
  { to: "/security", label: "Security" },
  { to: "/trust", label: "Trust" },
  { to: "/about", label: "About" },
  { to: "/changelog", label: "Changelog" },
] as const;

const resourceLinks = [
  { to: "/resources/what-is-soc2", label: "What is SOC 2?" },
  { to: "/resources/soc2-checklist", label: "SOC 2 checklist" },
  { to: "/resources/vanta-alternative", label: "Vanta alternative" },
] as const;

const navItem =
  "px-1 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:text-ink";

function NavLink({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className={navItem}
      activeProps={{ className: "px-1 py-2 text-[14px] font-medium text-ink", "aria-current": "page" }}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const resourcesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!resourcesOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (resourcesRef.current && !resourcesRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResourcesOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [resourcesOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-[var(--paper)]"
      style={{
        borderBottom: `1px solid ${scrolled ? "var(--hairline)" : "transparent"}`,
        transition: "border-color 200ms ease",
      }}
    >
      <div className="container-cg flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="ComplianceGuard home">
          <LogoMark size={26} />
          <span
            className="text-[15px] font-semibold text-ink"
            style={{ letterSpacing: "-0.02em" }}
          >
            ComplianceGuard
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} label={l.label} />
          ))}
          <div
            ref={resourcesRef}
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={resourcesOpen}
              aria-haspopup="menu"
              onClick={() => setResourcesOpen((v) => !v)}
              className={`${navItem} inline-flex items-center gap-1`}
            >
              Resources
              <ChevronDown
                size={13}
                className="transition-transform duration-200"
                style={{ transform: resourcesOpen ? "rotate(180deg)" : undefined }}
              />
            </button>
            {resourcesOpen && (
              <div className="absolute right-0 top-full pt-3 min-w-[228px]">
                <div
                  className="bg-[var(--paper)] p-1.5"
                  style={{
                    border: "1px solid var(--hairline)",
                    borderRadius: 12,
                    boxShadow: "0 12px 32px rgba(10,10,11,0.10)",
                  }}
                >
                  {resourceLinks.map((r) => (
                    <Link
                      key={r.to}
                      to={r.to}
                      onClick={() => setResourcesOpen(false)}
                      className="block px-3 py-2 text-[14px] text-ink-2 rounded-lg transition-colors hover:bg-[var(--fog)] hover:text-ink"
                    >
                      {r.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={navItem}
          >
            GitHub
          </a>
          <a
            href={DOWNLOAD_URL}
            onClick={() => trackConversion("download_click", "navbar")}
            className="btn-primary"
            style={{ padding: "10px 18px", fontSize: 14 }}
          >
            Download
          </a>
        </div>

        <button
          className="lg:hidden -mr-2 p-2 text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden h-[calc(100dvh-64px)] overflow-y-auto bg-[var(--paper)] border-t border-hairline">
          <nav className="container-cg py-6 flex flex-col" aria-label="Mobile">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-hairline py-4 text-[26px] font-semibold text-ink"
                style={{ letterSpacing: "-0.03em" }}
                activeProps={{
                  className: "border-b border-hairline py-4 text-[26px] font-semibold text-azure",
                  "aria-current": "page",
                }}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-6 pb-2">
              <p className="mono-tag mb-3">Resources</p>
              {resourceLinks.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 text-[16px] text-ink-2"
                >
                  {r.label}
                </Link>
              ))}
            </div>
            <a
              href={DOWNLOAD_URL}
              className="btn-primary mt-6 w-full"
              onClick={() => trackConversion("download_click", "navbar-mobile")}
            >
              Download for free
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
