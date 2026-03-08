export interface NavItem {
  label: string;
  path: string;
  children?: NavItem[];
}

export interface HeroContent {
  title: string;
  subtitle: string;
}

export interface LinkItem {
  label: string;
  path: string;
}

export interface ExternalLinkItem {
  label: string;
  href: string;
}

export interface FeatureListCard {
  title: string;
  description?: string;
  features: string[];
  image?: string;
  ctaLabel?: string;
  ctaPath?: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export interface ReviewItem {
  name: string;
  date: string;
  text: string;
}

export interface ServiceDetailContent {
  title: string;
  description: string;
  features: string[];
  image: string;
  recentDescription: string;
  recentGallery: string[];
}

export interface ContactDetails {
  email: string;
  phone: string;
  address: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
}

export interface PolicySection {
  title: string;
  points: string[];
}
