import { SectionHeading } from "../components/Common/SectionHeading";
import { ContactSection } from "../components/ContactForm/ContactSection";
import { Hero } from "../components/Hero/Hero";
import { Reviews } from "../components/Reviews/Reviews";
import { PanelContainer } from "../components/UI/PanelContainer";
import { mapEmbedUrl, reviewSectionIntro, reviews } from "../data/siteContent";

export function Contact() {
  return (
    <>
      <Hero title="Contact Us" subtitle="Bringing your ideas to life with precision, creativity, and professional quality" />

      <div className="pp-contact-cinematic">
        <ContactSection variant="cinematic" />

        <section className="pp-section pp-reviews-section pp-contact-reviews-section">
          <div className="pp-container">
            <SectionHeading title="Our" accent="Google Reviews" center />
            <p className="pp-section-intro narrow">{reviewSectionIntro}</p>
            <Reviews reviews={reviews} variant="cinematic" />
          </div>
        </section>

        <section className="pp-section pp-map-section pp-contact-map-section">
          <div className="pp-container">
            <PanelContainer className="pp-contact-panel contact-panel pp-contact-map-panel reveal">
              <iframe
                loading="lazy"
                src={mapEmbedUrl}
                title="Projekt Prints, Unit 6A Sunday School Ln, Chapel-en-le-Frith, High Peak SK23 0DZ, United Kingdom"
                aria-label="Projekt Prints, Unit 6A Sunday School Ln, Chapel-en-le-Frith, High Peak SK23 0DZ, United Kingdom"
              />
            </PanelContainer>
          </div>
        </section>
      </div>
    </>
  );
}
