import type { ElementType } from "react";

interface SectionHeadingProps {
  title: string;
  accent?: string;
  suffix?: string;
  center?: boolean;
  as?: ElementType;
  className?: string;
}

export function SectionHeading({
  title,
  accent,
  suffix,
  center = false,
  as: HeadingTag = "h2",
  className,
}: SectionHeadingProps) {
  const classes = ["pp-section-title", center ? "is-center" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <HeadingTag className={classes}>
      {title}
      {accent ? <span className="pp-accent"> {accent}</span> : null}
      {suffix ? <>{suffix}</> : null}
    </HeadingTag>
  );
}
