interface SectionHeaderProps {
  title: string;
  accent?: string;
  subtitle?: string;
  eyebrow?: string;
  center?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  accent,
  subtitle,
  eyebrow,
  center = false,
  className,
}: SectionHeaderProps) {
  const wrapperClass = ["pp-section-header", center ? "is-center" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={wrapperClass}>
      {eyebrow ? <p className="pp-section-eyebrow">{eyebrow}</p> : null}
      <h2 className="pp-section-title">
        {title}
        {accent ? <span className="pp-accent"> {accent}</span> : null}
      </h2>
      {subtitle ? <p className="pp-section-intro">{subtitle}</p> : null}
    </header>
  );
}
