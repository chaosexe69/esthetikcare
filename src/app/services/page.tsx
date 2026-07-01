import type { Metadata } from "next";
import { ServicesFilter } from "@/components/ServicesFilter";
import { CLINIC_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our comprehensive range of aesthetic treatments — Skin, Hair, Anti-Aging, and Body treatments at Esthetik Care in Srinagar.",
  openGraph: {
    title: "Services | Esthetik Care",
    description:
      "Explore our comprehensive range of aesthetic treatments — Skin, Hair, Anti-Aging, and Body treatments at Esthetik Care in Srinagar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Esthetik Care",
    description:
      "Explore our comprehensive range of aesthetic treatments — Skin, Hair, Anti-Aging, and Body treatments at Esthetik Care in Srinagar.",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary">
            Our{" "}
            <span className="text-primary">Services</span>
          </h1>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg">
            Comprehensive aesthetic treatments tailored to your unique needs — from advanced skincare to complete hair restoration.
          </p>
        </div>
      </section>

      {/* Filterable Services Grid */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesFilter />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30 border-y border-border/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-secondary">
            Not Sure Which Treatment Is Right for You?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Schedule a consultation with Dr. Shaista for a personalized assessment and treatment plan.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/book"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors shadow-[0_4px_14px_-2px_rgba(212,175,55,0.4)]"
            >
              Book a Consultation
            </a>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-8 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Call {CLINIC_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
