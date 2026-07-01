"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { FAQ_DATA, CLINIC_INFO } from "@/lib/constants";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function FAQSection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-muted/20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-secondary">
            Frequently Asked{" "}
            <span className="text-primary">Questions</span>
          </h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to know before your visit.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion className="w-full rounded-2xl border border-border/40 bg-card divide-y divide-border/40 overflow-hidden">
            {FAQ_DATA.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-0">
                <AccordionTrigger className="px-6 py-4 text-left text-sm sm:text-base font-medium text-secondary hover:text-primary hover:no-underline transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center p-8 sm:p-10 rounded-2xl border border-primary/20 bg-primary/5"
        >
          <div className="flex justify-center mb-4">
            <div className="flex size-14 items-center justify-center rounded-full bg-[#25D366]/10">
              <MessageCircle className="size-7 text-[#25D366]" />
            </div>
          </div>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-secondary">
            Still Have Questions?
          </h3>
          <p className="mt-2 text-muted-foreground max-w-md mx-auto">
            We&apos;re here to help. Chat with us on WhatsApp for quick answers.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] text-white px-6 py-3 text-sm font-semibold hover:bg-[#20bd5a] transition-colors shadow-md"
            >
              <MessageCircle className="size-4" />
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
            >
              <Phone className="size-4" />
              Call {CLINIC_INFO.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
