"use client";

import { useState, useRef, type FormEvent } from "react";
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
  MessageCircle,
  AlertTriangle,
  Clock,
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
  preferredContact: string;
  description: string;
  companyWebsite: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

type NotificationStatus = "sent" | "failed" | "not_configured";

interface SubmissionResponse {
  ok: boolean;
  enquiryId?: string;
  submittedAt?: string;
  error?: string;
  notifications?: {
    email: { status: NotificationStatus; detail?: string };
    whatsapp: { status: NotificationStatus; detail?: string };
  };
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  countryCode: "+91",
  phone: "",
  service: "Full-Stack Development",
  budget: "To Be Discussed",
  preferredContact: "Both",
  description: "",
  companyWebsite: "",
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

const CONTACT_PREFERENCE_OPTIONS = ["Both", "Email", "WhatsApp"];

function createIdempotencyKey() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function StatusPill({
  label,
  status,
  detail,
}: {
  label: string;
  status: NotificationStatus;
  detail?: string;
}) {
  const styles: Record<NotificationStatus, string> = {
    sent: "border-emerald-200 bg-emerald-50 text-emerald-700",
    failed: "border-red-200 bg-red-50 text-red-700",
    not_configured: "border-amber-200 bg-amber-50 text-amber-800",
  };

  const text: Record<NotificationStatus, string> = {
    sent: "Sent",
    failed: "Failed",
    not_configured: "Pending (Not Configured)",
  };

  return (
    <div
      className={`rounded-xl border px-4 py-3 ${styles[status]}`}
      title={detail}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider">
          {label}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
          {status === "sent" ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : status === "failed" ? (
            <AlertTriangle className="h-3.5 w-3.5" />
          ) : (
            <Clock className="h-3.5 w-3.5" />
          )}
          {text[status]}
        </span>
      </div>
      {detail && status !== "sent" && (
        <p className="mt-1.5 text-[11px] opacity-85">{detail}</p>
      )}
    </div>
  );
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const idempotencyRef = useRef<string>("");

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

  const formattedPhone = form.phone.trim()
    ? `${form.countryCode.replace(" CA", "")} ${form.phone.trim()}`.trim()
    : "";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setServerError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!idempotencyRef.current) {
      idempotencyRef.current = createIdempotencyKey();
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: formattedPhone,
          service: form.service,
          budget: form.budget,
          preferredContact: form.preferredContact,
          description: form.description,
          companyWebsite: form.companyWebsite,
          idempotencyKey: idempotencyRef.current,
        }),
      });
      const data = (await res.json()) as SubmissionResponse;
      if (!res.ok || !data.ok) {
        setServerError(data.error || "Unable to submit inquiry right now.");
      } else {
        setResult(data);
      }
    } catch {
      setServerError(
        "Network error while submitting. You can still send your inquiry manually below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildInquiryText = () =>
    [
      `Project Inquiry — ${BRAND_CONFIG.name}`,
      result?.enquiryId ? `Enquiry ID: ${result.enquiryId}` : "",
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${formattedPhone || "Not provided"}`,
      `Service Required: ${form.service}`,
      `Project Budget: ${form.budget}`,
      `Preferred Contact: ${form.preferredContact}`,
      "",
      "Project Description:",
      form.description.trim(),
    ]
      .filter(Boolean)
      .join("\n");

  const mailtoHref = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    `[iDevX Inquiry] ${form.service} — ${form.name.trim()}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  const ownerWhatsAppDigits = BRAND_CONFIG.phone.replace(/[^\d]/g, "");
  const whatsappHref = `https://wa.me/${ownerWhatsAppDigits}?text=${encodeURIComponent(
    buildInquiryText()
  )}`;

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
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#FF6200] focus:bg-white focus:outline-none transition-colors [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#f8fafc] [&:-webkit-autofill]:[-webkit-text-fill-color:#0f172a]";

  const emailStatus = result?.notifications?.email.status ?? "not_configured";
  const whatsappStatus =
    result?.notifications?.whatsapp.status ?? "not_configured";
  const anyUnconfigured =
    emailStatus === "not_configured" || whatsappStatus === "not_configured";

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-slate-200 bg-[#F8FAFC]"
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
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6200] font-semibold">
                Start a Conversation
              </p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#0F172A]">
                Have an Idea?{" "}
                <span className="text-idevx-gradient">Let&apos;s Build It.</span>
              </h1>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Share your goals, timeline, or technical challenge. We
                collaborate with teams ready to ship resilient web and
                AI-powered digital products.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${BRAND_CONFIG.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-[#FF6200]/50 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 border border-orange-200 text-[#FF6200]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#0F172A] group-hover:text-[#FF6200] transition-colors">
                    {BRAND_CONFIG.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-50 border border-pink-200 text-[#FF1A75]">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Website
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#0F172A]">
                    {BRAND_CONFIG.website}
                  </p>
                </div>
              </div>

              <a
                href={`tel:${BRAND_CONFIG.phone.replace(/\s+/g, "")}`}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-[#6D00FF]/50 transition-colors"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 border border-purple-200 text-[#6D00FF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Phone / WhatsApp
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#0F172A] group-hover:text-[#FF6200] transition-colors">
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
            className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm"
          >
            {result ? (
              <div className="space-y-6 py-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-500 mt-0.5" />
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                      Your Project Inquiry Has Been Submitted!
                    </h2>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      Enquiry ID: <span className="text-[#0F172A] font-semibold">{result.enquiryId}</span>{" "}
                      &bull; {result.submittedAt}
                    </p>
                  </div>
                </div>

                {/* Independent Owner Notification Statuses */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <StatusPill
                    label="Email Notification"
                    status={emailStatus}
                    detail={result.notifications?.email.detail}
                  />
                  <StatusPill
                    label="WhatsApp Notification"
                    status={whatsappStatus}
                    detail={result.notifications?.whatsapp.detail}
                  />
                </div>

                {anyUnconfigured && (
                  <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 leading-relaxed">
                    Automatic owner notifications require configuring{" "}
                    <code className="font-semibold">RESEND_API_KEY</code> and{" "}
                    <code className="font-semibold">WHATSAPP_ACCESS_TOKEN</code> /{" "}
                    <code className="font-semibold">WHATSAPP_PHONE_NUMBER_ID</code>{" "}
                    in Vercel Environment Variables. You can also send your
                    enquiry manually below:
                  </p>
                )}

                <pre className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-700 whitespace-pre-wrap break-words">
                  {buildInquiryText()}
                </pre>

                {/* Customer Manual Communication Options */}
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Send Manually via Your App
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-5 py-2.5 text-sm font-semibold text-white"
                    >
                      <span>Send via Email</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:border-[#FF6200]/50 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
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
                        setResult(null);
                        idempotencyRef.current = createIdempotencyKey();
                      }}
                      className="text-sm text-slate-500 hover:text-[#0F172A] px-3 py-2"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot spam trap */}
                <input
                  type="text"
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form.companyWebsite}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, companyWebsite: e.target.value }))
                  }
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-2"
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
                      <p className="mt-1.5 text-xs text-[#FF6200]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-2"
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
                      <p className="mt-1.5 text-xs text-[#FF6200]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-2"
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
                        className="w-[118px] shrink-0 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-3 text-sm text-[#0F172A] focus:border-[#FF6200] focus:bg-white focus:outline-none transition-colors"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option
                            key={c.label}
                            value={c.value}
                            className="bg-white text-[#0F172A]"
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
                      <p className="mt-1.5 text-xs text-[#FF6200]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-2"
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
                        <option key={opt} value={opt} className="bg-white text-[#0F172A]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-2"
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
                        <option key={opt} value={opt} className="bg-white text-[#0F172A]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-preference"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-2"
                    >
                      Preferred Contact Method
                    </label>
                    <select
                      id="contact-preference"
                      value={form.preferredContact}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          preferredContact: e.target.value,
                        }))
                      }
                      className={inputClasses}
                    >
                      {CONTACT_PREFERENCE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-white text-[#0F172A]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-2"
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
                    <p className="mt-1.5 text-xs text-[#FF6200]">
                      {errors.description}
                    </p>
                  )}
                </div>

                {serverError && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
                    {serverError}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Direct inquiries also welcome at{" "}
                    <a
                      href={`mailto:${BRAND_CONFIG.email}`}
                      className="text-slate-700 hover:text-[#FF6200] underline"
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
