import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/JsonLd";
import { PageTransition } from "@/components/PageTransition";

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Esthetik Care | Premium Skin & Aesthetic Clinic by Dr. Shaista",
    template: "%s | Esthetik Care",
  },
  description:
    "Experience luxury skincare and aesthetic treatments at Esthetik Care in Srinagar, led by Dr. Shaista. Advanced HydraFacial, laser hair removal, PRP therapy, chemical peels & anti-aging treatments.",
  keywords: [
    "skin clinic Srinagar",
    "aesthetic clinic Kashmir",
    "Dr. Shaista dermatologist",
    "HydraFacial Srinagar",
    "laser hair removal Kashmir",
    "PRP therapy Srinagar",
    "chemical peels",
    "anti-aging treatments",
    "Esthetik Care",
    "skin care Jammu and Kashmir",
  ],
  authors: [{ name: "Esthetik Care" }],
  creator: "Esthetik Care",
  publisher: "Esthetik Care",
  metadataBase: new URL("https://esthetikcare.in"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Esthetik Care",
    title: "Esthetik Care | Premium Skin & Aesthetic Clinic by Dr. Shaista",
    description:
      "Experience luxury skincare and aesthetic treatments at Esthetik Care in Srinagar, led by Dr. Shaista. Gold-standard care for your skin.",
    url: "https://esthetikcare.in",
    images: [
      {
        url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Esthetik Care — Premium Skin & Aesthetic Clinic in Srinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@esthetikcare",
    title: "Esthetik Care | Premium Skin & Aesthetic Clinic by Dr. Shaista",
    description:
      "Experience luxury skincare and aesthetic treatments at Esthetik Care in Srinagar, led by Dr. Shaista.",
    images: [
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your Google Search Console verification code here
    // google: "your-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${poppins.variable} h-full antialiased`}
    >
      <head>
        <link rel="canonical" href="https://esthetikcare.in" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <Toaster />
        <JsonLd />
      </body>
    </html>
  );
}
