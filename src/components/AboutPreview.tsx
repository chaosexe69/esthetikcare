"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import { DOCTOR_INFO, CLINIC_INFO } from "@/lib/constants";
import { CountUp } from "@/components/CountUp";

export function AboutPreview() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&q=85"
                alt={`Dr. ${CLINIC_INFO.doctor} — Dermatologist & Aesthetic Physician`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative gold accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl border-2 border-primary/30 -z-10 hidden lg:block" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-2xl bg-primary/5 -z-10 hidden lg:block" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-6"
          >
            {/* Section label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary uppercase tracking-wider">
              <Award className="size-3.5" />
              Meet Your Dermatologist
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-secondary leading-[1.1]">
              {CLINIC_INFO.doctor}
              <br />
              <span className="text-primary">{DOCTOR_INFO.credentials}</span>
            </h2>

            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              {DOCTOR_INFO.shortBio}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
              {DOCTOR_INFO.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                    <CountUp end={stat.value} suffix={stat.suffix} decimals={stat.value % 1 !== 0 ? 1 : 0} />
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group"
              >
                Learn More About Dr. Shaista
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
