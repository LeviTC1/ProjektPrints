import type { ReactNode } from "react";

interface PanelContainerProps {
  as?: "div" | "section" | "article" | "aside";
  className?: string;
  children: ReactNode;
}

export function PanelContainer({ as = "div", className, children }: PanelContainerProps) {
  const Component = as;

  return (
    <Component className={["pp-panel-container", className ?? ""].filter(Boolean).join(" ")}>
      <span className="pp-panel-sheen" aria-hidden="true" />
      {children}
    </Component>
  );
}
