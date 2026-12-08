import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import JsonLd from "./components/seo/JsonLd";
import {
  ADDRESS,
  EMAIL,
  OG_IMAGE,
  PRIMARY_PHONE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kompassionate Care | Adult Foster Care in Hillsboro, OR",
    template: "%s | Kompassionate Care",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "adult foster care Hillsboro",
    "adult foster home Oregon",
    "memory care Hillsboro OR",
    "dementia care Washington County",
    "Alzheimer's care Hillsboro",
    "24-hour senior care",
    "hospice support Hillsboro",
    "RN operated care home",
    "elderly care Portland metro",
  ],
  category: "health",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_NAME,
    title: "Kompassionate Care | Adult Foster Care in Hillsboro, OR",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kompassionate Care | Adult Foster Care in Hillsboro, OR",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalBusiness"],
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  telephone: PRIMARY_PHONE,
  email: EMAIL,
  address: { "@type": "PostalAddress", ...ADDRESS },
  areaServed: [
    { "@type": "City", name: "Hillsboro, OR" },
    { "@type": "City", name: "Beaverton, OR" },
    { "@type": "City", name: "Portland, OR" },
    { "@type": "AdministrativeArea", name: "Washington County, OR" },
  ],
  sameAs: SOCIAL_LINKS,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen font-body bg-white text-[#1F2937]">
        <JsonLd data={localBusinessJsonLd} />
        {children}
      </body>
    </html>
  );
}
