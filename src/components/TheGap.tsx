import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

/**
 * The scope argument.
 *
 * A cloud platform sees the account. The controls auditors actually open live
 * on the machine, so the section is one statement and three measured facts.
 * The table that used to sit here now lives in the comparison further down,
 * which keeps the page from reading as a run of registers.
 */

const FACTS: [string, string][] = [
  ["327", "controls, obligations and subcategories from one pass"],
  ["0 bytes", "of evidence uploaded to us. It stays on the host"],
  ["5", "frameworks reading from the same collection engine"],
];

export function TheGap() {
  return (
    <section className="bg-[var(--fog)]">
      <div className="container-cg py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <h2 className="display-2 max-w-[18ch]">
            Your cloud is covered. Your machines are not.
          </h2>

          <div>
            <p className="body-lg text-ink-2">
              Cloud compliance tools see your AWS account. They cannot see the password policy,
              firewall rules, disk encryption or event logs on the laptops your team actually uses.
              Auditors ask for those first.
            </p>
            <Link to="/security" className="ref-link mt-5 text-[15px]">
              How collection works
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>

        <dl className="mt-16 grid gap-8 border-t border-hairline pt-8 sm:grid-cols-3 md:mt-24">
          {FACTS.map(([value, label]) => (
            <div key={label}>
              <dt className="tnum text-[44px] font-semibold leading-none tracking-[-0.04em] text-ink md:text-[56px]">
                {value}
              </dt>
              <dd className="mt-3 max-w-[24ch] text-[14px] leading-[1.5] text-ink-2">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
