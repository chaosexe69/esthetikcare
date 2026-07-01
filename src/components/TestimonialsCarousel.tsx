"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useAnimationControls } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS, CLINIC_RATING } from "@/lib/constants";

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const starSize = size === "md" ? "size-5" : "size-3.5";
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${starSize} ${
            i < rating ? "fill-primary text-primary" : "fill-muted text-muted"
          }`}
        />
      ))}
    </div>
  );
}

// Duplicate testimonials for seamless infinite scroll
const duplicatedItems = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

export function TestimonialsCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const controls = useAnimationControls();

  useEffect(() => {
    if (isInView && !isHovered) {
      controls.start({
        x: ["0%", "-33.33%"],
        transition: { duration: 50, repeat: Infinity, ease: "linear" },
      });
    } else {
      controls.stop();
    }
  }, [isInView, isHovered, controls]);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden bg-muted/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-secondary">
            What Our{" "}
            <span className="text-primary">Patients Say</span>
          </h2>
        </motion.div>

        {/* Rating Stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-14"
        >
          <div className="flex items-center gap-3">
            <span className="text-4xl sm:text-5xl font-heading font-bold text-primary">
              {CLINIC_RATING.average}
            </span>
            <div className="flex flex-col">
              <Stars rating={5} size="md" />
              <span className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Based on {CLINIC_RATING.total}+ {CLINIC_RATING.label}
              </span>
            </div>
          </div>
          <div className="hidden sm:block h-10 w-px bg-border" />
          <div className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Trusted</span> by hundreds of patients across Kashmir
          </div>
        </motion.div>
      </div>

      {/* Carousel Track */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          className="flex gap-5 px-4 sm:px-6"
          animate={controls}
          style={{ width: "fit-content" }}
        >
          {duplicatedItems.map((testimonial, i) => (
            <motion.div
              key={`${testimonial.name}-${i}`}
              className="w-[320px] sm:w-[380px] shrink-0"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="h-full rounded-2xl border border-border/50 bg-card p-6 sm:p-7 flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300">
                {/* Stars */}
                <Stars rating={testimonial.rating} />

                {/* Quote */}
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>

                {/* Footer */}
                <div className="mt-5 pt-4 border-t border-border/30 flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary font-heading font-bold text-xs shrink-0">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {testimonial.treatment}
                      {testimonial.location && ` · ${testimonial.location}`}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Gradient fades on edges */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-background via-background/80 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-background via-background/80 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
