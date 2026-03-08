import type { WhyChooseItem } from "../../types/content";
import { SectionHeading } from "../Common/SectionHeading";

interface WhyChooseSectionProps {
  intro: string;
  items: WhyChooseItem[];
  dark?: boolean;
}

export function WhyChooseSection({ intro, items, dark = false }: WhyChooseSectionProps) {
  return (
    <section className={["pp-section", "pp-why-choose", dark ? "is-dark" : ""].filter(Boolean).join(" ")}>
      <div className="pp-container">
        <SectionHeading title="Why Choose" accent="Projekt Prints?" center />
        <p className="pp-section-intro narrow">{intro}</p>

        <div className="pp-why-grid">
          {items.map((item, index) => (
            <article key={item.title} className="pp-why-card why-card reveal">
              <div className="pp-why-icon" aria-hidden="true">
                {index + 1}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
