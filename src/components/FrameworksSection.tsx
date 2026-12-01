/**
 * Framework coverage as an index: one row each, the count set large and
 * tabular so the columns line up and can be compared by eye. The optional gap
 * field stays for a framework that is only partly mapped. NIST is complete
 * now, so no row sets it.
 */

const FRAMEWORKS: {
  code: string;
  title: string;
  body: string;
  count: string;
  unit: string;
  gap?: string;
}[] = [
  {
    code: "SOC 2",
    title: "2017 Trust Services Criteria",
    body: "The 33 Common Criteria plus Availability, Confidentiality and Processing Integrity.",
    count: "43",
    unit: "criteria",
  },
  {
    code: "ISO 27001",
    title: "Annex A, 2022",
    body: "Organizational, People, Physical and Technological controls, complete.",
    count: "93",
    unit: "controls",
  },
  {
    code: "HIPAA",
    title: "Security Rule, 45 CFR Part 164",
    body: "Required and addressable safeguards across all five sections.",
    count: "47",
    unit: "safeguards",
  },
  {
    code: "GDPR",
    title: "EU 2016/679",
    body: "Obligations classified by what endpoint evidence can establish, never by assumption.",
    count: "38",
    unit: "obligations",
  },
  {
    code: "NIST CSF 2.0",
    title: "Govern through Recover",
    body: "All six functions, complete. Recovery is evidence you upload, because no scan can verify that a restore worked.",
    count: "106",
    unit: "subcategories",
  },
];

export function FrameworksSection() {
  return (
    <section className="border-t border-hairline">
      <div className="container-cg pb-24 pt-20 md:pb-32 md:pt-24">
        <div className="max-w-[46ch]">
          <h2 className="display-2 max-w-[16ch]">Five frameworks. One engine.</h2>
          <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.6] text-ink-2">
            The same collection covers every register here, mapped to the controls an auditor opens.
          </p>
        </div>

        <div className="mt-12 border-t border-ink">
          {FRAMEWORKS.map((f) => (
            <div
              key={f.code}
              className="grid items-baseline gap-x-8 gap-y-2 border-b border-hairline py-7 md:grid-cols-[13rem_1fr_11rem]"
            >
              <div>
                <p className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{f.code}</p>
                <p className="mt-1 text-[12.5px] text-ink-3">{f.title}</p>
              </div>

              <p className="max-w-[52ch] text-[14.5px] leading-[1.6] text-ink-2">{f.body}</p>

              <div className="md:text-right">
                <p className="tnum text-[44px] font-semibold leading-none tracking-[-0.04em] text-ink">
                  {f.count}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-ink-3">{f.unit}</p>
                {f.gap && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] text-ink-2">
                    <span className="h-1 w-1 rounded-full bg-azure" aria-hidden />
                    {f.gap}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
