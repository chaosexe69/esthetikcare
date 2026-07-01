import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS, SERVICES, BUSINESS_HOURS, SOCIAL_LINKS } from "@/lib/constants";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f1724] text-[#fdf8f2]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top grid */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand — spans 3 columns */}
          <div className="space-y-5 lg:col-span-3">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-heading font-bold tracking-tight">
                Esthetik
                <span className="text-[#d4af37]"> Care</span>
              </span>
            </Link>
            <p className="text-sm text-[#fdf8f2]/60 leading-relaxed">
              {CLINIC_INFO.tagline}. Premium aesthetic treatments by{" "}
              {CLINIC_INFO.doctor} in the heart of Srinagar.
            </p>
            <div className="flex gap-3 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full border border-[#fdf8f2]/15 text-[#fdf8f2]/50 hover:text-[#d4af37] hover:border-[#d4af37]/40 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon === "instagram" ? (
                    <InstagramIcon className="size-4" />
                  ) : (
                    <FacebookIcon className="size-4" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links — spans 2 columns */}
          <div className="space-y-5 lg:col-span-2">
            <h3 className="font-heading text-base font-semibold tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#fdf8f2]/60 hover:text-[#d4af37] transition-colors duration-200"
                  >
                    <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 -ml-0.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services — spans 3 columns */}
          <div className="space-y-5 lg:col-span-3">
            <h3 className="font-heading text-base font-semibold tracking-wide">
              Our Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#fdf8f2]/60 hover:text-[#d4af37] transition-colors duration-200"
                  >
                    <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 -ml-0.5" />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Hours — spans 4 columns */}
          <div className="space-y-5 lg:col-span-4">
            <h3 className="font-heading text-base font-semibold tracking-wide">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="flex items-start gap-3 text-sm text-[#fdf8f2]/60 hover:text-[#d4af37] transition-colors duration-200 group"
                >
                  <Phone className="size-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span className="group-hover:text-[#d4af37]">{CLINIC_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-start gap-3 text-sm text-[#fdf8f2]/60 hover:text-[#d4af37] transition-colors duration-200 group"
                >
                  <Mail className="size-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span className="group-hover:text-[#d4af37]">{CLINIC_INFO.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-[#fdf8f2]/60">
                  <MapPin className="size-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {CLINIC_INFO.address.street},{" "}
                    {CLINIC_INFO.address.area},{" "}
                    {CLINIC_INFO.address.city},{" "}
                    {CLINIC_INFO.address.state}{" "}
                    {CLINIC_INFO.address.pincode}
                  </span>
                </div>
              </li>
            </ul>

            {/* Hours */}
            <div className="pt-2">
              <h4 className="font-heading text-sm font-semibold text-[#d4af37] mb-3">
                Working Hours
              </h4>
              <ul className="space-y-2">
                {BUSINESS_HOURS.map(({ day, hours }) => (
                  <li key={day} className="flex items-center gap-3 text-sm">
                    <Clock className="size-4 text-[#d4af37] shrink-0" />
                    <span className="text-[#fdf8f2]/60">
                      <span className="text-[#fdf8f2]/80 font-medium">{day}</span>
                      {" — "}
                      {hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#fdf8f2]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#fdf8f2]/40">
          <p>
            &copy; {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Designed with <span className="text-[#d4af37] mx-0.5">&hearts;</span> in Srinagar, Kashmir
          </p>
        </div>
      </div>
    </footer>
  );
}
