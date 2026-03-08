import { contactDetails } from "../../data/siteContent";
import { SectionHeading } from "../Common/SectionHeading";
import { PanelContainer } from "../UI/PanelContainer";
import { ContactForm } from "./ContactForm";
import { ContactDetailsCard } from "./ContactDetails";

interface ContactSectionProps {
  className?: string;
  variant?: "default" | "cinematic";
}

export function ContactSection({ className, variant = "default" }: ContactSectionProps) {
  const isCinematic = variant === "cinematic";

  return (
    <section
      className={[
        "pp-section",
        "pp-contact-section",
        isCinematic ? "pp-contact-section--cinematic" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="pp-container">
        <SectionHeading title="Get in" accent="Touch" center />
        <p className="pp-section-intro narrow">
          Ready to start your next project? Contact us today for a free consultation and quote.
        </p>

        {isCinematic ? (
          <div className="pp-contact-grid is-cinematic">
            <PanelContainer as="article" className="pp-contact-panel contact-panel pp-contact-form-panel reveal">
              <div className="pp-contact-form-wrap">
                <h3>Send us a message</h3>
                <ContactForm />
              </div>
            </PanelContainer>

            <PanelContainer as="aside" className="pp-contact-panel contact-panel pp-contact-info-panel reveal">
              <ContactDetailsCard details={contactDetails} />
            </PanelContainer>
          </div>
        ) : (
          <div className="pp-contact-grid">
            <div className="pp-contact-form-wrap">
              <h3>Send us a message</h3>
              <ContactForm />
            </div>
            <ContactDetailsCard details={contactDetails} />
          </div>
        )}
      </div>
    </section>
  );
}
