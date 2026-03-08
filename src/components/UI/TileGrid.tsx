import type { ReactNode } from "react";

interface TileGridProps {
  children: ReactNode;
  className?: string;
  columns?: 2 | 3 | 4;
}

export function TileGrid({ children, className, columns = 3 }: TileGridProps) {
  const columnClass = columns === 4 ? "is-four" : columns === 3 ? "is-three" : "is-two";

  return (
    <div className={["pp-tile-grid", columnClass, className ?? ""].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
