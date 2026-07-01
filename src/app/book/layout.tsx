import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Schedule your consultation with Dr. Shaista at Esthetik Care in Srinagar. Book online for HydraFacial, laser hair removal, PRP therapy, and more.",
  openGraph: {
    title: "Book Appointment | Esthetik Care",
    description:
      "Schedule your consultation with Dr. Shaista at Esthetik Care in Srinagar. Book online today.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Appointment | Esthetik Care",
    description:
      "Schedule your consultation with Dr. Shaista at Esthetik Care in Srinagar.",
  },
};

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
