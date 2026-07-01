import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";
import { DOCTOR_INFO, CLINIC_INFO } from "@/lib/constants";
import { JourneyTimeline } from "@/components/JourneyTimeline";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Dr. Shaista, our qualified dermatologist. Learn about our mission, vision, and the journey behind Esthetik Care in Srinagar.",
  openGraph: {
    title: "About | Esthetik Care",
    description:
      "Meet Dr. Shaista, our qualified dermatologist. Learn about our mission, vision, and the journey behind Esthetik Care in Srinagar.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Dr. Shaista — Consultant Dermatologist at Esthetik Care",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Esthetik Care",
    description:
      "Meet Dr. Shaista, our qualified dermatologist. Learn about our mission, vision, and the journey behind Esthetik Care in Srinagar.",
    images: [
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&q=80",
    ],
  },
};

const valueIcons = [Target, Heart, CheckCircle2, Eye];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary">
            About{" "}
            <span className="text-primary">Esthetik Care</span>
          </h1>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg">
            Meet Dr. Shaista and discover our philosophy of holistic, science-backed skincare.
          </p>
        </div>
      </section>

      {/* Full Bio Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            {/* Doctor Image */}
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=85"
                  alt={`Dr. ${CLINIC_INFO.doctor} — ${DOCTOR_INFO.role}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-primary/20 -z-10 hidden lg:block" />
            </div>

            {/* Bio Content */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-secondary">
                  {CLINIC_INFO.doctor}
                </h2>
                <p className="text-primary font-medium text-lg mt-1">
                  {DOCTOR_INFO.fullCredentials}
                </p>
                <p className="text-muted-foreground text-sm">
                  {DOCTOR_INFO.role}
                </p>
              </div>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {DOCTOR_INFO.fullBio.split(". ").map((sentence, i) => (
                  <p key={i}>{sentence.trim()}{i < DOCTOR_INFO.fullBio.split(". ").length - 1 ? "." : ""}</p>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
                {DOCTOR_INFO.stats.map((stat) => (
                  <div key={stat.label} className="text-center p-4 rounded-xl bg-muted/50 border border-border/40">
                    <div className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications & Certifications */}
      <section className="py-20 sm:py-28 bg-muted/30 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Qualifications */}
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-secondary mb-8">
                <span className="text-primary">Qualifications</span> & Training
              </h2>
              <div className="space-y-6">
                {DOCTOR_INFO.qualifications.map((qual) => (
                  <div
                    key={qual.title}
                    className="relative pl-6 border-l-2 border-primary/30"
                  >
                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-primary -translate-x-1/2" />
                    <h3 className="font-heading text-lg font-semibold text-secondary">
                      {qual.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {qual.institution}
                    </p>
                    <span className="text-xs text-primary font-medium">
                      {qual.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-secondary mb-8">
                <span className="text-primary">Certifications</span> & Memberships
              </h2>
              <ul className="space-y-4">
                {DOCTOR_INFO.certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-3">
                    <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy: Mission, Vision, Values */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section label */}
          <div className="text-center mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-secondary">
              Our{" "}
              <span className="text-primary">Philosophy</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              The principles that guide every treatment, every interaction, every day.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid gap-8 sm:grid-cols-2 mb-12">
            <div className="p-8 rounded-2xl border border-border/60 bg-card hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="size-5 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-secondary">Our Mission</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {DOCTOR_INFO.philosophy.mission}
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-border/60 bg-card hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <Eye className="size-5 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-secondary">Our Vision</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {DOCTOR_INFO.philosophy.vision}
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DOCTOR_INFO.philosophy.values.map((value, i) => {
              const Icon = valueIcons[i];
              return (
                <div
                  key={value.title}
                  className="p-6 rounded-2xl border border-border/40 bg-muted/30 text-center hover:bg-muted/50 transition-colors duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="size-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-secondary mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <JourneyTimeline />

      {/* CTA Section */}
      <section className="py-24 sm:py-32 bg-gradient-to-b from-background via-primary/5 to-background border-t border-border/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-secondary">
            Ready to Begin Your{" "}
            <span className="text-primary">Journey?</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            Take the first step toward healthier, more radiant skin. Book your consultation with Dr. Shaista today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-8 py-3.5 text-sm font-semibold hover:bg-primary/90 transition-colors shadow-[0_4px_14px_-2px_rgba(212,175,55,0.4)] hover:shadow-[0_6px_20px_-2px_rgba(212,175,55,0.5)]"
            >
              Book Consultation
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
