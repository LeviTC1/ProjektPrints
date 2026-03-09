import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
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
  const [slideDurationMs, setSlideDurationMs] = useState(560);
  const [slideDirection, setSlideDirection] = useState<"forward" | "backward" | null>(null);
  const activeIndex = reviews.length === 0 ? 0 : wrapIndex(index, reviews.length);
  const pointerIdRef = useRef<number | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const pointerStartAtRef = useRef<number | null>(null);
  const slideResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (slideResetTimerRef.current !== null) {
        window.clearTimeout(slideResetTimerRef.current);
      }
    };
  }, []);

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

  const startSlide = (direction: "forward" | "backward", durationMs = 560) => {
    setSlideDurationMs(durationMs);
    setSlideDirection(direction);

    if (slideResetTimerRef.current !== null) {
      window.clearTimeout(slideResetTimerRef.current);
    }

    slideResetTimerRef.current = window.setTimeout(() => {
      setSlideDirection(null);
    }, durationMs);
  };

  const goPrevious = (durationMs = 560) => {
    if (reviews.length === 0) {
      return;
    }

    startSlide("backward", durationMs);
    setIndex((previous) =>
      wrapIndex(previous - (isCinematic ? 1 : cardsPerView), reviews.length),
    );
  };

  const goNext = (durationMs = 560) => {
    if (reviews.length === 0) {
      return;
    }

    startSlide("forward", durationMs);
    setIndex((previous) =>
      wrapIndex(previous + (isCinematic ? 1 : cardsPerView), reviews.length),
    );
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerIdRef.current = event.pointerId;
    pointerStartXRef.current = event.clientX;
    pointerStartAtRef.current = window.performance.now();
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId || pointerStartXRef.current === null) {
      return;
    }

    const deltaX = event.clientX - pointerStartXRef.current;
    const elapsed = Math.max(16, window.performance.now() - (pointerStartAtRef.current ?? window.performance.now()));
    const velocity = Math.abs(deltaX) / elapsed;
    const threshold = 36;

    if (Math.abs(deltaX) >= threshold) {
      const durationMs = velocity >= 1.7 ? 260 : velocity >= 1.1 ? 320 : velocity >= 0.75 ? 400 : 520;
      if (deltaX > 0) {
        goPrevious(durationMs);
      } else {
        goNext(durationMs);
      }
    }

    pointerIdRef.current = null;
    pointerStartXRef.current = null;
    pointerStartAtRef.current = null;
  };

  const onPointerCancel = () => {
    pointerIdRef.current = null;
    pointerStartXRef.current = null;
    pointerStartAtRef.current = null;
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
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <div className="pp-reviews-controls">
        <button type="button" onClick={() => goPrevious()} aria-label="Previous reviews">
          Prev
        </button>
        <button type="button" onClick={() => goNext()} aria-label="Next reviews">
          Next
        </button>
      </div>

      <TileGrid
        columns={cardsPerView as 1 | 2 | 3}
        className={[
          "pp-review-grid",
          tileMode ? "is-tile-mode" : "",
          isCinematic ? "is-cinematic" : "",
          cardsPerView === 1 && slideDirection === "forward" ? "is-sliding-forward" : "",
          cardsPerView === 1 && slideDirection === "backward" ? "is-sliding-backward" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ ["--pp-review-slide-ms" as string]: `${slideDurationMs}ms` }}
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
              onClick={() => {
                if (cardsPerView === 1) {
                  startSlide(reviewIndex > activeIndex ? "forward" : "backward");
                }
                setIndex(reviewIndex);
              }}
            />
          ))}
        </div>
      ) : null}

      <p className="pp-reviews-verified">Verified by Trustindex</p>
    </div>
  );
}
