import { useRef } from "react";
import type { GalleryItem } from "../../types/content";

interface CarouselTileProps {
  item: GalleryItem;
  offset: -2 | -1 | 0 | 1 | 2;
  projectId: string;
  caption?: string;
  onSelect: (originElement: HTMLElement) => void;
}

function offsetClass(offset: -2 | -1 | 0 | 1 | 2) {
  if (offset === 0) {
    return "is-active";
  }

  if (offset === -1) {
    return "is-left-one";
  }

  if (offset === 1) {
    return "is-right-one";
  }

  if (offset === -2) {
    return "is-left-two";
  }

  return "is-right-two";
}

export function CarouselTile({ item, offset, projectId, caption, onSelect }: CarouselTileProps) {
  const tileContentRef = useRef<HTMLSpanElement | null>(null);
  const className = ["pp-carousel-tile", "carousel-tile", offsetClass(offset)].join(" ");

  return (
    <button
      type="button"
      className={className}
      data-project-id={projectId}
      onClick={(event) => {
        onSelect(tileContentRef.current ?? event.currentTarget);
      }}
      aria-label={`Open ${item.alt}`}
    >
      <span ref={tileContentRef} className="pp-carousel-tile-inner projekt-tile reveal" data-project-id={projectId}>
        <img src={item.src} alt={item.alt} loading="lazy" />
        <span className="pp-carousel-tile-overlay" />
        <span className="pp-carousel-tile-caption">{caption ?? "Project Showcase"}</span>
      </span>
    </button>
  );
}
