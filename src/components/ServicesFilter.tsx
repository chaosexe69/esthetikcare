"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Droplets, Zap, Shield, Heart, Sparkles, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICES, SERVICE_CATEGORIES, type ServiceCategory } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Droplets, Zap, Shield, Heart, Sparkles, Clock,
};

export function ServicesFilter() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | "all">("all");

  const filtered =
    activeCategory === "all"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <div>
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={cn(
              "px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              activeCategory === cat.value
                ? "bg-primary text-primary-foreground shadow-[0_2px_8px_-2px_rgba(212,175,55,0.4)]"
                : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted border border-border/40"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-16 text-muted-foreground">
              <p className="font-heading text-xl text-secondary">No services found in this category.</p>
              <p className="mt-2 text-sm">Try selecting a different category.</p>
            </div>
          ) : (
            filtered.map((service, i) => {
              const Icon = iconMap[service.icon] || Sparkles;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className={cn(
                      "group relative flex flex-col rounded-2xl border border-border/60 bg-card p-8 transition-all duration-300 h-full",
                      "hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/30"
                    )}
                  >
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/5 via-transparent to-transparent pointer-events-none" />

                    {/* Icon */}
                    <div className="relative mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <Icon className="size-5" />
                    </div>

                    {/* Category badge */}
                    <span className="relative mb-3 inline-flex items-center text-[10px] uppercase tracking-wider font-semibold text-primary/70">
                      {service.category}
                    </span>

                    <h3 className="relative font-heading text-xl font-semibold text-secondary group-hover:text-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="relative mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {service.subtitle}
                    </p>
                    <p className="relative mt-3 text-sm text-muted-foreground/70 leading-relaxed line-clamp-3">
                      {service.description}
                    </p>

                    <div className="relative mt-6 flex items-center gap-1 text-sm font-medium text-primary">
                      Learn more
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </motion.div>
              );
            })
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
