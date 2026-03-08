import { Link } from "react-router-dom";
import type { FeatureListCard } from "../../types/content";
import { InteractiveTile } from "../UI/InteractiveTile";

interface ServiceCardProps {
  card: FeatureListCard;
}

export function ServiceCard({ card }: ServiceCardProps) {
  const placeholderCopy = "Creative Print Solutions";

  return (
    <InteractiveTile className="pp-service-card service-card reveal">
      {card.image ? <img src={card.image} alt={card.title} className="pp-service-image" /> : null}

      <div className="pp-service-card-body">
        <h3 className="pp-service-title">{card.title}</h3>

        <p className="pp-service-description">{card.description ?? placeholderCopy}</p>

        <ul className="pp-feature-list">
          {card.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        {card.ctaPath && card.ctaLabel ? (
          <Link className="pp-primary-button pp-primary-button--tile" to={card.ctaPath}>
            {card.ctaLabel}
          </Link>
        ) : null}
      </div>
    </InteractiveTile>
  );
}
