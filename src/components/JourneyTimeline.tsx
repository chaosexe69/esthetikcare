"use client";

import { motion } from "framer-motion";
import { DOCTOR_INFO } from "@/lib/constants";

export function JourneyTimeline() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-secondary">
            The{" "}
            <span className="text-primary">Journey</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            From medical graduate to founder of Esthetik Care — a decade of dedication to skin health.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-border sm:-translate-x-px" />

          <div className="space-y-12">
            {DOCTOR_INFO.journey.map((item, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative pl-12 sm:pl-0"
                >
                  <div className={`sm:flex items-start gap-8 ${isEven ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                    {/* Timeline dot (mobile left, desktop center) */}
                    <div className="absolute left-2.5 sm:left-1/2 top-1 size-4 rounded-full border-2 border-primary bg-background -translate-x-1/2 z-10">
                      <div className="absolute inset-0.5 rounded-full bg-primary" />
                    </div>

                    {/* Content */}
                    <div className={`sm:w-1/2 ${isEven ? "sm:text-right sm:pr-12" : "sm:text-left sm:pl-12"}`}>
                      <span className="inline-block text-xs sm:text-sm font-bold text-primary tracking-wider uppercase mb-1">
                        {item.year}
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-semibold text-secondary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Spacer for the other side on desktop */}
                    <div className="hidden sm:block sm:w-1/2" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
