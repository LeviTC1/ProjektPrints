import { Hero } from "../components/Hero/Hero";
import { policySections, standardHeroSubtitle } from "../data/siteContent";

export function ShippingReturnsPolicy() {
  return (
    <>
      <Hero title="Shipping &amp; Returns Policy" subtitle={standardHeroSubtitle} />

      <section className="pp-section pp-policy-section">
        <div className="pp-container">
          {policySections.map((section) => (
            <article key={section.title} className="pp-policy-block">
              <h2>{section.title}</h2>
              <ul className="pp-policy-list">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
