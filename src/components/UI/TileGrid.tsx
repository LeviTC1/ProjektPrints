import type { CSSProperties, ReactNode } from "react";

interface TileGridProps {
  children: ReactNode;
  className?: string;
  columns?: 1 | 2 | 3 | 4;
  style?: CSSProperties;
}

export function TileGrid({ children, className, columns = 3, style }: TileGridProps) {
  const columnClass =
    columns === 4 ? "is-four" : columns === 3 ? "is-three" : columns === 2 ? "is-two" : "is-one";

  return (
    <div className={["pp-tile-grid", columnClass, className ?? ""].filter(Boolean).join(" ")} style={style}>
      {children}
    </div>
  );
}
