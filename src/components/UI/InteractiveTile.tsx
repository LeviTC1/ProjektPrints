import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

type InteractiveTileButtonProps = {
  as: "button";
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

type InteractiveTileElementProps = {
  as?: "article" | "div";
  className?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>;

type InteractiveTileProps = InteractiveTileButtonProps | InteractiveTileElementProps;

export function InteractiveTile(props: InteractiveTileProps) {
  const classes = ["pp-interactive-tile", props.className ?? ""].filter(Boolean).join(" ");

  if (props.as === "button") {
    const buttonProps: ButtonHTMLAttributes<HTMLButtonElement> = { ...props };
    delete (buttonProps as { as?: unknown }).as;
    delete (buttonProps as { className?: unknown }).className;
    delete (buttonProps as { children?: unknown }).children;

    return (
      <button className={classes} {...buttonProps}>
        {props.children}
      </button>
    );
  }

  const Component = props.as ?? "article";
  const elementProps: HTMLAttributes<HTMLElement> = { ...props };
  delete (elementProps as { as?: unknown }).as;
  delete (elementProps as { className?: unknown }).className;
  delete (elementProps as { children?: unknown }).children;

  return (
    <Component className={classes} {...elementProps}>
      {props.children}
    </Component>
  );
}
