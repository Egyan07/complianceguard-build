import { useEffect, useState } from "react";
import { DOWNLOAD_URL } from "@/lib/site";
import { trackConversion } from "@/lib/analytics";

export function MobileStickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const obs = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), {
      threshold: 0,
    });
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  if (!show) return null;

  return (
    <a
      href={DOWNLOAD_URL}
      onClick={() => trackConversion("download_click", "mobile-sticky")}
      className="lg:hidden fixed inset-x-0 z-50 flex items-center justify-between gap-3 bg-ink px-5 py-3.5 text-white"
      style={{ bottom: 0, paddingBottom: "calc(14px + env(safe-area-inset-bottom))" }}
    >
      <span className="text-[14px] font-medium">Download for free</span>
      <span className="font-mono text-[11px] text-white/60">No account</span>
    </a>
  );
}
