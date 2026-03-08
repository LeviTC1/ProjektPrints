import type { ReactNode } from "react";

interface HeroProps {
  title: ReactNode;
  subtitle: string;
}

export function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="pp-hero hero-bg" aria-label="Page hero">
      <div className="pp-container pp-hero-inner hero-content">
        <h1 className="pp-hero-title hero-title">{title}</h1>
        <p className="pp-hero-subtitle hero-text">{subtitle}</p>
      </div>
    </section>
  );
}
