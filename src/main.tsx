import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { initCursorSpotlight } from "./utils/cursorSpotlight";
import { initScrollReveal } from "./utils/scrollReveal";
import { initTiltEffect } from "./utils/tiltEffect";
import "./styles/globals.css";
import "./styles/components.css";
import "./styles/carousel.css";
import "./styles/contact.css";
import "./styles/services-showcase.css";
import "./styles/home-showcase.css";
import "./styles/tilt-effect.css";
import "./styles/interaction-upgrade.css";
import "./styles/cursor-spotlight.css";
import "./styles/project-viewer.css";

const cleanupTiltEffect = initTiltEffect();
const cleanupCursorSpotlight = initCursorSpotlight();
const cleanupScrollReveal = initScrollReveal();

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    cleanupTiltEffect();
    cleanupCursorSpotlight();
    cleanupScrollReveal();
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
