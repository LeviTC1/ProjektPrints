import { useEffect, useMemo, useState } from "react";
import { getProjectCaseStudy } from "../../data/projekts";
import type { GalleryItem } from "../../types/content";
import { ProjectViewer } from "../ProjectViewer/ProjectViewer";
import type { ProjectViewerOrigin } from "../ProjectViewer/ProjectViewer";
import { InteractiveTile } from "../UI/InteractiveTile";
import { TileGrid } from "../UI/TileGrid";

interface PortfolioGridProps {
  items: GalleryItem[];
  columns?: 3 | 4;
  tileMode?: boolean;
  captions?: string[];
}

export function PortfolioGrid({ items, columns = 4, tileMode = false, captions }: PortfolioGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [viewerState, setViewerState] = useState<{ index: number; origin: ProjectViewerOrigin | null } | null>(null);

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

  const activeItem = useMemo(() => {
    if (activeIndex === null) {
      return null;
    }

    return items[activeIndex] ?? null;
  }, [activeIndex, items]);

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((previous) => {
          if (previous === null) {
            return previous;
          }

          return previous === 0 ? items.length - 1 : previous - 1;
        });
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((previous) => {
          if (previous === null) {
            return previous;
          }

          return previous === items.length - 1 ? 0 : previous + 1;
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, items.length]);

  const closeLightbox = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((previous) => {
      if (previous === null) {
        return previous;
      }

      return previous === 0 ? items.length - 1 : previous - 1;
    });
  };

  const showNext = () => {
    setActiveIndex((previous) => {
      if (previous === null) {
        return previous;
      }

      return previous === items.length - 1 ? 0 : previous + 1;
    });
  };

  const openTileViewer = (index: number, tileElement: HTMLElement) => {
    const rect = tileElement.getBoundingClientRect();
    const style = window.getComputedStyle(tileElement);
    const radius = Number.parseFloat(style.borderTopLeftRadius) || 18;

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

  const closeTileViewer = () => {
    setViewerState(null);
  };

  const showNextViewerProject = () => {
    setViewerState((previous) => {
      if (!previous) {
        return previous;
      }

      return {
        ...previous,
        index: previous.index === items.length - 1 ? 0 : previous.index + 1,
      };
    });
  };

  const activeViewerProject = viewerState ? projectEntries[viewerState.index] : null;

  return (
    <>
      <TileGrid columns={columns} className={["pp-gallery-grid", tileMode ? "is-tile-mode" : ""].join(" ")}>
        {items.map((item, index) => (
          tileMode ? (
            <InteractiveTile
              key={`${item.src}-${index}`}
              as="button"
              type="button"
              className="pp-gallery-item pp-gallery-item--tile projekt-tile reveal"
              data-project-id={projectEntries[index].id}
              onClick={(event) => openTileViewer(index, event.currentTarget)}
              aria-label={`Open ${item.alt}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <span className="pp-gallery-caption">
                {captions && captions.length > 0 ? captions[index % captions.length] : item.alt}
              </span>
            </InteractiveTile>
          ) : (
            <button
              key={`${item.src}-${index}`}
              type="button"
              className="pp-gallery-item"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open ${item.alt}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </button>
          )
        ))}
      </TileGrid>

      {activeViewerProject ? (
        <ProjectViewer
          project={activeViewerProject}
          origin={viewerState?.origin ?? null}
          hasNextProject={projectEntries.length > 1}
          onNextProject={showNextViewerProject}
          onClose={closeTileViewer}
        />
      ) : null}

      {!tileMode && activeItem ? (
        <div className="pp-lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
          <button type="button" className="pp-lightbox-backdrop" onClick={closeLightbox} aria-label="Close" />
          <div className="pp-lightbox-content">
            <button type="button" className="pp-lightbox-close" onClick={closeLightbox} aria-label="Close preview">
              Close
            </button>
            <button type="button" className="pp-lightbox-arrow left" onClick={showPrevious} aria-label="Previous image">
              Prev
            </button>
            <img src={activeItem.src} alt={activeItem.alt} />
            <button type="button" className="pp-lightbox-arrow right" onClick={showNext} aria-label="Next image">
              Next
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
