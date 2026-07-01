import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { AboutPreview } from "@/components/AboutPreview";
import { ServicesGrid } from "@/components/ServicesGrid";
import { GalleryGrid } from "@/components/GalleryGrid";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { FAQSection } from "@/components/FAQSection";

export const metadata: Metadata = {
  title: "Esthetik Care | Premium Skin & Aesthetic Clinic by Dr. Shaista",
  description:
    "Experience luxury skincare and aesthetic treatments in Srinagar. Led by Dr. Shaista, Esthetik Care offers HydraFacial, laser hair removal, PRP therapy, chemical peels & more.",
  openGraph: {
    title: "Esthetik Care | Premium Skin & Aesthetic Clinic by Dr. Shaista",
    description:
      "Experience luxury skincare and aesthetic treatments in Srinagar. Led by Dr. Shaista, Esthetik Care offers HydraFacial, laser hair removal, PRP therapy, chemical peels & more.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Esthetik Care — Premium Clinic in Srinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Esthetik Care | Premium Skin & Aesthetic Clinic by Dr. Shaista",
    description:
      "Experience luxury skincare and aesthetic treatments in Srinagar.",
    images: [
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80",
    ],
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <GalleryGrid />
      <TestimonialsCarousel />
      <FAQSection />
    </div>
  );
}
