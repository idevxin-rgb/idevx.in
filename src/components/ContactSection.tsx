"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Globe,
  Phone,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { MagneticButton } from "./MagneticButton";

interface FormState {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  countryCode: "+91",
  phone: "",
  service: "Full-Stack Development",
  budget: "To Be Discussed",
  description: "",
};

const COUNTRY_CODES = [
  { label: "IN (+91)", value: "+91" },
  { label: "US (+1)", value: "+1" },
  { label: "UK (+44)", value: "+44" },
  { label: "AE (+971)", value: "+971" },
  { label: "SG (+65)", value: "+65" },
  { label: "AU (+61)", value: "+61" },
  { label: "CA (+1)", value: "+1 CA" },
  { label: "DE (+49)", value: "+49" },
  { label: "FR (+33)", value: "+33" },
  { label: "JP (+81)", value: "+81" },
  { label: "Other", value: "" },
];

const SERVICE_OPTIONS = [
  "Full-Stack Development",
  "AI & Digital Solutions",
  "End-to-End Product Engineering",
];

const BUDGET_OPTIONS = [
  "To Be Discussed",
  "Under $2,500",
  "$2,500 – $7,500",
  "$7,500 – $15,000",
  "$15,000+",
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sentViaBackend, setSentViaBackend] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.phone.trim() && form.phone.trim().length < 7) {
      next.phone = "Please enter a valid phone number or leave blank.";
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description =
        "Please describe your project idea (at least 15 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const formattedPhone = form.phone.trim()
      ? `${form.countryCode.replace(" CA", "")} ${form.phone.trim()}`.trim()
      : "";

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, phone: formattedPhone }),
      });
      setSentViaBackend(res.ok);
    } catch {
      setSentViaBackend(false);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const buildInquiryText = () =>
    [
      `Project Inquiry — ${BRAND_CONFIG.name}`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${
        form.phone.trim()
          ? `${form.countryCode.replace(" CA", "")} ${form.phone.trim()}`.trim()
          : "Not provided"
      }`,
      `Service Required: ${form.service}`,
      `Project Budget: ${form.budget}`,
      "",
      "Project Description:",
      form.description.trim(),
    ].join("\n");

  const mailtoHref = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    `[iDevX Inquiry] ${form.service} — ${form.name.trim()}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const inputClasses =
    "w-full rounded-xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#6E7689] focus:border-[#FF5A00] focus:outline-none transition-colors [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#080808] [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff]";

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-white/8 bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5A00]">
                Start a Conversation
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
                Have an Idea?{" "}
                <span className="text-idevx-gradient">Let&apos;s Build It.</span>
              </h2>
              <p className="mt-4 text-base text-[#A1A8B8] leading-relaxed">
                Share your goals, timeline, or technical challenge. We collaborate
                with teams ready to ship resilient web and AI-powered digital
                products.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101522] p-5 hover:border-[#FF5A00]/50 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#080808] border border-white/10 text-[#FF5A00]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E7689]">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-[#FF5A00] transition-colors">
                    {BRAND_CONFIG.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101522] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#080808] border border-white/10 text-[#FF2E7E]">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E7689]">
                    Website
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white">
                    {BRAND_CONFIG.website}
                  </p>
                </div>
              </div>

              <a
                href={`tel:${BRAND_CONFIG.phone.replace(/\s+/g, "")}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101522] p-5 hover:border-[#7500FF]/50 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#080808] border border-white/10 text-[#7500FF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E7689]">
                    Phone
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-[#FF5A00] transition-colors">
                    {BRAND_CONFIG.phone}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Project Enquiry Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#101522] p-6 sm:p-9"
          >
            {submitted ? (
              <div className="space-y-6 py-4">
                <div className="flex items-center gap-3 text-emerald-400">
                  <CheckCircle2 className="h-7 w-7 shrink-0" />
                  <h3 className="font-display text-2xl font-bold text-white">
                    {sentViaBackend ? "Inquiry Sent" : "Inquiry Prepared"}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#A1A8B8] leading-relaxed">
                  {sentViaBackend ? (
                    <>
                      Thank you! Your project inquiry has been delivered to{" "}
                      <a
                        href={`mailto:${BRAND_CONFIG.email}`}
                        className="text-white underline decoration-[#FF5A00]"
                      >
                        {BRAND_CONFIG.email}
                      </a>
                      .
                    </>
                  ) : (
                    <>
                      Your project brief is validated and ready. Because no
                      automated server email relay (
                      <code className="text-white/80">RESEND_API_KEY</code>) is
                      currently configured, click below to send your prepared
                      inquiry directly via your email client to{" "}
                      <a
                        href={`mailto:${BRAND_CONFIG.email}`}
                        className="text-white underline decoration-[#FF5A00]"
                      >
                        {BRAND_CONFIG.email}
                      </a>
                      , or copy the brief to your clipboard.
                    </>
                  )}
                </p>

                <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080808] p-4 font-mono text-xs text-[#A1A8B8] whitespace-pre-wrap break-words">
                  {buildInquiryText()}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-6 py-3 text-sm font-semibold text-white"
                  >
                    <span>Send via Email App</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#080808] px-5 py-3 text-sm font-medium text-white hover:border-[#FF5A00]/50 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_FORM);
                    }}
                    className="text-sm text-[#A1A8B8] hover:text-white px-3 py-2"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[#A1A8B8] mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Your full name"
                      className={inputClasses}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#FF5A00]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#A1A8B8] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className={inputClasses}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#FF5A00]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-mono uppercase tracking-wider text-[#A1A8B8] mb-2"
                    >
                      Phone
                    </label>
                    <div className="flex gap-2">
                      <select
                        aria-label="Country code"
                        value={form.countryCode}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            countryCode: e.target.value,
                          }))
                        }
                        className="w-[118px] shrink-0 rounded-xl border border-white/12 bg-[#080808] px-3 py-3 text-sm text-white focus:border-[#FF5A00] focus:outline-none transition-colors"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option
                            key={c.label}
                            value={c.value}
                            className="bg-[#080808]"
                          >
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="98XXX XXXXX"
                        className={inputClasses}
                        aria-invalid={Boolean(errors.phone)}
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#FF5A00]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-mono uppercase tracking-wider text-[#A1A8B8] mb-2"
                    >
                      Service Required
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, service: e.target.value }))
                      }
                      className={inputClasses}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080808]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-mono uppercase tracking-wider text-[#A1A8B8] mb-2"
                  >
                    Project Budget
                  </label>
                  <select
                    id="contact-budget"
                    value={form.budget}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, budget: e.target.value }))
                    }
                    className={inputClasses}
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#080808]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-xs font-mono uppercase tracking-wider text-[#A1A8B8] mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="contact-description"
                    rows={4}
                    value={form.description}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, description: e.target.value }))
                    }
                    placeholder="Tell us about your product goals, key features, and target timeline..."
                    className={inputClasses}
                    aria-invalid={Boolean(errors.description)}
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-[#FF5A00]">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6E7689]">
                    Direct inquiries also welcome at{" "}
                    <a
                      href={`mailto:${BRAND_CONFIG.email}`}
                      className="text-[#A1A8B8] hover:text-white underline"
                    >
                      {BRAND_CONFIG.email}
                    </a>
                  </p>
                  <MagneticButton
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-idevx-gradient px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(255,90,0,0.28)] hover:shadow-[0_10px_34px_rgba(117,0,255,0.4)] transition-shadow cursor-pointer"
                  >
                    <span>
                      {submitting ? "Submitting..." : "Submit Project Inquiry"}
                    </span>
                    <Send className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
