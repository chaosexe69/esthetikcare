"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Send, Clock } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { CLINIC_INFO, SERVICES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectPopup,
  SelectItem,
} from "@/components/ui/select";
import {
  FormProvider,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";

const bookingSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().email("Please enter a valid email"),
  treatment: z.string().min(1, "Please select a treatment"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      treatment: "",
      preferredDate: "",
      message: "",
    },
  });

  async function onSubmit(values: BookingFormData) {
    setSending(true);
    setSubmittedName(values.name);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, _type: "booking" }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to submit booking");
      }

      setSubmitted(true);
      form.reset();
      toast.success("Appointment request submitted!", {
        description: "We'll confirm your booking within 24 hours.",
      });
    } catch (err) {
      toast.error("Failed to submit booking", {
        description:
          err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    } finally {
      setSending(false);
    }
  }

  // Tomorrow as minimum date
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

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
            Book Your{" "}
            <span className="text-primary">Appointment</span>
          </motion.h1>
          <motion.p
            className="mt-4 mx-auto max-w-2xl text-muted-foreground text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Take the first step toward radiant skin. Schedule your consultation today.
          </motion.p>
        </div>
      </section>

      {/* ── Appointment Form ────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="rounded-2xl border border-primary/20 bg-primary/5 p-12 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >                  {/* Animated Checkmark */}
                  <motion.div
                    className="mx-auto flex size-20 items-center justify-center rounded-full bg-primary/15 mb-6"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                      delay: 0.1,
                    }}
                  >
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-primary"
                    >
                      <motion.path
                        d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.2, ease: "easeInOut" }}
                      />
                      <motion.path
                        d="M22 4L12 14.01l-3-3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.4, delay: 0.7, ease: "easeInOut" }}
                      />
                    </svg>
                  </motion.div>

                <motion.h3
                  className="font-heading text-2xl font-bold text-secondary mb-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                >
                  Booking Request Received!
                </motion.h3>
                <motion.p
                  className="text-muted-foreground mb-2 max-w-md mx-auto"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  Thank you, {submittedName || "dear patient"}. We&apos;ve received your
                  appointment request and will confirm your booking within 24 hours.
                </motion.p>
                <motion.p
                  className="text-sm text-muted-foreground/70 mb-8"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                >
                  For urgent appointments, please call us directly at{" "}
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="text-primary hover:underline font-medium"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                >
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="gap-2"
                  >
                    <CalendarDays className="size-4" />
                    Book Another Appointment
                  </Button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Quick info */}
                <div className="flex flex-wrap items-center gap-3 mb-8 p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <Clock className="size-5 text-primary shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-secondary">Office Hours:</span>{" "}
                    Monday – Saturday, 10:00 AM – 7:00 PM
                  </p>
                </div>

                <FormProvider {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormField name="name">
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Dr. Shaista" {...form.register("name")} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      </FormField>

                      <FormField name="phone">
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="+91 99066 50747"
                              {...form.register("phone")}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      </FormField>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormField name="email">
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@email.com"
                              {...form.register("email")}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      </FormField>

                      <FormField name="treatment">
                        <FormItem>
                          <FormLabel>Preferred Treatment</FormLabel>
                          <FormControl>
                            <Select
                              value={form.watch("treatment")}
                              onValueChange={(val: string | null) => val && form.setValue("treatment", val)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select a treatment" />
                              </SelectTrigger>
                              <SelectPopup>
                                {SERVICES.map((service) => (
                                  <SelectItem key={service.slug} value={service.title}>
                                    {service.title}
                                  </SelectItem>
                                ))}
                              </SelectPopup>
                            </Select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      </FormField>
                    </div>

                    <FormField name="preferredDate">
                      <FormItem>
                        <FormLabel>Preferred Date</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            min={minDate}
                            {...form.register("preferredDate")}
                          />
                        </FormControl>
                        <FormDescription>
                          We&apos;ll contact you to confirm the exact time slot.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    </FormField>

                    <FormField name="message">
                      <FormItem>
                        <FormLabel>Additional Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any specific concerns, allergies, or preferred time of day..."
                            className="min-h-[100px]"
                            {...form.register("message")}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    </FormField>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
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
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="size-4" />
                            Request Appointment
                          </>
                        )}
                      </Button>
                      <p className="text-xs text-muted-foreground text-center sm:text-left">
                        We&apos;ll confirm your booking within 24 hours.
                        <br />
                        For urgent appointments, please call{" "}
                        <a
                          href={`tel:${CLINIC_INFO.phone}`}
                          className="text-primary hover:underline font-medium"
                        >
                          {CLINIC_INFO.phone}
                        </a>
                      </p>
                    </div>
                  </form>
                </FormProvider>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
