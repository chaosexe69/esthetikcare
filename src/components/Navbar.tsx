"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLINIC_INFO, DESKTOP_NAV_LINKS, MOBILE_NAV_LINKS } from "@/lib/constants";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close sheet on route change
  useEffect(() => {
    setSheetOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300",
          scrolled
            ? "bg-background/90 backdrop-blur-xl shadow-[0_1px_3px_0_rgb(0,0,0,0.08)] supports-[backdrop-filter]:bg-background/75 border-b border-border/50"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 z-10">
            <span
              className={cn(
                "text-2xl font-heading font-bold tracking-tight transition-colors duration-300",
                scrolled ? "text-secondary" : "text-white"
              )}
            >
              Esthetik
              <span className="text-primary"> Care</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {DESKTOP_NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              if (link.highlight) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "ml-3 inline-flex items-center justify-center rounded-lg px-5 py-2 text-sm font-semibold transition-all duration-200",
                      "bg-primary text-primary-foreground hover:bg-primary/90",
                      "shadow-[0_2px_8px_-2px_rgba(212,175,55,0.4)] hover:shadow-[0_4px_14px_-2px_rgba(212,175,55,0.5)]",
                      "active:translate-y-px"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                    scrolled
                      ? isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                      : isActive
                      ? "text-primary"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className={cn(
                        "absolute bottom-0 left-2 right-2 h-0.5 rounded-full",
                        "bg-primary"
                      )}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile: Sheet Trigger */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className={cn(
                "flex items-center justify-center size-9 rounded-full transition-colors",
                scrolled
                  ? "text-primary hover:bg-primary/10"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              )}
              aria-label="Call us"
            >
              <Phone className="size-4" />
            </a>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                className={cn(
                  "flex items-center justify-center size-9 rounded-full transition-colors",
                  scrolled
                    ? "text-foreground hover:bg-muted"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-72 sm:w-80 p-0">
                <SheetHeader className="px-6 pt-8 pb-2 border-b border-border/40">
                  <SheetTitle className="text-left text-2xl font-heading font-bold tracking-tight">
                    Esthetik
                    <span className="text-primary"> Care</span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col px-4 py-6 gap-1">
                  {MOBILE_NAV_LINKS.map((link, i) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                      >
                        <Link
                        href={link.href}
                        onClick={() => setSheetOpen(false)}
                        className={cn(
                          "flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-200",
                          link.highlight
                            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_2px_8px_-2px_rgba(212,175,55,0.4)] mt-2"
                            : isActive
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-muted"
                        )}
                      >
                        {link.label}
                      </Link>
                      </motion.div>
                    );
                  })}
                </nav>
                {/* Sheet Footer */}
                <div className="mt-auto px-6 py-6 border-t border-border/40">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-medium text-foreground">{CLINIC_INFO.address.street}</span>
                    <br />
                    {CLINIC_INFO.address.city}, {CLINIC_INFO.address.state}
                  </p>
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="mt-3 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    <Phone className="size-3.5" />
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className="h-16" />

      {/* Floating WhatsApp Button */}
      <motion.a
        href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-shadow duration-300"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          boxShadow: [
            "0 0 0 0 rgba(37, 211, 102, 0.6)",
            "0 0 0 12px rgba(37, 211, 102, 0)",
            "0 0 0 0 rgba(37, 211, 102, 0)",
          ],
        }}
        transition={{
          scale: { type: "spring", stiffness: 300, damping: 20, delay: 1 },
          opacity: { delay: 1 },
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-7"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </motion.a>
    </>
  );
}
