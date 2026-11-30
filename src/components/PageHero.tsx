import { ReactNode } from "react";

type Props = {
  /** Short mono label above the title, naming the section. */
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Kept for call-site compatibility; every page header is the same now. */
  ornament?: "grid" | "glow" | "none";
  align?: "left" | "center";
  children?: ReactNode;
};

/**
 * Shared header for secondary pages: quiet label, one large statement, one
 * standfirst, generous air. No backdrop, no animation, no colour.
 */
export function PageHero({ eyebrow, title, subtitle, align = "left", children }: Props) {
  const centred = align === "center";
  return (
    <section className="pt-16">
      <div className="container-cg pt-16 pb-12 md:pt-24 md:pb-16">
        {eyebrow && <p className="mono-tag">{eyebrow}</p>}
        <h1 className={`page-title mt-6 max-w-[18ch] ${centred ? "mx-auto text-center" : ""}`}>
          {title}
        </h1>
        {subtitle && (
          <p
            className={`measure mt-6 text-[16.5px] leading-[1.62] text-ink-2 ${centred ? "mx-auto text-center" : ""}`}
          >
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
