import type { Metadata } from "next";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import TrustBar from "./components/home/TrustBar";
import AboutPreview from "./components/home/AboutPreview";
import ServicesSection from "./components/home/ServicesSection";
import CareApproach from "./components/home/CareApproach";
import WhyFamiliesTrust from "./components/home/WhyFamiliesTrust";
import OurHomePreview from "./components/home/OurHomePreview";
import TestimonialsSection from "./components/home/TestimonialsSection";
import FAQPreview from "./components/home/FAQPreview";
import FinalCTA from "./components/home/FinalCTA";
import MapSection from "./components/home/MapSection";
import ContactSection from "./components/home/ContactSection";
import Footer from "./components/layout/Footer";
import JsonLd from "./components/seo/JsonLd";
import { FAQS_DATA } from "@/lib/faqs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS_DATA.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <Navbar />
      <main className="min-h-screen bg-[#FAF8F4] overflow-hidden">
        <Hero />
        <TrustBar />
        <AboutPreview />
        <ServicesSection />
        <CareApproach />
        <WhyFamiliesTrust />
        <OurHomePreview />
        <TestimonialsSection />
        <FAQPreview />
        <FinalCTA />
        <MapSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
