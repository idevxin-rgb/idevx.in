import { NextResponse } from "next/server";
import crypto from "node:crypto";
import {
  sendOwnerEmailNotification,
  sendOwnerWhatsAppNotification,
  type EnquiryDetails,
  type NotificationResult,
} from "@/lib/notifications";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  preferredContact?: string;
  description?: string;
  idempotencyKey?: string;
  companyWebsite?: string; // Honeypot field
}

interface CachedSubmission {
  timestamp: number;
  response: {
    ok: true;
    enquiryId: string;
    submittedAt: string;
    notifications: {
      email: NotificationResult;
      whatsapp: NotificationResult;
    };
    duplicate: boolean;
  };
}

// In-memory guards (per-instance) for rate limiting and duplicate prevention
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const recentSubmissions = new Map<string, CachedSubmission>();

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 6;
const DEDUPE_WINDOW_MS = 5 * 60 * 1000;

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function generateEnquiryId(): string {
  const timePart = Date.now().toString(36).toUpperCase().slice(-5);
  const randPart = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `IDVX-${timePart}-${randPart}`;
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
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
          error: "Too many inquiries submitted recently. Please wait a few minutes.",
        },
        { status: 429 }
      );
    }
    rl.count += 1;
  } else {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const service = body.service?.trim() || "Full-Stack Development";
  const budget = body.budget?.trim() || "To Be Discussed";
  const preferredContact = body.preferredContact?.trim() || "Both";
  const description = body.description?.trim() ?? "";

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    description.length < 15
  ) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields accurately." },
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

  const enquiryId = generateEnquiryId();
  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const details: EnquiryDetails = {
    enquiryId,
    submittedAt: `${submittedAt} IST`,
    name,
    email,
    phone,
    service,
    budget,
    preferredContact,
    description,
  };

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

  const responsePayload = {
    ok: true as const,
    enquiryId,
    submittedAt: details.submittedAt,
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
