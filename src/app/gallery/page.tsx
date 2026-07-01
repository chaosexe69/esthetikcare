"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { GALLERY_IMAGES, GALLERY_CATEGORIES, getGalleryByCategory, type GalleryCategory } from "@/lib/constants";
import { GalleryLightbox } from "@/components/GalleryLightbox";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = useMemo(
    () => getGalleryByCategory(activeCategory),
    [activeCategory]
  );

  // Map filtered images to global indices for lightbox navigation
  const getGlobalIndex = (localIndex: number) => {
    if (activeCategory === "all") return localIndex;
    const filtered = getGalleryByCategory(activeCategory);
    const localImage = filtered[localIndex];
    return GALLERY_IMAGES.findIndex((img) => img.src === localImage.src);
  };

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary">
            Our{" "}
            <span className="text-primary">Gallery</span>
          </h1>
          <p className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg">
            Explore our clinic, meet our team, and see real treatment results.
          </p>
        </div>
      </section>

      {/* Filter Tabs + Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  setActiveCategory(cat.value);
                  setLightboxIndex(null);
                }}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground shadow-[0_2px_8px_-2px_rgba(212,175,55,0.4)]"
                    : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted border border-border/40"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {filteredImages.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                  <p className="font-heading text-xl text-secondary">
                    No images in this category.
                  </p>
                  <p className="mt-2 text-sm">
                    Check back soon for new additions.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {filteredImages.map((image, i) => (
                    <motion.button
                      key={image.src}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      onClick={() => {
                        const globalIdx = getGlobalIndex(i);
                        setLightboxIndex(globalIdx);
                      }}
                      className={cn(
                        "relative overflow-hidden rounded-xl group cursor-pointer text-left",
                        // Make some images span 2 columns for visual variety
                        (i % 7 === 0 || i % 11 === 0) && "col-span-2 row-span-2",
                        (i % 5 === 0 || i % 13 === 0) && "col-span-2"
                      )}
                    >
                      <div className="relative w-full h-full min-h-[150px] sm:min-h-[200px]">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 50vw, 25vw"
                          loading="lazy"
                        />
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex flex-col items-center justify-center p-4">
                          <span className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                            {image.title || "View"}
                          </span>
                          <span className="text-white/50 text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-1">
                            Click to expand
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <GalleryLightbox
          images={GALLERY_IMAGES}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
