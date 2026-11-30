/**
 * The evidence tape.
 *
 * A continuous strip of what a collection actually produces: control IDs,
 * host names and the first bytes of each hash. It drifts slowly, one loop,
 * and pauses on hover or when the reader prefers reduced motion.
 */

const CELLS: [string, string][] = [
  ["CC6.1", "pw-policy · 4f9c72"],
  ["A.8.9", "session-lock · 1b8ae0"],
  ["164.312(a)(1)", "access-ctl · 9d02c4"],
  ["Art. 32", "encryption · 7c31fa"],
  ["RC.RP-01", "recovery · manual"],
  ["CC7.2", "event-log · a81e35"],
  ["A.8.16", "monitoring · 5be907"],
  ["CC6.7", "transit · c40f2d"],
  ["GV.OC-01", "context · 2f7d61"],
  ["A.5.15", "access-mgmt · e13b88"],
  ["CC7.3", "evaluation · 6a0c92"],
  ["PR.DS-01", "at-rest · b73e41"],
];

function Run() {
  return (
    <>
      {CELLS.map(([id, detail]) => (
        <span className="tape-cell" key={`${id}-${detail}`}>
          <b>{id}</b>
          {detail}
        </span>
      ))}
    </>
  );
}

export function EvidenceTape({ flush = false }: { flush?: boolean }) {
  return (
    <div className={`tape ${flush ? "" : "mt-14 md:mt-20"}`} aria-hidden="true">
      <div className="tape-track">
        <Run />
        <Run />
      </div>
    </div>
  );
}
