import { assets } from "./assets";
import type {
  ContactDetails,
  FeatureListCard,
  GalleryItem,
  HeroContent,
  NavItem,
  PolicySection,
  ReviewItem,
  ServiceDetailContent,
  WhyChooseItem,
} from "../types/content";

export const navItems: NavItem[] = [
  { label: "Home", path: "/" },
  {
    label: "Services",
    path: "/services",
    children: [
      { label: "Print & Design", path: "/services-print-design" },
      { label: "Embroidery", path: "/services-embroidery" },
      { label: "Graphics", path: "/services-graphics" },
    ],
  },
  { label: "Projekts", path: "/projekts" },
  { label: "Contact Us", path: "/contact-us" },
];

export const homeHero: HeroContent = {
  title: "Professional Print Embroidery & Graphics",
  subtitle:
    "Bringing your ideas to life with precision, creativity, and professional quality",
};

export const standardHeroSubtitle =
  "Bringing your ideas to life with precision, creativity, and professional quality";

export const welcomeSection = {
  title: "Welcome to Projekt Prints",
  paragraphs: [
    "We are a creative studio specializing in high-quality print services, custom embroidery, and innovative graphic design solutions. With years of experience and cutting-edge technology, we transform your vision into reality.",
    "From business cards to large-format printing, custom apparel to digital graphics, we deliver exceptional results that make your brand stand out in today's competitive market.",
  ],
  bullets: [
    "Premium Quality Materials",
    "Fast Turnaround Times",
    "Professional Service",
  ],
  image: assets.hero.homeWelcomeImage,
};

export const whyChooseIntro =
  "With years of industry experience and cutting-edge technology, we deliver exceptional quality across all our services. From concept to completion, we're your trusted partner in bringing creative visions to life.";

export const whyChooseItems: WhyChooseItem[] = [
  {
    title: "Premium Quality",
    description: "Industry-leading standards and materials",
  },
  {
    title: "Fast Turnaround",
    description: "Quick delivery without compromising quality",
  },
  {
    title: "Expert Team",
    description: "Skilled professionals dedicated to excellence",
  },
];

export const homeServicesIntro =
  "Comprehensive solutions for all your printing, embroidery, and design needs";

export const homeServiceCards: FeatureListCard[] = [
  {
    title: "Print & Design",
    description:
      "We provide a full range of printing services, including clothing, business cards, flyers, banners, stickers, signs, and promotional items",
    image: assets.services.servicePrintImage,
    features: [
      "Business Cards & Stationery",
      "Brochures & Flyers",
      "Large Format Printing",
      "Custom Design Services",
    ],
    ctaLabel: "Learn More",
    ctaPath: "/services-print-design",
  },
  {
    title: "Embroidery",
    description:
      "Our embroidery services add a polished, durable touch to clothing, caps, beanies, and more. Using high quality Madeira(TM) threads.",
    image: assets.services.serviceEmbroideryImage,
    features: [
      "Corporate Uniforms",
      "Promotional Apparel",
      "Custom Logos",
      "Personalized Items",
    ],
    ctaLabel: "Learn More",
    ctaPath: "/services-embroidery",
  },
  {
    title: "Graphics",
    description:
      "We design and apply bold graphics for vehicles, signage, logos, and window displays",
    image: assets.services.serviceGraphicsImage,
    features: ["Logo Design", "Brand Identity", "Digital Graphics", "Marketing Materials"],
    ctaLabel: "Learn More",
    ctaPath: "/services-graphics",
  },
];

export const servicesPageCards: FeatureListCard[] = [
  {
    title: "Print & Design",
    description:
      "From business cards to large format printing, we deliver exceptional quality print solutions with professional design services. Whether you're a startup in need of branded materials or an established company.....",
    image: assets.services.servicePrintImage,
    features: ["Business Cards & Stationery", "Brochures & Flyers"],
    ctaLabel: "Learn More",
    ctaPath: "/services-print-design",
  },
  {
    title: "Embroidery",
    description:
      "Custom embroidery services for corporate apparel, promotional items, and personalized garments with precision and style. Whether you're outfitting a team, promoting your brand, or creating......",
    image: assets.services.serviceEmbroideryImage,
    features: ["Corporate Uniforms", "Promotional Apparel"],
    ctaLabel: "Learn More",
    ctaPath: "/services-embroidery",
  },
  {
    title: "Graphics",
    description:
      "Graphic design services including branding, digital graphics, and visual identity solutions for your business. Whether you're building a brand from the ground up or refreshing your current look, our creative team.....",
    image: assets.services.serviceGraphicsImage,
    features: ["Logo Design", "Brand Identity"],
    ctaLabel: "Learn More",
    ctaPath: "/services-graphics",
  },
];

export const homeProjektIntro =
  "Explore our portfolio of successful projects and see how we've helped businesses succeed";

export const homeProjektGallery: GalleryItem[] = [
  { src: assets.projekts.projektImg12, alt: "Projekt image 1" },
  { src: assets.galleries.g72, alt: "Projekt image 2" },
  { src: assets.galleries.gc04, alt: "Projekt image 3" },
  { src: assets.galleries.g1c, alt: "Projekt image 4" },
  { src: assets.galleries.g901, alt: "Projekt image 5" },
  { src: assets.galleries.g7ecc, alt: "Projekt image 6" },
  { src: assets.galleries.g7aa2, alt: "Projekt image 7" },
  { src: assets.galleries.g5419, alt: "Projekt image 8" },
];

export const projektsPageGallery: GalleryItem[] = [
  { src: assets.services.servicePrintImage, alt: "Projekt image 1" },
  { src: assets.projekts.projektImg12, alt: "Projekt image 2" },
  { src: assets.projekts.projektImg13, alt: "Projekt image 3" },
  { src: assets.projekts.projektImg14, alt: "Projekt image 4" },
  { src: assets.projekts.projektImg15, alt: "Projekt image 5" },
  { src: assets.projekts.projektImg16, alt: "Projekt image 6" },
  { src: assets.projekts.projektImg18, alt: "Projekt image 7" },
  { src: assets.projekts.projektImg17, alt: "Projekt image 8" },
  { src: assets.projekts.projektImg1210, alt: "Projekt image 9" },
  { src: assets.projekts.projektImg19, alt: "Projekt image 10" },
  { src: assets.projekts.projektImg1211, alt: "Projekt image 11" },
  { src: assets.projekts.projektImg1212, alt: "Projekt image 12" },
  { src: assets.projekts.projektImg1213, alt: "Projekt image 13" },
];

export const printDesignDetail: ServiceDetailContent = {
  title: "Print & Design",
  description:
    "We provide a full range of printing services, including clothing, business cards, flyers, banners, stickers, signs, and promotional items. Our focus is on delivering high-quality, durable prints that make your business or event stand out. Using top-grade materials, we ensure vibrant colours and long-lasting results, whether it's team apparel, event banners, or marketing materials. Every job is handled with precision, keeping designs consistent and professional. From small runs to bulk orders, we tailor our approach to fit your needs, working closely to bring your vision to life. Our prints are built to impress and endure, making them ideal for branding, promotions, or personal projects. Count on us for reliable, quality results every time",
  features: [
    "Business Cards & Stationery",
    "Brochures & Flyers",
    "Large Format Printing",
    "Custom Design Services",
  ],
  image: assets.services.servicePrintImage,
  recentDescription:
    "Discover our latest print and design projects, highlighting bold visuals, premium materials, and expert execution across all formats.",
  recentGallery: [
    assets.galleries.g0ca3,
    assets.galleries.g723,
    assets.galleries.gc043,
    assets.galleries.g1c3,
    assets.galleries.gImage18,
    assets.galleries.g7ecc11,
    assets.galleries.g7aa2,
    assets.galleries.g54193,
  ],
};

export const embroideryDetail: ServiceDetailContent = {
  title: "Embroidery",
  description:
    "Our embroidery services add a polished, durable touch to clothing, caps, beanies, and more. Using high-quality Madeira(TM) threads, we create sharp, colourful designs that last through wear and washing. Whether it's workwear, custom gifts, or unique pieces, we ensure every stitch is precise and professional. We collaborate with you to refine your logo or design, providing expert advice on placement for maximum impact. From small patches to large-scale branding, our embroidery elevates any item with a quality finish. Perfect for businesses, teams, or personal projects our work is designed to last and make a lasting impression. Expect attention to detail and results that align with your vision.",
  features: ["Corporate Uniforms", "Promotional Apparel", "Custom Logos", "Personalized Items"],
  image: assets.galleries.g0ca1,
  recentDescription:
    "Explore our recent embroidery projects showcasing detailed craftsmanship and high-quality finishes on a variety of garments.",
  recentGallery: [
    assets.galleries.g0ca1,
    assets.galleries.gImage20,
    assets.galleries.g722,
    assets.galleries.g54192,
    assets.galleries.gc042,
    assets.galleries.g0ca2,
    assets.galleries.g9012,
    assets.galleries.g1c2,
  ],
};

export const graphicsDetail: ServiceDetailContent = {
  title: "Graphics",
  description:
    "We design and apply bold graphics for vehicles, signage, logos, and window displays. Whether wrapping a van, branding a fleet, or refreshing your business identity, we create clean, professional visuals that stand out. Using durable materials, we ensure long-lasting results that withstand the elements. Our process starts with understanding your goals, followed by crafting and applying designs with precision for a flawless finish. From eye catching window graphics to full rebrands, we",
  features: ["Logo Design", "Brand Identity", "Digital Graphics", "Marketing Materials"],
  image: assets.galleries.g7ecc,
  recentDescription:
    "Explore our recent embroidery projects showcasing detailed craftsmanship and high-quality finishes on a variety of garments.",
  recentGallery: [
    assets.galleries.g0ca,
    assets.galleries.g721,
    assets.galleries.gc041,
    assets.galleries.g1c1,
    assets.galleries.gImage18,
    assets.galleries.gImage19,
    assets.galleries.g7aa1,
    assets.galleries.g54191,
  ],
};

export const reviewSectionIntro =
  "Don't just take our word for it - hear from our satisfied clients about their experience with Projekt Prints.";

export const reviews: ReviewItem[] = [
  {
    name: "Aspiria group",
    date: "2025-04-22",
    text: "Amazing quality and great service! Can't recommend them enough!",
  },
  {
    name: "Gemma Nord",
    date: "2025-04-08",
    text: "Highly recommended! Having just launched my business I was a complete novice when it came to product printing, but Dylan helped every step of the way. He even recreated my logo so it was better quality making my leaflets, pull up banner and tote bags look so professional! Definitely wouldn't have gotten this level of service from a faceless online retailer! Thanks again!",
  },
  {
    name: "Lewis Harding",
    date: "2024-02-10",
    text: "I always use Dylan for all our work wear. the clothing is always great quality. The price is very fair and the timeframe is quick. Wouldn't hesitate to recommend!",
  },
  {
    name: "emma hill",
    date: "2022-09-06",
    text: "Dylan has provided a 5 star service from start to end We contacted him in regards to some new business cards and workwear for my husband roofing business. He was really helpful advising us how best to rearranging my hubby exsisting logo and details. We originally had our business cards and new T-shirts & hoodies made up And was so happy with the quality of work and fact it didn't break the bank we went on to use Dylan several more times to produce some banners for on scaffolding jobs as well as having his sign write 2 work vans up as well. Highly recommend Dylan to you and great to support a local small business too",
  },
  {
    name: "Andrea Hodgson",
    date: "2022-03-07",
    text: "Great service, great quality and great value. I highly recommend for any merchandise and design work. Key Car Leasing Ltd.",
  },
  {
    name: "Adam Lincoln",
    date: "2022-03-03",
    text: "I have used Projekt Prints twice now and I would recommend them for any printing requirements. Quick turnaround and great value for money. Dylan is always helpful and offers outstanding service.",
  },
];

export const contactDetails: ContactDetails = {
  email: "contact@projektprints.com",
  phone: "07376701209",
  address: "Unit 6A Sunday School Lane, Chapel-en-le-Frith, SK23 0DZ",
};

export const mapEmbedUrl =
  "https://maps.google.com/maps?q=Projekt%20Prints%2C%20Unit%206A%20Sunday%20School%20Ln%2C%20Chapel-en-le-Frith%2C%20High%20Peak%20SK23%200DZ%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near";

export const policySections: PolicySection[] = [
  {
    title: "Refund policy:",
    points: [
      "Returned items will be offered store credit. Please return your item within 7 days in the exact condition from which you purchased it.",
      "Damages will be accessed and deducted appropriately.",
      "Please remember that we are a small, family run business, which strives to serve you in the highest possible manner. If you are unhappy with your purchase, we will work with you to amend the situation.",
      "We appreciate your understanding and consideration",
      "If your item arrives damaged, please notify us the same day of delivery & send us pictures.",
    ],
  },
  {
    title: "Shipping policy:",
    points: [
      "We recommend selecting shipping insurance for all items purchased. If purchasing an item that includes free shipping, we will always include shipping insurance.",
      "For stocked items, please allow 2-3 days for order processing and packaging.",
      "For custom-made pieces, please allow for a 4-8 week lead time.",
    ],
  },
];

export const footerContent = {
  description:
    "Professional print, embroidery, and graphics services delivering exceptional quality and creative solutions for your business needs",
  legalLineOne: "Vanist Supply Co. Ltd Trading as Projekt Prints.",
  legalLineTwo:
    "Company No. 12163830 (Registered England & Wales). All rights reserved 2025",
  quickLinks: [
    { label: "Home", path: "/" },
    { label: "Service", path: "/services" },
    { label: "Projekts", path: "/projekts" },
    { label: "Contact Us", path: "/contact-us" },
  ],
  serviceLinks: [
    { label: "Print & Design", path: "/services-print-design" },
    { label: "Embroidery", path: "/services-embroidery" },
    { label: "Graphics", path: "/services-graphics" },
  ],
  socialLinks: [
    { label: "Facebook", href: "https://www.facebook.com/projektprints" },
    { label: "Instagram", href: "https://www.instagram.com/projektprints/" },
  ],
  servicesHeadingLink: "https://tekchamber.com/index.php/services/",
  policyPath: "/shipping-returns-policy",
};
