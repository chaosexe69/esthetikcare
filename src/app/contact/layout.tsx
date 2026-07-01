import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Esthetik Care in Srinagar. Visit our clinic at Kanitar Chowk, Lal Bazar, call us, or send a message. We'd love to hear from you.",
  openGraph: {
    title: "Contact | Esthetik Care",
    description:
      "Get in touch with Esthetik Care in Srinagar. Visit our clinic at Kanitar Chowk, Lal Bazar, call us, or send a message.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Esthetik Care",
    description:
      "Get in touch with Esthetik Care in Srinagar. Visit our clinic at Kanitar Chowk, Lal Bazar.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
