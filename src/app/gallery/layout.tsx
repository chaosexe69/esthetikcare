import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore our clinic, meet our team, and see real treatment results. A glimpse into the world of Esthetik Care in Srinagar.",
  openGraph: {
    title: "Gallery | Esthetik Care",
    description:
      "Explore our clinic, meet our team, and see real treatment results at Esthetik Care in Srinagar.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Esthetik Care Clinic Gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery | Esthetik Care",
    description:
      "Explore our clinic, meet our team, and see real treatment results at Esthetik Care in Srinagar.",
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
