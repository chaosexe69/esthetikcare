"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Droplets, Zap, Shield, Heart, Sparkles, Clock } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Droplets, Zap, Shield, Heart, Sparkles, Clock, ArrowUp: ArrowRight,
};

const featuredServices = [
  SERVICES.find((s) => s.slug === "hydrafacial")!,
  SERVICES.find((s) => s.slug === "laser-hair-removal")!,
  SERVICES.find((s) => s.slug === "acne-treatment")!,
  SERVICES.find((s) => s.slug === "prp-therapy")!,
  SERVICES.find((s) => s.slug === "chemical-peels")!,
  SERVICES.find((s) => s.slug === "anti-aging-treatments")!,
  SERVICES.find((s) => s.slug === "hair-treatments")!,
];

export function ServicesGrid() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-secondary">
            Our{" "}
            <span className="text-primary">Treatments</span>
          </h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">
            Advanced aesthetic solutions tailored to your unique needs.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredServices.map((service, i) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className={cn(
                    "group relative flex flex-col items-start rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300",
                    "hover:-translate-y-1.5 hover:shadow-xl",
                    "hover:border-primary/40 hover:shadow-primary/5"
                  )}
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />

                  {/* Icon */}
                  <div className="relative mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Icon className="size-5" />
                  </div>

                  {/* Content */}
                  <h3 className="relative font-heading text-lg font-semibold text-secondary group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="relative mt-1.5 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {service.subtitle}
                  </p>

                  {/* Learn More */}
                  <div className="relative mt-auto pt-4 flex items-center gap-1 text-xs font-semibold text-primary/70 group-hover:text-primary transition-colors duration-300 uppercase tracking-wider">
                    Learn More
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
          >
            View All Services
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
