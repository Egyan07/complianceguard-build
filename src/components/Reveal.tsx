/**
 * Layout wrappers kept for call-site compatibility.
 *
 * The page's one entrance is the hero stamp. Content below the fold is
 * visible in the server HTML and stays visible: no scroll-triggered opacity,
 * no identical entrance repeated per section, nothing that can be captured
 * or printed while invisible.
 */
export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function RevealGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function RevealItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
