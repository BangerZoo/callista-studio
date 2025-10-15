import type { Image } from "sanity";

export type FeatureBlock = {
  _key: string;
  title: string;
  description?: string;
  icon?: string;
};

export type ProcessStep = {
  _key: string;
  stepNumber: string;
  title: string;
  description?: string;
};

export type Testimonial = {
  _key: string;
  quote?: string;
  author?: string;
  role?: string;
};

export type FooterLink = {
  _key: string;
  label: string;
  href: string;
};

export type HomePageData = {
  title?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroCtaPrimaryLabel?: string;
  heroCtaPrimaryHref?: string;
  heroCtaSecondaryLabel?: string;
  heroCtaSecondaryHref?: string;
  heroBackgroundImage?: Image;
  featuresTitle?: string;
  featuresSubtitle?: string;
  features?: FeatureBlock[];
  processTitle?: string;
  processSubtitle?: string;
  processSteps?: ProcessStep[];
  testimonialsTitle?: string;
  testimonials?: Testimonial[];
  footerContact?: string;
  footerLinks?: FooterLink[];
};

