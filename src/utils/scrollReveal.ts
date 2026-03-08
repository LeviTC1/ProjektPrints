const REVEAL_SELECTOR = ".reveal";

declare global {
  interface Window {
    __ppScrollRevealCleanup?: () => void;
  }
}

export function initScrollReveal() {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => {};
  }

  if (window.__ppScrollRevealCleanup) {
    window.__ppScrollRevealCleanup();
  }

  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const observed = new WeakSet<Element>();

  document.documentElement.classList.add("pp-scroll-reveal-ready");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -8% 0px",
    },
  );

  const observeElement = (element: Element) => {
    if (observed.has(element)) {
      return;
    }

    observed.add(element);

    if (reduceMotionQuery.matches) {
      element.classList.add("revealed");
      return;
    }

    observer.observe(element);
  };

  const scan = (root: ParentNode) => {
    root.querySelectorAll(REVEAL_SELECTOR).forEach((element) => observeElement(element));
  };

  scan(document);

  const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof Element)) {
          return;
        }

        if (node.matches(REVEAL_SELECTOR)) {
          observeElement(node);
        }

        scan(node);
      });
    });
  });

  mutationObserver.observe(document.body, { childList: true, subtree: true });

  const handleReduceMotionChange = () => {
    if (!reduceMotionQuery.matches) {
      return;
    }

    document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
      element.classList.add("revealed");
      observer.unobserve(element);
    });
  };

  reduceMotionQuery.addEventListener("change", handleReduceMotionChange);

  const cleanup = () => {
    mutationObserver.disconnect();
    observer.disconnect();
    reduceMotionQuery.removeEventListener("change", handleReduceMotionChange);

    if (window.__ppScrollRevealCleanup === cleanup) {
      delete window.__ppScrollRevealCleanup;
    }
  };

  window.__ppScrollRevealCleanup = cleanup;
  return cleanup;
}
