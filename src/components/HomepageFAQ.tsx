import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/faq";

/**
 * FAQ: one question per rule, one control that turns. Answers sit in the
 * same column as the question, so the reading line never moves.
 */

export function HomepageFAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-t border-[var(--hairline)] bg-[var(--fog)]">
      <div className="container-cg py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-20">
          <div>
            <h2 className="display-2">Questions.</h2>
            <p className="mt-4 max-w-[26ch] text-[14px] leading-[1.6] text-ink-2">
              What buyers ask before they install anything.
            </p>
          </div>

          <div className="border-t border-ink">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="border-b border-hairline">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 py-5 text-left"
                    >
                      <span className="max-w-[52ch] text-[16.5px] font-medium leading-snug tracking-[-0.015em] text-ink">
                        {f.q}
                      </span>
                      <Plus
                        size={16}
                        aria-hidden
                        className="mt-1 shrink-0 text-ink-3 transition-transform duration-200"
                        style={{ transform: isOpen ? "rotate(45deg)" : undefined }}
                      />
                    </button>
                  </h3>
                  <div
                    className="grid transition-[grid-template-rows] duration-300"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      transitionTimingFunction: "var(--ease-out)",
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[62ch] pb-6 pr-8 text-[14.5px] leading-[1.7] text-ink-2">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
