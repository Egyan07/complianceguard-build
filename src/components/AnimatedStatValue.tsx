type Props = {
  /** The full display value, e.g. "29", "$10,000+", "< 2min", "100%". */
  value: string;
  className?: string;
  duration?: number;
};

/**
 * A stat is a measurement, so it prints at full value and never counts up
 * from zero: a reader (or a printout) never sees a zero that is not true.
 */
export function AnimatedStat({ value, className }: Props) {
  return (
    <span className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
    </span>
  );
}

export default AnimatedStat;
