"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { CLINIC_INFO, BUSINESS_HOURS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  FormProvider,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
};

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  async function onSubmit(values: ContactFormData) {
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to send message");
      }

      setSubmitted(true);
      form.reset();
      toast.success("Message sent successfully!", {
        description: "We'll get back to you shortly.",
      });
    } catch (err) {
      toast.error("Failed to send message", {
        description:
          err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  const infoCards = [
    {
      icon: MapPin,
      label: "Address",
      value: CLINIC_INFO.address.full,
      href: null,
    },
    {
      icon: Phone,
      label: "Phone",
      value: CLINIC_INFO.phone,
      href: `tel:${CLINIC_INFO.phone}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with us",
      href: `https://wa.me/${CLINIC_INFO.whatsapp}`,
      highlight: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: CLINIC_INFO.email,
      href: `mailto:${CLINIC_INFO.email}`,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* ── Page Header ─────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-secondary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Get in{" "}
            <span className="text-primary">Touch</span>
          </motion.h1>
          <motion.p
            className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            We&apos;d love to hear from you. Reach out for consultations or inquiries.
          </motion.p>
        </div>
      </section>

      {/* ── Contact Info + Map ──────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Info Cards */}
            <motion.div className="space-y-5" {...fadeUp}>
              {infoCards.map((card, i) => {
                const Icon = card.icon;
                const isPhone = card.icon === Phone;
                return (
                  <motion.div
                    key={card.label}
                    custom={i}
                    variants={stagger}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className={`group flex items-start gap-4 p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                      card.highlight
                        ? "border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/50"
                        : "border-border/60 bg-card hover:shadow-md hover:border-primary/30"
                    }`}
                  >
                    <div
                      className={`shrink-0 flex size-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                        card.highlight
                          ? "bg-primary/15 text-primary"
                          : "bg-primary/10 text-primary group-hover:bg-primary/15"
                      }`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-semibold text-sm text-muted-foreground">
                        {card.label}
                      </h3>
                      {card.href ? (
                        <a
                          href={card.href}
                          target={card.href.startsWith("http") ? "_blank" : undefined}
                          rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className={`mt-0.5 block text-sm font-medium transition-colors break-all ${
                            card.highlight
                              ? "text-primary hover:text-primary/80"
                              : "text-secondary hover:text-primary"
                          }`}
                        >
                          {card.value}
                          {isPhone && (
                            <span className="ml-2 inline-flex items-center gap-1 text-xs text-primary font-normal">
                              <Phone className="size-3" />
                              Click to call
                            </span>
                          )}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm text-secondary">{card.value}</p>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Business Hours */}
              <motion.div
                className="p-5 sm:p-6 rounded-2xl border border-border/60 bg-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="size-5" />
                  </div>
                  <h3 className="font-heading font-semibold text-secondary">Working Hours</h3>
                </div>
                <div className="space-y-2.5">
                  {BUSINESS_HOURS.map(({ day, hours }) => (
                    <div
                      key={day}
                      className="flex items-center justify-between text-sm py-1.5 px-3 rounded-lg bg-muted/40"
                    >
                      <span className="font-medium text-secondary-foreground">{day}</span>
                      <span className={hours === "Closed" ? "text-destructive font-medium" : "text-muted-foreground"}>
                        {hours}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Google Map */}
            <motion.div
              className="rounded-2xl overflow-hidden border border-border/60 shadow-sm min-h-[400px] sm:min-h-[550px]"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <iframe
                src="https://www.google.com/maps?q=Kanitar+Chowk+Omer+Colony+B+Lal+Bazar+Sarde+Bal+Srinagar&output=embed"
                width="100%"
                height="100%"
                style={{ minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
                title="Esthetik Care Location - Kanitar Chowk, Srinagar"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Contact Form Section ────────────────────────── */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-background via-primary/[0.02] to-background border-t border-border/40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-secondary">
              Send Us a{" "}
              <span className="text-primary">Message</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Have a question or want to book a consultation? Fill out the form and we&apos;ll
              get back to you within 24 hours.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              className="rounded-2xl border border-primary/20 bg-primary/5 p-12 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary mb-5">
                <CheckCircle2 className="size-8" />
              </div>
              <h3 className="font-heading text-xl font-bold text-secondary mb-2">
                Message Sent Successfully!
              </h3>
              <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                Thank you for reaching out. We&apos;ll review your message and respond shortly.
              </p>
              <Button
                variant="outline"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </Button>
            </motion.div>
          ) : (
            <motion.div
              className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <FormProvider {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <FormField name="name">
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your full name" {...form.register("name")} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    </FormField>
                    <FormField name="phone">
                      <FormItem>
                        <FormLabel>Phone</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="Your phone number" {...form.register("phone")} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    </FormField>
                  </div>

                  <FormField name="email">
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your@email.com" {...form.register("email")} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  </FormField>

                  <FormField name="message">
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us how we can help you..."
                          className="min-h-[120px]"
                          {...form.register("message")}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  </FormField>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto gap-2"
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </FormProvider>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
