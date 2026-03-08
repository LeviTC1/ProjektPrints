import { Hero } from "../components/Hero/Hero";
import { ProjektsCarousel } from "../components/ProjektsCarousel/ProjektsCarousel";
import { PanelContainer } from "../components/UI/PanelContainer";
import { projektsPageGallery, standardHeroSubtitle } from "../data/siteContent";

export function Projekts() {
  return (
    <>
      <Hero title="Projekts" subtitle={standardHeroSubtitle} />

      <section className="pp-section pp-projekts-page-grid">
        <div className="pp-container">
          <PanelContainer className="pp-projekts-carousel-panel">
            <ProjektsCarousel items={projektsPageGallery} />
          </PanelContainer>
        </div>
      </section>
    </>
  );
}
