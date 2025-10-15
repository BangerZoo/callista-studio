import { groq } from "next-sanity";

export const HOME_PAGE_QUERY = groq`
  *[_type == "homePage"][0]{
    title,
    heroTitle,
    heroSubtitle,
    heroCtaPrimaryLabel,
    heroCtaPrimaryHref,
    heroCtaSecondaryLabel,
    heroCtaSecondaryHref,
    heroBackgroundImage,
    featuresTitle,
    featuresSubtitle,
    features[]{
      _key,
      title,
      description,
      icon
    },
    processTitle,
    processSubtitle,
    processSteps[]{
      _key,
      stepNumber,
      title,
      description
    },
    testimonialsTitle,
    testimonials[]{
      _key,
      quote,
      author,
      role
    },
    footerContact,
    footerLinks[]{
      _key,
      label,
      href
    }
  }
`;

