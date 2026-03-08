import type { ContactDetails } from "../../types/content";

interface ContactDetailsCardProps {
  details: ContactDetails;
}

export function ContactDetailsCard({ details }: ContactDetailsCardProps) {
  return (
    <section className="pp-contact-details" aria-label="Contact details">
      <h3>Contact Information</h3>

      <div className="pp-contact-item">
        <span className="pp-contact-icon" aria-hidden="true">
          @
        </span>
        <div>
          <strong>Email</strong>
          <p>{details.email}</p>
        </div>
      </div>

      <div className="pp-contact-item">
        <span className="pp-contact-icon" aria-hidden="true">
          P
        </span>
        <div>
          <strong>Phone</strong>
          <p>{details.phone}</p>
        </div>
      </div>

      <div className="pp-contact-item">
        <span className="pp-contact-icon" aria-hidden="true">
          A
        </span>
        <div>
          <strong>Address</strong>
          <p>{details.address}</p>
        </div>
      </div>
    </section>
  );
}
