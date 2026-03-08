const SPOTLIGHT_SELECTOR = [
  ".pp-carousel-tile-inner",
  ".pp-service-card",
  ".projekt-tile",
  ".pp-review-card",
  ".pp-contact-panel",
].join(", ");

declare global {
  interface Window {
    __ppCursorSpotlightCleanup?: () => void;
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function initCursorSpotlight() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  if (window.__ppCursorSpotlightCleanup) {
    window.__ppCursorSpotlightCleanup();
  }

  const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
  let enabled = !coarsePointerQuery.matches;

  let activeElement: HTMLElement | null = null;
  let frameId: number | null = null;
  let nextSpotX = 50;
  let nextSpotY = 50;

  const queueFrame = () => {
    if (frameId !== null) {
      return;
    }

    frameId = window.requestAnimationFrame(() => {
      frameId = null;

      if (!activeElement) {
        return;
      }

      activeElement.style.setProperty("--spot-x", `${nextSpotX.toFixed(2)}%`);
      activeElement.style.setProperty("--spot-y", `${nextSpotY.toFixed(2)}%`);
    });
  };

  const clearActiveElement = () => {
    if (!activeElement) {
      return;
    }

    activeElement.classList.remove("pp-spotlight-active");
    activeElement.style.removeProperty("--spot-x");
    activeElement.style.removeProperty("--spot-y");
    activeElement = null;
  };

  const setActiveElement = (nextElement: HTMLElement | null) => {
    if (activeElement === nextElement) {
      return;
    }

    clearActiveElement();
    activeElement = nextElement;

    if (activeElement) {
      activeElement.classList.add("pp-spotlight-active");
    }
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!enabled || event.pointerType === "touch") {
      return;
    }

    if (!(event.target instanceof Element)) {
      return;
    }

    const targetElement = event.target.closest(SPOTLIGHT_SELECTOR);

    if (!(targetElement instanceof HTMLElement)) {
      clearActiveElement();
      return;
    }

    setActiveElement(targetElement);

    const rect = targetElement.getBoundingClientRect();

    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }

    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;

    nextSpotX = clamp(relativeX * 100, 0, 100);
    nextSpotY = clamp(relativeY * 100, 0, 100);

    queueFrame();
  };

  const handlePointerOver = (event: PointerEvent) => {
    if (!enabled || event.pointerType === "touch") {
      return;
    }

    if (!(event.target instanceof Element)) {
      return;
    }

    const targetElement = event.target.closest(SPOTLIGHT_SELECTOR);
    if (targetElement instanceof HTMLElement) {
      setActiveElement(targetElement);
    }
  };

  const handlePointerOut = (event: PointerEvent) => {
    if (!activeElement) {
      return;
    }

    if (!(event.relatedTarget instanceof Element) || !event.relatedTarget.closest(SPOTLIGHT_SELECTOR)) {
      clearActiveElement();
    }
  };

  const clearOnExit = () => {
    clearActiveElement();
  };

  const handlePointerModeChange = () => {
    enabled = !coarsePointerQuery.matches;

    if (!enabled) {
      clearActiveElement();
    }
  };

  document.addEventListener("pointermove", handlePointerMove, { passive: true });
  document.addEventListener("pointerdown", clearOnExit, { passive: true });
  window.addEventListener("blur", clearOnExit);
  window.addEventListener("scroll", clearOnExit, { passive: true });
  const addPointerModeListener = () => {
    if (typeof coarsePointerQuery.addEventListener === "function") {
      coarsePointerQuery.addEventListener("change", handlePointerModeChange);
      return;
    }

    if (typeof coarsePointerQuery.addListener === "function") {
      coarsePointerQuery.addListener(handlePointerModeChange);
    }
  };

  const removePointerModeListener = () => {
    if (typeof coarsePointerQuery.removeEventListener === "function") {
      coarsePointerQuery.removeEventListener("change", handlePointerModeChange);
      return;
    }

    if (typeof coarsePointerQuery.removeListener === "function") {
      coarsePointerQuery.removeListener(handlePointerModeChange);
    }
  };

  document.addEventListener("pointerover", handlePointerOver, { passive: true });
  document.addEventListener("pointerout", handlePointerOut, { passive: true });
  addPointerModeListener();

  const cleanup = () => {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }

    clearActiveElement();

    document.removeEventListener("pointermove", handlePointerMove);
    document.removeEventListener("pointerdown", clearOnExit);
    document.removeEventListener("pointerover", handlePointerOver);
    document.removeEventListener("pointerout", handlePointerOut);
    window.removeEventListener("blur", clearOnExit);
    window.removeEventListener("scroll", clearOnExit);
    removePointerModeListener();

    if (window.__ppCursorSpotlightCleanup === cleanup) {
      delete window.__ppCursorSpotlightCleanup;
    }
  };

  window.__ppCursorSpotlightCleanup = cleanup;
  return cleanup;
}
