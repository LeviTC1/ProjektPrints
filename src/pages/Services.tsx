import { Link } from "react-router-dom";
import { SectionHeading } from "../components/Common/SectionHeading";
import { Hero } from "../components/Hero/Hero";
import { Reviews } from "../components/Reviews/Reviews";
import { WhyChooseSection } from "../components/Services/WhyChoose";
import { PanelContainer } from "../components/UI/PanelContainer";
import {
  reviewSectionIntro,
  reviews,
  servicesPageCards,
  standardHeroSubtitle,
  whyChooseIntro,
  whyChooseItems,
} from "../data/siteContent";

export function Services() {
  return (
    <div className="pp-services-page-main">
      <Hero
        title={
          <>
            Our <span className="pp-accent">Services</span>
          </>
        }
        subtitle={standardHeroSubtitle}
      />

      <div className="pp-services-page-cinematic">
        <section className="pp-section pp-services-overview pp-services-overview--cinematic">
          <div className="pp-container">
            {servicesPageCards.map((card, index) => (
              <PanelContainer
                as="article"
                key={card.title}
                className={[
                  "pp-service-row",
                  "pp-services-row-panel",
                  index % 2 === 1 ? "is-reversed" : "",
                ].join(" ")}
              >
                <div className="pp-service-row-copy">
                  <h2>{card.title}</h2>
                  {card.description ? <p>{card.description}</p> : null}
                  <ul className="pp-feature-list compact">
                    {card.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  {card.ctaPath && card.ctaLabel ? (
                    <Link className="pp-secondary-button" to={card.ctaPath}>
                      {card.ctaLabel}
                    </Link>
                  ) : null}
                </div>

                <div className="pp-service-row-image-wrap">
                  {card.image ? <img src={card.image} alt={card.title} className="pp-service-row-image" /> : null}
                </div>
              </PanelContainer>
            ))}
          </div>
        </section>

        <WhyChooseSection intro={whyChooseIntro} items={whyChooseItems} dark />

        <section className="pp-section pp-reviews-section pp-services-reviews-section">
          <div className="pp-container">
            <PanelContainer className="pp-services-reviews-panel">
              <SectionHeading title="Our" accent="Google Reviews" center />
              <p className="pp-section-intro narrow">{reviewSectionIntro}</p>
              <Reviews reviews={reviews} variant="cinematic" />
            </PanelContainer>
          </div>
        </section>
      </div>
    </div>
  );
}
