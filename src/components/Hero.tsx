"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLINIC_INFO } from "@/lib/constants";

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative -mt-16 h-screen min-h-[600px] max-h-[900px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y: backgroundY }}>
        <Image
          src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1920&q=85"
          alt="Luxury skincare clinic interior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center"
        style={{ opacity: contentOpacity }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-sm font-medium text-primary tracking-wide uppercase">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            Premium Aesthetic Clinic in Srinagar
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[1.05]"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#e4c65a] to-primary bg-[length:200%_auto] animate-gradient">
            ESTHETIK
            <br />
            CARE
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-white/70 font-light tracking-wide leading-relaxed"
        >
          Advanced Skin, Hair & Aesthetic Treatments in Srinagar
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/book"
            className={cn(
              "group relative inline-flex items-center justify-center overflow-hidden rounded-lg px-8 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300",
              "bg-primary text-primary-foreground",
              "shadow-[0_4px_20px_-4px_rgba(212,175,55,0.5)] hover:shadow-[0_8px_30px_-4px_rgba(212,175,55,0.7)]",
              "hover:scale-[1.02] active:scale-[0.98]"
            )}
          >
            <span className="relative z-10">Book Consultation</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Link>

          <a
            href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center justify-center gap-2.5 rounded-lg border-2 px-8 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300",
              "border-white/30 text-white hover:border-primary hover:text-primary",
              "hover:bg-primary/10 hover:shadow-[0_4px_20px_-4px_rgba(212,175,55,0.3)]",
              "hover:scale-[1.02] active:scale-[0.98]"
            )}
          >
            <Phone className="size-4" />
            Chat on WhatsApp
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll-down Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-4 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
