import { Link } from "react-router-dom";
import { SectionHeading } from "../components/Common/SectionHeading";
import { ContactSection } from "../components/ContactForm/ContactSection";
import { Hero } from "../components/Hero/Hero";
import { PortfolioGrid } from "../components/PortfolioGrid/PortfolioGrid";
import { Reviews } from "../components/Reviews/Reviews";
import { ServiceCard } from "../components/ServiceCard/ServiceCard";
import { WhyChooseSection } from "../components/Services/WhyChoose";
import { PanelContainer } from "../components/UI/PanelContainer";
import { SectionHeader } from "../components/UI/SectionHeader";
import { TileGrid } from "../components/UI/TileGrid";
import {
  homeHero,
  homeProjektGallery,
  homeProjektIntro,
  homeServicesIntro,
  homeServiceCards,
  reviewSectionIntro,
  reviews,
  welcomeSection,
  whyChooseIntro,
  whyChooseItems,
} from "../data/siteContent";

const portfolioTileCopy = [
  "Creative Print Solutions",
  "Innovative Branding Work",
  "High Quality Embroidery",
  "Professional Design Systems",
];

export function Home() {
  return (
    <div className="pp-home-page">
      <Hero
        title={
          <>
            Professional <span className="pp-accent">Print</span> <span className="pp-accent">Embroidery</span> &amp;{" "}
            <span className="pp-accent">Graphics</span>
          </>
        }
        subtitle={homeHero.subtitle}
      />

      <div className="pp-home-cinematic">
        <section className="pp-section pp-welcome">
          <div className="pp-container">
            <PanelContainer className="pp-home-panel pp-home-welcome-panel">
              <div className="pp-welcome-grid">
                <div className="pp-welcome-copy">
                  <SectionHeading title="Welcome to" accent="Projekt Prints" />
                  {welcomeSection.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}

                  <ul className="pp-check-list">
                    {welcomeSection.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>

                <div className="pp-welcome-image-wrap">
                  <img src={welcomeSection.image} alt="Projekt Prints studio" className="pp-welcome-image" />
                </div>
              </div>
            </PanelContainer>
          </div>
        </section>

        <WhyChooseSection intro={whyChooseIntro} items={whyChooseItems} dark />

        <section className="pp-section pp-services-block">
          <div className="pp-container">
            <PanelContainer className="pp-home-panel">
              <SectionHeader title="Our" accent="Services" subtitle={homeServicesIntro} eyebrow="What We Do" center />
              <TileGrid className="pp-services-grid" columns={3}>
                {homeServiceCards.map((card) => (
                  <ServiceCard key={card.title} card={card} />
                ))}
              </TileGrid>
            </PanelContainer>
          </div>
        </section>

        <section className="pp-section pp-projekts-preview">
          <div className="pp-container">
            <PanelContainer className="pp-home-panel">
              <SectionHeader title="Our" accent="PROJEKT" subtitle={homeProjektIntro} eyebrow="Recent Work" center />
              <PortfolioGrid items={homeProjektGallery} columns={3} tileMode captions={portfolioTileCopy} />

              <div className="pp-projekts-action">
                <Link to="/projekts" className="pp-projekts-cta">
                  View All Projekts
                </Link>
              </div>
            </PanelContainer>
          </div>
        </section>

        <section className="pp-section pp-reviews-section">
          <div className="pp-container">
            <PanelContainer className="pp-home-panel">
              <SectionHeader title="Our" accent="Google Reviews" subtitle={reviewSectionIntro} eyebrow="Testimonials" center />
              <Reviews reviews={reviews} variant="cinematic" />
            </PanelContainer>
          </div>
        </section>

        <div className="pp-home-contact-shell pp-contact-cinematic">
          <ContactSection variant="cinematic" />
        </div>
      </div>
    </div>
  );
}
