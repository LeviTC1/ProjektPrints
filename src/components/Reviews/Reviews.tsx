import { useEffect, useMemo, useState } from "react";
import type { ReviewItem } from "../../types/content";
import { InteractiveTile } from "../UI/InteractiveTile";
import { TileGrid } from "../UI/TileGrid";

interface ReviewsProps {
  reviews: ReviewItem[];
  tileMode?: boolean;
  variant?: "default" | "cinematic";
}

function getCardsPerView() {
  if (window.innerWidth < 768) {
    return 1;
  }

  if (window.innerWidth < 1100) {
    return 2;
  }

  return 3;
}

function wrapIndex(index: number, length: number) {
  return (index + length) % length;
}

export function Reviews({ reviews, tileMode = false, variant = "default" }: ReviewsProps) {
  const isCinematic = variant === "cinematic";
  const [index, setIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(() => getCardsPerView());
  const activeIndex = reviews.length === 0 ? 0 : wrapIndex(index, reviews.length);

  useEffect(() => {
    const handleResize = () => setCardsPerView(getCardsPerView());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (reviews.length === 0) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setIndex((previous) =>
        wrapIndex(previous + (isCinematic ? 1 : cardsPerView), reviews.length),
      );
    }, 6000);

    return () => window.clearInterval(timer);
  }, [cardsPerView, isCinematic, reviews.length]);

  const visibleReviews = useMemo(() => {
    if (reviews.length === 0) {
      return [];
    }

    if (isCinematic) {
      if (cardsPerView === 1) {
        return [reviews[activeIndex]];
      }

      if (cardsPerView === 2) {
        return [reviews[activeIndex], reviews[wrapIndex(activeIndex + 1, reviews.length)]];
      }

      return [
        reviews[wrapIndex(activeIndex - 1, reviews.length)],
        reviews[activeIndex],
        reviews[wrapIndex(activeIndex + 1, reviews.length)],
      ];
    }

    return Array.from({ length: cardsPerView }, (_, offset) => {
      const itemIndex = (activeIndex + offset) % reviews.length;
      return reviews[itemIndex];
    });
  }, [activeIndex, cardsPerView, isCinematic, reviews]);

  const goPrevious = () => {
    if (reviews.length === 0) {
      return;
    }

    setIndex((previous) =>
      wrapIndex(previous - (isCinematic ? 1 : cardsPerView), reviews.length),
    );
  };

  const goNext = () => {
    if (reviews.length === 0) {
      return;
    }

    setIndex((previous) =>
      wrapIndex(previous + (isCinematic ? 1 : cardsPerView), reviews.length),
    );
  };

  if (reviews.length === 0) {
    return null;
  }

  return (
    <div
      className={[
        "pp-reviews-carousel",
        tileMode ? "is-tile-mode" : "",
        isCinematic ? "is-cinematic" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-live="polite"
    >
      <div className="pp-reviews-controls">
        <button type="button" onClick={goPrevious} aria-label="Previous reviews">
          Prev
        </button>
        <button type="button" onClick={goNext} aria-label="Next reviews">
          Next
        </button>
      </div>

      <TileGrid
        columns={3}
        className={["pp-review-grid", tileMode ? "is-tile-mode" : "", isCinematic ? "is-cinematic" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {visibleReviews.map((review, visibleIndex) => (
          <InteractiveTile
            key={`${review.name}-${review.date}-${visibleIndex}`}
            className={[
              "pp-review-card",
              "review-card",
              "reveal",
              tileMode ? "pp-review-card--tile" : "",
              isCinematic ? "pp-review-card--cinematic" : "",
              isCinematic && (cardsPerView === 1 || (cardsPerView === 3 && visibleIndex === 1))
                ? "is-center"
                : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="pp-review-head">
              <strong>{review.name}</strong>
              <span>{review.date}</span>
            </div>

            <p>{review.text}</p>
            <div className="pp-review-stars" aria-label="5 star review">
              *****
            </div>
          </InteractiveTile>
        ))}
      </TileGrid>

      {isCinematic ? (
        <div className="pp-review-dots" role="tablist" aria-label="Review navigation">
          {reviews.map((review, reviewIndex) => (
            <button
              key={`${review.name}-${review.date}-${reviewIndex}`}
              type="button"
              role="tab"
              aria-selected={activeIndex === reviewIndex}
              aria-label={`Go to review ${reviewIndex + 1}`}
              className={["pp-review-dot", activeIndex === reviewIndex ? "is-active" : ""].join(" ")}
              onClick={() => setIndex(reviewIndex)}
            />
          ))}
        </div>
      ) : null}

      <p className="pp-reviews-verified">Verified by Trustindex</p>
    </div>
  );
}
