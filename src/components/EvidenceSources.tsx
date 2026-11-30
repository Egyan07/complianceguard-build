/**
 * Collection manifest. Eight sources, read straight from the OS, set as a
 * quiet list with the hash line underneath: the data is the claim.
 */

const SOURCES: [string, string][] = [
  ["Event logs", "Security, System and Application logs"],
  ["Security settings", "Password and audit policy, registry options"],
  ["Services", "Defender, Windows Update, firewall service state"],
  ["Firewall", "Domain, Private and Public profile configuration"],
  ["User accounts", "Local accounts and administrator membership"],
  ["Network", "Interfaces, open ports, routing tables"],
  ["Software", "Installed program inventory from the registry"],
  ["File permissions", "ACLs on critical system paths"],
];

export function EvidenceSources() {
  return (
    <section className="bg-[var(--fog)]">
      <div className="container-cg py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="display-2 max-w-[14ch]">Eight sources. One pass.</h2>
            <p className="body-lg mt-6 max-w-[38ch] text-ink-2">
              Each source is read directly from the operating system. Nothing is inferred from an
              integration, and nothing is uploaded to reach a score.
            </p>
            <p className="mt-4 max-w-[38ch] text-[14.5px] leading-[1.65] text-ink-2">
              The same pass covers the macOS equivalents. Connect an AWS account once and IAM, S3
              bucket policies and security groups join the same pack.
            </p>
          </div>

          <div>
            <ul className="border-t border-hairline">
              {SOURCES.map(([name, detail], i) => (
                <li
                  key={name}
                  className="grid grid-cols-[2rem_1fr] gap-x-4 border-b border-hairline py-4 sm:grid-cols-[2.5rem_11rem_1fr] sm:items-baseline"
                >
                  <span className="font-mono text-[11px] text-ink-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] font-medium text-ink">{name}</span>
                  <span className="col-start-2 mt-1 text-[13.5px] text-ink-2 sm:col-span-1 sm:col-start-3 sm:mt-0">
                    {detail}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[11.5px] text-ink-3">
              sha256 9f3a1c…c21d &middot; every item hashed into the local audit log
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
