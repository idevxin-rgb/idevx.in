import { NextResponse } from "next/server";
import {
  sendOwnerEmailNotification,
  sendOwnerWhatsAppNotification,
} from "@/lib/notifications";
import { getInquiry, saveInquiry } from "@/lib/inquiryStore";

interface RetryPayload {
  inquiryId?: string;
}

export async function POST(req: Request) {
  let body: RetryPayload;
  try {
    body = (await req.json()) as RetryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const inquiryId = body.inquiryId?.trim();
  if (!inquiryId) {
    return NextResponse.json(
      { ok: false, error: "Missing inquiryId." },
      { status: 400 }
    );
  }

  const record = await getInquiry(inquiryId);
  if (!record) {
    return NextResponse.json(
      {
        ok: false,
        error: "Stored inquiry record not found on this server instance.",
      },
      { status: 404 }
    );
  }

  // Only retry channels that are NOT already "sent"
  const emailPromise =
    record.notifications.email.status === "sent"
      ? Promise.resolve(record.notifications.email)
      : sendOwnerEmailNotification(record.details);

  const whatsappPromise =
    record.notifications.whatsapp.status === "sent"
      ? Promise.resolve(record.notifications.whatsapp)
      : sendOwnerWhatsAppNotification(record.details);

  const [emailResult, whatsappResult] = await Promise.all([
    emailPromise,
    whatsappPromise,
  ]);

  const retryTime = new Date().toISOString();
  const nextLogs = [...(record.deliveryLogs ?? [])];
  if (record.notifications.email.status !== "sent") {
    nextLogs.push({
      timestamp: retryTime,
      channel: "email",
      status: emailResult.status,
      detail: emailResult.detail,
      providerMessageId: emailResult.providerMessageId,
    });
  }
  if (record.notifications.whatsapp.status !== "sent") {
    nextLogs.push({
      timestamp: retryTime,
      channel: "whatsapp",
      status: whatsappResult.status,
      detail: whatsappResult.detail,
      providerMessageId: whatsappResult.providerMessageId,
    });
  }

  record.notifications = {
    email: emailResult,
    whatsapp: whatsappResult,
  };
  record.deliveryLogs = nextLogs;
  await saveInquiry(record);

  return NextResponse.json({
    ok: true,
    inquiryId: record.details.inquiryId,
    submittedAt: record.details.submittedAt,
    notifications: record.notifications,
  });
}
