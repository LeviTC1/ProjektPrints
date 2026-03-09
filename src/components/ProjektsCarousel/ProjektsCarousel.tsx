import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  CSSProperties,
  FocusEvent as ReactFocusEvent,
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
  TouchEvent as ReactTouchEvent,
  WheelEvent as ReactWheelEvent,
} from "react";
import { getProjectCaseStudy } from "../../data/projekts";
import { CarouselTile } from "../CarouselTile/CarouselTile";
import { ProjectViewer } from "../ProjectViewer/ProjectViewer";
import type { ProjectViewerOrigin } from "../ProjectViewer/ProjectViewer";
import type { GalleryItem } from "../../types/content";

type ViewportMode = "desktop" | "tablet" | "mobile";

interface ProjektsCarouselProps {
  items: GalleryItem[];
}

const tileCaptions = [
  "Project Showcase",
  "Creative Print Solutions",
  "Innovative Branding Work",
  "High Quality Embroidery",
  "Professional Design Systems",
];

function wrapIndex(index: number, length: number) {
  return (index + length) % length;
}

function getViewportMode() {
  if (window.innerWidth < 768) {
    return "mobile";
  }

  if (window.innerWidth < 1025) {
    return "tablet";
  }

  return "desktop";
}

function offsetsForMode(mode: ViewportMode): Array<-2 | -1 | 0 | 1 | 2> {
  if (mode === "mobile") {
    return [-1, 0, 1];
  }

  if (mode === "tablet") {
    return [-1, 0, 1];
  }

  return [-2, -1, 0, 1, 2];
}

export function ProjektsCarousel({ items }: ProjektsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportMode, setViewportMode] = useState<ViewportMode>(() =>
    typeof window === "undefined" ? "desktop" : getViewportMode(),
  );
  const [pointerStartX, setPointerStartX] = useState<number | null>(null);
  const [pointerStartAt, setPointerStartAt] = useState<number | null>(null);
  const [pointerId, setPointerId] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartAtRef = useRef<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const [slideDurationMs, setSlideDurationMs] = useState(600);
  const [viewerState, setViewerState] = useState<{ index: number; origin: ProjectViewerOrigin | null } | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const wheelCarryRef = useRef(0);
  const wheelLockUntilRef = useRef(0);
  const lastWheelEventAtRef = useRef<number | null>(null);
  const wheelResetTimerRef = useRef<number | null>(null);
  const scheduledWheelStepsRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      scheduledWheelStepsRef.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      setViewportMode(getViewportMode());
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const goPrevious = useCallback(() => {
    setActiveIndex((previous) => wrapIndex(previous - 1, items.length));
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIndex((previous) => wrapIndex(previous + 1, items.length));
  }, [items.length]);

  useEffect(() => {
    if (items.length <= 1 || isHovered || hasKeyboardFocus || viewerState !== null) {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      goNext();
    }, 5200);

    return () => window.clearInterval(timer);
  }, [goNext, hasKeyboardFocus, isHovered, items.length, viewerState]);

  const projectEntries = useMemo(
    () =>
      items.map((item, index) => {
        const caseStudy = getProjectCaseStudy(item.src, index);
        return {
          ...caseStudy,
          id: `${caseStudy.id}-${index + 1}`,
          image: item.src,
        };
      }),
    [items],
  );

  const visibleOffsets = useMemo(() => offsetsForMode(viewportMode), [viewportMode]);

  const visibleTiles = useMemo(
    () =>
      visibleOffsets.map((offset) => ({
        offset,
        index: wrapIndex(activeIndex + offset, items.length),
      })),
    [activeIndex, items.length, visibleOffsets],
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (viewerState !== null) {
      return;
    }

    setPointerStartX(event.clientX);
    setPointerStartAt(window.performance.now());
    setPointerId(event.pointerId);
  };

  const runSwipe = useCallback(
    (delta: number, elapsed: number) => {
      const speed = Math.abs(delta) / Math.max(16, elapsed);
      const swipeThreshold = viewportMode === "mobile" ? 28 : 45;

      if (Math.abs(delta) < swipeThreshold) {
        return;
      }

      const duration = speed >= 2.2 ? 170 : speed >= 1.5 ? 230 : speed >= 1 ? 320 : 500;
      const steps = speed >= 2.8 && Math.abs(delta) > swipeThreshold * 2.1 ? 2 : 1;
      const stepGap = Math.max(95, Math.round(duration * 0.52));

      setSlideDurationMs(duration);
      scheduledWheelStepsRef.current.forEach((timer) => window.clearTimeout(timer));
      scheduledWheelStepsRef.current = [];

      for (let step = 0; step < steps; step += 1) {
        const timeout = window.setTimeout(() => {
          if (delta >= swipeThreshold) {
            goPrevious();
          } else {
            goNext();
          }
        }, step * stepGap);
        scheduledWheelStepsRef.current.push(timeout);
      }
    },
    [goNext, goPrevious, viewportMode],
  );

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (viewerState !== null) {
      return;
    }

    if (pointerStartX === null || pointerId !== event.pointerId) {
      return;
    }

    const delta = event.clientX - pointerStartX;
    const elapsed = window.performance.now() - (pointerStartAt ?? window.performance.now());
    runSwipe(delta, elapsed);

    setPointerStartX(null);
    setPointerStartAt(null);
    setPointerId(null);
  };

  const onPointerCancel = () => {
    setPointerStartX(null);
    setPointerStartAt(null);
    setPointerId(null);
  };

  const onTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (viewerState !== null) {
      return;
    }

    if (event.touches.length !== 1) {
      return;
    }

    touchStartXRef.current = event.touches[0].clientX;
    touchStartAtRef.current = window.performance.now();
  };

  const onTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (viewerState !== null || touchStartXRef.current === null) {
      return;
    }

    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    const elapsed = window.performance.now() - (touchStartAtRef.current ?? window.performance.now());
    runSwipe(delta, elapsed);

    touchStartXRef.current = null;
    touchStartAtRef.current = null;
  };

  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (viewerState !== null) {
      return;
    }

    const mostlyHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const shiftHorizontalFallback = event.shiftKey && Math.abs(event.deltaY) > 0;

    if (!mostlyHorizontal && !shiftHorizontalFallback) {
      return;
    }

    const now = window.performance.now();
    if (now < wheelLockUntilRef.current) {
      event.preventDefault();
      return;
    }

    const delta = mostlyHorizontal ? event.deltaX : event.deltaY;
    wheelCarryRef.current += delta;
    event.preventDefault();

    if (wheelResetTimerRef.current !== null) {
      window.clearTimeout(wheelResetTimerRef.current);
    }

    wheelResetTimerRef.current = window.setTimeout(() => {
      wheelCarryRef.current = 0;
      lastWheelEventAtRef.current = null;
    }, 150);

    const threshold = 115;
    if (Math.abs(wheelCarryRef.current) < threshold) {
      return;
    }

    const lastEventAt = lastWheelEventAtRef.current ?? now;
    const deltaTime = Math.max(16, now - lastEventAt);
    const speed = Math.abs(delta) / deltaTime;
    lastWheelEventAtRef.current = now;

    const duration =
      speed >= 2 ? 320 : speed >= 1.4 ? 380 : speed >= 0.9 ? 460 : 560;
    setSlideDurationMs(duration);

    const direction = wheelCarryRef.current > 0 ? 1 : -1;
    const intensity = Math.abs(wheelCarryRef.current);
    const steps = intensity >= threshold * 2.4 ? 2 : 1;
    const stepGap = Math.max(120, Math.round(duration * 0.5));

    wheelCarryRef.current = 0;
    scheduledWheelStepsRef.current.forEach((timer) => window.clearTimeout(timer));
    scheduledWheelStepsRef.current = [];

    for (let step = 0; step < steps; step += 1) {
      const timeout = window.setTimeout(() => {
        if (direction > 0) {
          goNext();
        } else {
          goPrevious();
        }
      }, step * stepGap);
      scheduledWheelStepsRef.current.push(timeout);
    }

    wheelLockUntilRef.current = now + duration * (steps === 2 ? 1.35 : 0.88);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (viewerState !== null) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const onFocusCapture = () => {
    setHasKeyboardFocus(true);
  };

  const onBlurCapture = (event: ReactFocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget;

    if (!nextTarget || !rootRef.current?.contains(nextTarget)) {
      setHasKeyboardFocus(false);
    }
  };

  const stageStyle = {
    "--pp-carousel-slide-ms": `${slideDurationMs}ms`,
  } as CSSProperties;

  const openProjectViewer = (index: number, originElement: HTMLElement) => {
    const rect = originElement.getBoundingClientRect();
    const style = window.getComputedStyle(originElement);
    const radius = Number.parseFloat(style.borderTopLeftRadius) || 18;

    setActiveIndex(index);
    setViewerState({
      index,
      origin: {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        radius,
      },
    });
  };

  const closeProjectViewer = () => {
    setViewerState(null);
  };

  const showNextProjectInViewer = () => {
    if (!viewerState) {
      return;
    }

    const nextIndex = wrapIndex(viewerState.index + 1, items.length);
    setViewerState({
      ...viewerState,
      index: nextIndex,
    });
    setActiveIndex(nextIndex);
  };

  const activeViewerProject = viewerState ? projectEntries[viewerState.index] : null;

  return (
    <section
      ref={rootRef}
      className="pp-projekts-carousel"
      aria-label="Projekts carousel"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onFocusCapture={onFocusCapture}
      onBlurCapture={onBlurCapture}
    >
      <div
        className={["pp-carousel-stage", `is-${viewportMode}`].join(" ")}
        style={stageStyle}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onWheel={onWheel}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="pp-carousel-track">
          {visibleTiles.map((tile) => (
            <CarouselTile
              key={items[tile.index].src}
              item={items[tile.index]}
              offset={tile.offset}
              projectId={projectEntries[tile.index].id}
              caption={tileCaptions[tile.index % tileCaptions.length]}
              onSelect={(originElement) => openProjectViewer(tile.index, originElement)}
            />
          ))}
        </div>
      </div>

      <div className="pp-carousel-controls">
        <button
          type="button"
          className="pp-carousel-arrow"
          onClick={goPrevious}
          aria-label="Previous project"
        >
          Prev
        </button>
        <button
          type="button"
          className="pp-carousel-arrow"
          onClick={goNext}
          aria-label="Next project"
        >
          Next
        </button>
      </div>

      <div className="pp-carousel-dots" role="tablist" aria-label="Carousel navigation">
        {items.map((item, index) => (
          <button
            key={`${item.src}-${index}`}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-label={`Go to project ${index + 1}`}
            className={["pp-carousel-dot", activeIndex === index ? "is-active" : ""].join(" ")}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {activeViewerProject ? (
        <ProjectViewer
          project={activeViewerProject}
          origin={viewerState?.origin ?? null}
          hasNextProject={projectEntries.length > 1}
          onNextProject={showNextProjectInViewer}
          onClose={closeProjectViewer}
        />
      ) : null}
    </section>
  );
}
