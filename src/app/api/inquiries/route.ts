import { NextResponse } from "next/server";
import crypto from "node:crypto";
import {
  sendOwnerEmailNotification,
  sendOwnerWhatsAppNotification,
  type EnquiryDetails,
  type NotificationResult,
} from "@/lib/notifications";
import { saveInquiry } from "@/lib/inquiryStore";

interface InquiryPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  preferredContact?: string;
  description?: string;
  consent?: boolean;
  idempotencyKey?: string;
  companyWebsite?: string; // Honeypot field
}

interface CachedSubmission {
  timestamp: number;
  response: {
    ok: true;
    inquiryId: string;
    submittedAt: string;
    notifications: {
      email: NotificationResult;
      whatsapp: NotificationResult;
    };
    duplicate: boolean;
  };
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const recentSubmissions = new Map<string, CachedSubmission>();

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 6;
const DEDUPE_WINDOW_MS = 5 * 60 * 1000;

function sanitizeText(value: string | undefined, maxLen = 2000): string {
  if (!value) return "";
  return value.replace(/\0/g, "").trim().slice(0, maxLen);
}

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function generateInquiryId(): string {
  const timePart = Date.now().toString(36).toUpperCase().slice(-5);
  const randPart = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `IDVX-${timePart}-${randPart}`;
}

export async function POST(req: Request) {
  let body: InquiryPayload;
  try {
    body = (await req.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot spam trap
  if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  // Rate limiting
  const ip = getClientIp(req);
  const now = Date.now();
  const rl = rateLimitMap.get(ip);
  if (rl && now < rl.resetAt) {
    if (rl.count >= RATE_LIMIT_MAX) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many inquiries submitted recently. Please wait a few minutes.",
        },
        { status: 429 }
      );
    }
    rl.count += 1;
  } else {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 160);
  const phone = sanitizeText(body.phone, 40);
  const service = sanitizeText(body.service, 100) || "Full-Stack Development";
  const budget = sanitizeText(body.budget, 60) || "To Be Discussed";
  const preferredContact = sanitizeText(body.preferredContact, 30) || "Both";
  const description = sanitizeText(body.description, 4000);
  const consent = Boolean(body.consent);

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    description.length < 15 ||
    !consent
  ) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please complete all required fields and accept the contact consent checkbox.",
      },
      { status: 400 }
    );
  }

  // Duplicate submission guard
  const dedupeKey =
    body.idempotencyKey?.trim() ||
    `${email.toLowerCase()}::${description.toLowerCase()}`;
  const existing = recentSubmissions.get(dedupeKey);
  if (existing && now - existing.timestamp < DEDUPE_WINDOW_MS) {
    return NextResponse.json({
      ...existing.response,
      duplicate: true,
    });
  }

  const inquiryId = generateInquiryId();
  const submittedAt = `${new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  })} IST`;

  const details: EnquiryDetails = {
    inquiryId,
    submittedAt,
    name,
    email,
    phone,
    service,
    budget,
    preferredContact,
    description,
    consent,
  };

  // Save inquiry before dispatching notifications
  await saveInquiry({
    details,
    notifications: {
      email: { status: "pending" },
      whatsapp: { status: "pending" },
    },
    deliveryLogs: [],
    createdAtMs: now,
  });

  // Independent dispatch: one failure never cancels the other
  const [emailSettled, whatsappSettled] = await Promise.allSettled([
    sendOwnerEmailNotification(details),
    sendOwnerWhatsAppNotification(details),
  ]);

  const emailResult: NotificationResult =
    emailSettled.status === "fulfilled"
      ? emailSettled.value
      : { status: "failed", detail: "Unexpected email dispatch error." };

  const whatsappResult: NotificationResult =
    whatsappSettled.status === "fulfilled"
      ? whatsappSettled.value
      : { status: "failed", detail: "Unexpected WhatsApp dispatch error." };

  const logTime = new Date().toISOString();
  await saveInquiry({
    details,
    notifications: {
      email: emailResult,
      whatsapp: whatsappResult,
    },
    deliveryLogs: [
      {
        timestamp: logTime,
        channel: "email",
        status: emailResult.status,
        detail: emailResult.detail,
        providerMessageId: emailResult.providerMessageId,
      },
      {
        timestamp: logTime,
        channel: "whatsapp",
        status: whatsappResult.status,
        detail: whatsappResult.detail,
        providerMessageId: whatsappResult.providerMessageId,
      },
    ],
    createdAtMs: now,
  });

  console.info("[iDevX] Inquiry processed", {
    inquiryId,
    emailStatus: emailResult.status,
    whatsappStatus: whatsappResult.status,
  });

  const responsePayload = {
    ok: true as const,
    inquiryId,
    submittedAt,
    notifications: {
      email: emailResult,
      whatsapp: whatsappResult,
    },
    duplicate: false,
  };

  recentSubmissions.set(dedupeKey, {
    timestamp: now,
    response: responsePayload,
  });

  return NextResponse.json(responsePayload);
}
