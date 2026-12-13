// Single source of truth for business details used in metadata and structured data.
// Keep these in sync with what's shown on the site (NAP consistency matters for local SEO).

export const SITE_URL = "https://kompassionate.care";
export const SITE_NAME = "Kompassionate Care";

export const SITE_DESCRIPTION =
  "Kompassionate Care is an RN-operated adult foster care home in Hillsboro, Oregon offering 24-hour care, memory care for Alzheimer's and dementia, hospice support, and personalized assistance in a warm family setting.";

export const ADDRESS = {
  streetAddress: "5110 SE Drake Rd",
  addressLocality: "Hillsboro",
  addressRegion: "OR",
  postalCode: "97123",
  addressCountry: "US",
} as const;

export const PRIMARY_PHONE = "+1-503-443-8325";
export const EMAIL = "kompassionatecarellc@gmail.com";

export const SOCIAL_LINKS = [
  "https://www.facebook.com/profile.php?id=61590491733670",
  "https://www.instagram.com/kompassionate.care/",
  "https://www.linkedin.com/company/kompassionate-care/",
  "https://www.youtube.com/@kompassionatecare",
] as const;

export const OG_IMAGE = {
  url: "/hero.png",
  width: 1672,
  height: 941,
  alt: "Kompassionate Care adult foster care home in Hillsboro, Oregon",
} as const;

// Page-level `openGraph`/`twitter` objects replace (not merge with) the root
// layout's, so every page builds the full set through this helper.
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
