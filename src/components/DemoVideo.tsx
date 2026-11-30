import { DEMO_VIDEO_URL } from "@/lib/site";

/**
 * The product demo, framed as inspection footage: black header strip with a
 * running-time label, the video itself inside a hard ink rule.
 */
export function DemoVideo() {
  return (
    <section className="border-t border-ink">
      <div className="container-wide py-12 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-b border-hairline pb-4">
          <h2 className="display-2">See it run.</h2>
          <p className="max-w-[42ch] text-[13.5px] leading-[1.6] text-ink-2">
            Sixty seconds. Scheduled collection, live coverage, one PDF mapped control by control.
          </p>
        </div>

        <div className="mt-6" style={{ border: "1px solid var(--ink)" }}>
          <div className="flex items-center justify-between gap-4 bg-ink px-4 py-2">
            <span
              className="font-mono text-[10px] uppercase"
              style={{ letterSpacing: "0.13em", color: "rgba(238,240,239,0.72)" }}
            >
              Inspection footage &middot; 00:60
            </span>
            <span
              className="font-mono text-[10px] uppercase"
              style={{ letterSpacing: "0.13em", color: "rgba(238,240,239,0.72)" }}
            >
              Sound on
            </span>
          </div>
          <div className="relative w-full bg-black" style={{ aspectRatio: "16 / 9" }}>
            <video
              src={DEMO_VIDEO_URL}
              poster="/videos/demo-poster.svg"
              controls
              preload="metadata"
              playsInline
              className="absolute inset-0 h-full w-full"
              title="ComplianceGuard: the 60-second story"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
