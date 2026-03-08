const TILT_TARGET_SELECTOR = [
  ".pp-carousel-tile.is-active .pp-carousel-tile-inner",
  ".pp-interactive-tile.pp-review-card",
].join(", ");

const MAX_ROTATE_X = 4;
const MAX_ROTATE_Y = 6;

declare global {
  interface Window {
    __ppTiltCleanup?: () => void;
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function initTiltEffect() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  if (window.__ppTiltCleanup) {
    window.__ppTiltCleanup();
  }

  const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let enabled = !coarsePointerQuery.matches && !reduceMotionQuery.matches;
  let activeTarget: HTMLElement | null = null;
  let frameId: number | null = null;
  let pendingRotateX = 0;
  let pendingRotateY = 0;
  let pendingLightAngle = 120;

  const queueFrame = () => {
    if (frameId !== null) {
      return;
    }

    frameId = window.requestAnimationFrame(() => {
      frameId = null;

      if (!activeTarget) {
        return;
      }

      activeTarget.style.setProperty("--pp-tilt-x", `${pendingRotateX.toFixed(2)}deg`);
      activeTarget.style.setProperty("--pp-tilt-y", `${pendingRotateY.toFixed(2)}deg`);
      activeTarget.style.setProperty("--pp-light-angle", `${pendingLightAngle.toFixed(2)}deg`);
    });
  };

  const clearActiveTarget = () => {
    if (!activeTarget) {
      return;
    }

    activeTarget.classList.remove("pp-tilt-active");
    activeTarget.style.removeProperty("--pp-tilt-x");
    activeTarget.style.removeProperty("--pp-tilt-y");
    activeTarget.style.removeProperty("--pp-light-angle");
    activeTarget = null;
  };

  const setActiveTarget = (nextTarget: HTMLElement | null) => {
    if (activeTarget === nextTarget) {
      return;
    }

    clearActiveTarget();
    activeTarget = nextTarget;

    if (activeTarget) {
      activeTarget.classList.add("pp-tilt-active");
    }
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!enabled || event.pointerType === "touch") {
      return;
    }

    if (!(event.target instanceof Element)) {
      return;
    }

    const targetElement = event.target.closest(TILT_TARGET_SELECTOR);

    if (!(targetElement instanceof HTMLElement)) {
      clearActiveTarget();
      return;
    }

    setActiveTarget(targetElement);

    const rect = targetElement.getBoundingClientRect();

    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }

    const normalizedX = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const normalizedY = clamp((event.clientY - rect.top) / rect.height, 0, 1);
    const centeredX = (normalizedX - 0.5) * 2;
    const centeredY = (normalizedY - 0.5) * 2;

    pendingRotateY = centeredX * MAX_ROTATE_Y;
    pendingRotateX = -centeredY * MAX_ROTATE_X;
    pendingLightAngle = Math.atan2(centeredY, centeredX) * (180 / Math.PI) + 90;

    queueFrame();
  };

  const handlePointerDown = () => {
    if (!enabled) {
      return;
    }

    clearActiveTarget();
  };

  const clearOnBlur = () => {
    clearActiveTarget();
  };

  const handleCapabilityChange = () => {
    enabled = !coarsePointerQuery.matches && !reduceMotionQuery.matches;

    if (!enabled) {
      clearActiveTarget();
    }
  };

  document.addEventListener("pointermove", handlePointerMove, { passive: true });
  document.addEventListener("pointerdown", handlePointerDown, { passive: true });
  window.addEventListener("blur", clearOnBlur);
  window.addEventListener("scroll", clearOnBlur, { passive: true });
  coarsePointerQuery.addEventListener("change", handleCapabilityChange);
  reduceMotionQuery.addEventListener("change", handleCapabilityChange);

  const cleanup = () => {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }

    clearActiveTarget();

    document.removeEventListener("pointermove", handlePointerMove);
    document.removeEventListener("pointerdown", handlePointerDown);
    window.removeEventListener("blur", clearOnBlur);
    window.removeEventListener("scroll", clearOnBlur);
    coarsePointerQuery.removeEventListener("change", handleCapabilityChange);
    reduceMotionQuery.removeEventListener("change", handleCapabilityChange);

    if (window.__ppTiltCleanup === cleanup) {
      delete window.__ppTiltCleanup;
    }
  };

  window.__ppTiltCleanup = cleanup;
  return cleanup;
}
