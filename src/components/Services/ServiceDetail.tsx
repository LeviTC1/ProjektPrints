import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ServiceDetailContent } from "../../types/content";
import { SectionHeading } from "../Common/SectionHeading";
import { Hero } from "../Hero/Hero";
import { ProjektsCarousel } from "../ProjektsCarousel/ProjektsCarousel";
import { PanelContainer } from "../UI/PanelContainer";

interface ServiceDetailProps {
  heroTitle: ReactNode;
  detail: ServiceDetailContent;
}

export function ServiceDetail({ heroTitle, detail }: ServiceDetailProps) {
  const recentWorkItems = detail.recentGallery.map((src, index) => ({
    src,
    alt: `${detail.title} recent work ${index + 1}`,
  }));

  return (
    <div className="pp-service-detail-page">
      <Hero
        title={heroTitle}
        subtitle="Bringing your ideas to life with precision, creativity, and professional quality"
      />

      <div className="pp-service-showcase">
        <section className="pp-section pp-service-detail">
          <div className="pp-container">
            <PanelContainer className="pp-service-description-panel">
              <div className="pp-detail-grid">
                <div className="pp-detail-copy">
                  <SectionHeading title={detail.title} />
                  <p>{detail.description}</p>

                  <ul className="pp-feature-list">
                    {detail.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="pp-detail-image-wrap">
                  <img src={detail.image} alt={detail.title} className="pp-detail-image" />
                </div>
              </div>
            </PanelContainer>
          </div>
        </section>

        <section className="pp-section pp-recent-work pp-service-recent-work">
          <div className="pp-container">
            <SectionHeading title={detail.title} accent="Recent Work" center />
            <p className="pp-section-intro narrow">{detail.recentDescription}</p>
            <PanelContainer className="pp-projekts-carousel-panel pp-service-carousel-panel">
              <ProjektsCarousel items={recentWorkItems} />
            </PanelContainer>

            <div className="pp-service-cta-wrap">
              <Link to="/contact-us" className="pp-service-cta">
                Start Your Project
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
