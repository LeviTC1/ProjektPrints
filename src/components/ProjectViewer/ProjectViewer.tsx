import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { ProjectCaseStudy } from "../../data/projekts";

const VIEWER_TRANSITION_MS = 350;

export interface ProjectViewerOrigin {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
}

interface ProjectViewerProps {
  project: ProjectCaseStudy;
  origin: ProjectViewerOrigin | null;
  hasNextProject: boolean;
  onNextProject: () => void;
  onClose: () => void;
}

interface DesktopViewerLayout {
  width: number;
  height: number;
  startX: number;
  startY: number;
  startScaleX: number;
  startScaleY: number;
  startRadius: number;
}

function getDesktopViewerLayout(
  origin: ProjectViewerOrigin | null,
  viewportWidth: number,
  viewportHeight: number,
): DesktopViewerLayout {
  const width = Math.min(1080, Math.max(360, viewportWidth - 64));
  const height = Math.min(760, Math.max(380, viewportHeight * 0.84));
  const left = (viewportWidth - width) / 2;
  const top = (viewportHeight - height) / 2;

  if (!origin) {
    return {
      width,
      height,
      startX: 0,
      startY: 0,
      startScaleX: 1,
      startScaleY: 1,
      startRadius: 18,
    };
  }

  return {
    width,
    height,
    startX: origin.left - left,
    startY: origin.top - top,
    startScaleX: Math.max(0.08, origin.width / width),
    startScaleY: Math.max(0.08, origin.height / height),
    startRadius: origin.radius,
  };
}

export function ProjectViewer({
  project,
  origin,
  hasNextProject,
  onNextProject,
  onClose,
}: ProjectViewerProps) {
  const [phase, setPhase] = useState<"entering" | "open" | "closing">("entering");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === "undefined" ? false : window.innerWidth < 768,
  );
  const [viewportSize, setViewportSize] = useState(() => ({
    width: typeof window === "undefined" ? 1440 : window.innerWidth,
    height: typeof window === "undefined" ? 900 : window.innerHeight,
  }));
  const closeTimerRef = useRef<number | null>(null);

  const closeViewer = useCallback(() => {
    if (phase === "closing") {
      return;
    }

    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }

    setPhase("closing");
    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, VIEWER_TRANSITION_MS);
  }, [onClose, phase]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setPhase("open");
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      setViewportSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeViewer();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeViewer]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const panelStyle = useMemo<CSSProperties | undefined>(() => {
    if (isMobile) {
      return undefined;
    }

    const layout = getDesktopViewerLayout(origin, viewportSize.width, viewportSize.height);

    return {
      "--pp-viewer-width": `${layout.width}px`,
      "--pp-viewer-height": `${layout.height}px`,
      "--pp-viewer-start-x": `${layout.startX}px`,
      "--pp-viewer-start-y": `${layout.startY}px`,
      "--pp-viewer-start-scale-x": `${layout.startScaleX}`,
      "--pp-viewer-start-scale-y": `${layout.startScaleY}`,
      "--pp-viewer-start-radius": `${layout.startRadius}px`,
    } as CSSProperties;
  }, [isMobile, origin, viewportSize.height, viewportSize.width]);

  const className = [
    "pp-project-viewer",
    phase === "open" ? "is-open" : "",
    phase === "closing" ? "is-closing" : "",
    isMobile ? "is-mobile" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <div className={className}>
      <button
        type="button"
        className="pp-project-viewer-backdrop"
        onClick={closeViewer}
        aria-label="Close project viewer"
      />

      <article
        className="pp-project-viewer-panel"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        style={panelStyle}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="pp-project-viewer-media">
          <img src={project.image} alt={project.title} loading="eager" />
          <div className="pp-project-viewer-vignette" />
        </div>

        <div className="pp-project-viewer-content">
          <p className="pp-project-viewer-service">{project.service}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>

          <div className="pp-project-viewer-actions">
            {hasNextProject ? (
              <button type="button" className="pp-project-viewer-next" onClick={onNextProject}>
                Next Project
              </button>
            ) : null}
            <button type="button" className="pp-project-viewer-close" onClick={closeViewer}>
              Close
            </button>
          </div>
        </div>
      </article>
    </div>,
    document.body,
  );
}
