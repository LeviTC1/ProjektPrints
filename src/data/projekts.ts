import { assets } from "./assets";

export interface ProjectCaseStudy {
  id: string;
  title: string;
  service: string;
  description: string;
  image: string;
}

const projectCatalog: ProjectCaseStudy[] = [
  {
    id: "signridge-teamwear",
    title: "Signridge Teamwear Collection",
    service: "Print & Design",
    description:
      "Branded garments produced with durable print placement and colour-consistent finishing for daily teamwear use.",
    image: assets.services.servicePrintImage,
  },
  {
    id: "precision-label-sheet",
    title: "Precision Label Sheet Set",
    service: "Print & Design",
    description:
      "High-contrast sticker sheets created for clear readability, batch consistency, and a premium tactile finish.",
    image: assets.projekts.projektImg12,
  },
  {
    id: "apparel-layout-series",
    title: "Apparel Layout Series",
    service: "Embroidery",
    description:
      "Custom garment compositions aligned across products to maintain brand consistency from small to large runs.",
    image: assets.projekts.projektImg13,
  },
  {
    id: "brand-story-tee",
    title: "Brand Story Tee Print",
    service: "Print & Design",
    description:
      "Premium textile print production with sharp edge detail and balanced ink coverage for long-term wear.",
    image: assets.projekts.projektImg14,
  },
  {
    id: "charity-support-garment",
    title: "Charity Support Garment",
    service: "Print & Design",
    description:
      "Campaign apparel designed to communicate clearly while preserving tone, readability, and production quality.",
    image: assets.projekts.projektImg15,
  },
  {
    id: "vehicle-livery-cut-pack",
    title: "Vehicle Livery Cut Pack",
    service: "Graphics",
    description:
      "Vehicle graphic elements prepared and applied for clean contour alignment and dependable outdoor durability.",
    image: assets.projekts.projektImg16,
  },
  {
    id: "window-vinyl-install",
    title: "Window Vinyl Installation",
    service: "Graphics",
    description:
      "Storefront and business display graphics installed with precision spacing, clean edge handling, and clarity.",
    image: assets.projekts.projektImg17,
  },
  {
    id: "hi-vis-uniform-branding",
    title: "Hi-Vis Uniform Branding",
    service: "Embroidery",
    description:
      "High-visibility garments finished with stitched marks positioned for visibility, durability, and repeat wear.",
    image: assets.projekts.projektImg18,
  },
  {
    id: "fleet-wrap-system",
    title: "Fleet Wrap System",
    service: "Graphics",
    description:
      "Multi-vehicle branding suite produced for consistent visual language across transport and service operations.",
    image: assets.projekts.projektImg19,
  },
  {
    id: "decal-batch-production",
    title: "Decal Batch Production",
    service: "Graphics",
    description:
      "Large decal runs delivered with calibrated colour output and clean cutting for reliable installation quality.",
    image: assets.projekts.projektImg1210,
  },
  {
    id: "retail-print-collateral",
    title: "Retail Print Collateral",
    service: "Print & Design",
    description:
      "Point-of-sale and branded collateral designed for high readability and dependable print-to-print consistency.",
    image: assets.projekts.projektImg1211,
  },
  {
    id: "workwear-stitch-series",
    title: "Workwear Stitch Series",
    service: "Embroidery",
    description:
      "Thread-based branding system for uniforms and outerwear with strong stitch definition and long service life.",
    image: assets.projekts.projektImg1212,
  },
  {
    id: "event-signage-campaign",
    title: "Event Signage Campaign",
    service: "Graphics",
    description:
      "Event-ready signage and display graphics built for fast setup, visual impact, and durable on-site handling.",
    image: assets.projekts.projektImg1213,
  },
  {
    id: "hillside-vehicle-graphics",
    title: "Hillside Vehicle Graphics",
    service: "Graphics",
    description:
      "Vehicle livery refresh combining directional branding and clean typography for mobile brand visibility.",
    image: assets.galleries.g72,
  },
  {
    id: "stringfellows-uniform-set",
    title: "Stringfellows Uniform Set",
    service: "Embroidery",
    description:
      "Multi-item workwear project with stitched logos engineered for repeat usage in active working conditions.",
    image: assets.galleries.gc04,
  },
  {
    id: "avenue85-brand-mark",
    title: "Avenue 85 Brand Mark",
    service: "Graphics",
    description:
      "Premium cut and finish process applied to brand marks for precise edge quality and visual consistency.",
    image: assets.galleries.g1c,
  },
  {
    id: "steele-buildings-markings",
    title: "Steele Buildings Markings",
    service: "Graphics",
    description:
      "Applied vehicle and equipment branding focused on crisp lettering and durable weather-ready performance.",
    image: assets.galleries.g901,
  },
  {
    id: "high-peak-wrap",
    title: "High Peak Wrap",
    service: "Graphics",
    description:
      "Full-wrap fleet graphics produced with strong contrast and alignment to maximise road presence and recall.",
    image: assets.galleries.g7ecc,
  },
  {
    id: "support-campaign-textile",
    title: "Support Campaign Textile",
    service: "Print & Design",
    description:
      "Commemorative garment printing developed for message clarity, balanced composition, and premium finish.",
    image: assets.galleries.g7aa2,
  },
  {
    id: "mono-brand-label-series",
    title: "Mono Brand Label Series",
    service: "Print & Design",
    description:
      "Monochrome product labels prepared for clean detail retention and dependable readability in production runs.",
    image: assets.galleries.g5419,
  },
];

const projectCatalogByImage = new Map<string, ProjectCaseStudy>(
  projectCatalog.map((project) => [project.image, project]),
);

export function getProjectCaseStudy(image: string, fallbackIndex: number): ProjectCaseStudy {
  const matchedProject = projectCatalogByImage.get(image);

  if (matchedProject) {
    return matchedProject;
  }

  const projectNumber = fallbackIndex + 1;
  return {
    id: `project-${projectNumber}`,
    title: `Project Showcase ${projectNumber}`,
    service: "Creative Production",
    description:
      "Custom production case study featuring print, embroidery, and graphics delivery with a premium finish.",
    image,
  };
}
