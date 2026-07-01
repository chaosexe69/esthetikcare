import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Clock, Shield } from "lucide-react";
import { getServiceBySlug, SERVICES, CLINIC_INFO } from "@/lib/constants";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: `${service.title} — ${service.subtitle}. ${service.description.slice(0, 160)}`,
    openGraph: {
      title: `${service.title} | Esthetik Care`,
      description: `${service.title} — ${service.subtitle}. ${service.description.slice(0, 160)}`,
      images: [
        {
          url: service.image,
          width: 800,
          height: 600,
          alt: `${service.title} at Esthetik Care`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Esthetik Care`,
      description: `${service.title} — ${service.subtitle}.`,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[50vh] min-h-[320px] max-h-[500px] flex items-end overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Content */}
        <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft className="size-4" />
            Back to Services
          </Link>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {service.title}
          </h1>
          <p className="mt-2 text-white/70 text-lg max-w-2xl">
            {service.subtitle}
          </p>
          {/* Category badge */}
          <span className="mt-3 inline-flex items-center text-[11px] uppercase tracking-wider font-semibold text-primary border border-primary/30 rounded-full px-3 py-1">
            {service.category}
          </span>
        </div>
      </section>

      {/* Sticky Book CTA (mobile) */}
      <div className="sticky bottom-0 z-20 lg:hidden">
        <Link
          href="/book"
          className="flex items-center justify-center w-full bg-primary text-primary-foreground py-3.5 text-sm font-semibold shadow-[0_-4px_14px_-2px_rgba(212,175,55,0.3)]"
        >
          Book This Treatment
        </Link>
      </div>

      {/* Main Content */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Left — Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary mb-4">
                  About This Treatment
                </h2>
                <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                  {service.description}
                </p>
              </div>

              {/* Benefits */}
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary mb-6">
                  Key <span className="text-primary">Benefits</span>
                </h2>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What to Expect */}
              <div className="p-6 sm:p-8 rounded-2xl bg-muted/40 border border-border/40">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-secondary mb-4">
                  What to <span className="text-primary">Expect</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {service.whatToExpect}
                </p>
              </div>

              {/* Recovery Time */}
              <div className="p-6 sm:p-8 rounded-2xl border border-border/40">
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Clock className="size-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-secondary mb-2">
                      Recovery & <span className="text-primary">Downtime</span>
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.recoveryTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* FAQ Accordion */}
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary mb-6">
                  Frequently Asked{" "}
                  <span className="text-primary">Questions</span>
                </h2>
                <ServiceDetailClient faqs={service.faqs} />
              </div>
            </div>

            {/* Right — Sidebar (desktop) */}
            <div className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                {/* Book Card */}
                <div className="rounded-2xl border border-border/60 bg-card p-6 text-center">
                  <h3 className="font-heading text-lg font-semibold text-secondary">
                    Ready to Book?
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Take the first step toward radiant skin.
                  </p>
                  <Link
                    href="/book"
                    className="mt-5 flex items-center justify-center w-full rounded-lg bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors shadow-[0_4px_14px_-2px_rgba(212,175,55,0.4)]"
                  >
                    Book This Treatment
                  </Link>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Or call{" "}
                    <a href={`tel:${CLINIC_INFO.phone}`} className="text-primary hover:underline font-medium">
                      {CLINIC_INFO.phone}
                    </a>
                  </p>
                </div>

                {/* Safety Note */}
                <div className="rounded-2xl border border-border/40 bg-muted/30 p-5">
                  <div className="flex items-start gap-3">
                    <Shield className="size-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-secondary">
                        Your Safety Matters
                      </h4>
                      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                        All treatments are performed by Dr. Shaista in a clinical setting following strict safety protocols.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Related treatments */}
                <div className="rounded-2xl border border-border/40 bg-card p-5">
                  <h4 className="text-sm font-semibold text-secondary mb-3">
                    Related Treatments
                  </h4>
                  <ul className="space-y-2">
                    {SERVICES.filter(
                      (s) =>
                        s.category === service.category && s.slug !== service.slug
                    )
                      .slice(0, 3)
                      .map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Bottom Spacer */}
      <div className="h-12 lg:hidden" />
    </div>
  );
}
