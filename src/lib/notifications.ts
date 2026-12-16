import { BRAND_CONFIG } from "@/config/brand";

export type NotificationStatus = "sent" | "failed" | "pending";

export interface EnquiryDetails {
  inquiryId: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  preferredContact: string;
  description: string;
  consent: boolean;
}

export interface NotificationResult {
  status: NotificationStatus;
  detail?: string;
  providerMessageId?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildOwnerHtmlEmail(data: EnquiryDetails): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone || "Not provided");
  const telHref = data.phone ? `tel:${data.phone.replace(/\s+/g, "")}` : "";
  const safeService = escapeHtml(data.service);
  const safeBudget = escapeHtml(data.budget);
  const safePreferred = escapeHtml(data.preferredContact);
  const safeDescription = escapeHtml(data.description).replace(/\n/g, "<br />");
  const safeDate = escapeHtml(data.submittedAt);
  const safeId = escapeHtml(data.inquiryId);

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>New Project Inquiry Received — iDevX</title></head>
<body style="margin:0;padding:24px;background-color:#F8FAFC;color:#0F172A;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="height:4px;background:linear-gradient(90deg,#FF6200,#FF1A75,#6D00FF);"></td>
    </tr>
    <tr>
      <td style="padding:28px 32px;">
        <p style="margin:0 0 8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#FF6200;font-family:monospace;font-weight:700;">iDevX · Automated Project Notification</p>
        <h1 style="margin:0 0 10px;font-size:24px;line-height:1.25;color:#0F172A;">You Have Received a New Project Inquiry!</h1>
        <p style="margin:0 0 24px;font-size:14px;color:#475569;">Inquiry ID: <strong style="color:#0F172A;">${safeId}</strong> &bull; ${safeDate}</p>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:18px 20px;margin-bottom:20px;">
          <tr><td style="padding:6px 0;font-size:13px;color:#64748B;width:155px;">Customer Name</td><td style="padding:6px 0;font-size:14px;color:#0F172A;font-weight:600;">${safeName}</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#64748B;">Customer Email</td><td style="padding:6px 0;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#FF6200;text-decoration:none;font-weight:600;">${safeEmail}</a></td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#64748B;">Customer Phone</td><td style="padding:6px 0;font-size:14px;">${
            telHref
              ? `<a href="${telHref}" style="color:#FF6200;text-decoration:none;font-weight:600;">${safePhone}</a>`
              : `<span style="color:#475569;">${safePhone}</span>`
          }</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#64748B;">Selected Service</td><td style="padding:6px 0;font-size:14px;color:#0F172A;">${safeService}</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#64748B;">Project Budget</td><td style="padding:6px 0;font-size:14px;color:#0F172A;">${safeBudget}</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#64748B;">Preferred Contact</td><td style="padding:6px 0;font-size:14px;color:#0F172A;">${safePreferred}</td></tr>
        </table>

        <div style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:18px 20px;">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#64748B;font-family:monospace;">Project Description</p>
          <p style="margin:0;font-size:14px;line-height:1.65;color:#1E293B;">${safeDescription}</p>
        </div>

        <p style="margin:24px 0 0;font-size:12px;color:#64748B;">Automated notification from ${escapeHtml(BRAND_CONFIG.website)} &bull; ${escapeHtml(BRAND_CONFIG.tagline)}</p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildOwnerWhatsAppText(data: EnquiryDetails): string {
  return [
    "🚀 NEW PROJECT INQUIRY — iDevX",
    "A new customer has submitted a project request!",
    "",
    "CUSTOMER DETAILS",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    "",
    "PROJECT DETAILS",
    `Service: ${data.service}`,
    `Budget: ${data.budget}`,
    `Contact Preference: ${data.preferredContact}`,
    "",
    "PROJECT DESCRIPTION:",
    data.description,
    "",
    `INQUIRY ID: ${data.inquiryId}`,
    "Please contact the customer regarding the project.",
    "— iDevX Notification System",
  ].join("\n");
}

export async function sendOwnerEmailNotification(
  data: EnquiryDetails
): Promise<NotificationResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient =
    process.env.NOTIFICATION_EMAIL?.trim() || BRAND_CONFIG.email;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "iDevX <onboarding@resend.dev>";

  if (!apiKey) {
    return {
      status: "pending",
      detail: "RESEND_API_KEY is not configured in Vercel Environment Variables.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: data.email,
        subject: "New Project Inquiry — iDevX",
        html: buildOwnerHtmlEmail(data),
        text: buildOwnerWhatsAppText(data),
      }),
    });

    if (!res.ok) {
      console.error("[iDevX] Email notification failed", {
        inquiryId: data.inquiryId,
        status: res.status,
      });
      return {
        status: "failed",
        detail: `Resend API rejected request (HTTP ${res.status}).`,
      };
    }

    const resData = (await res.json().catch(() => ({}))) as { id?: string };
    return { status: "sent", providerMessageId: resData.id };
  } catch {
    console.error("[iDevX] Email notification network error", {
      inquiryId: data.inquiryId,
    });
    return {
      status: "failed",
      detail: "Network error while contacting Resend API.",
    };
  }
}

export async function sendOwnerWhatsAppNotification(
  data: EnquiryDetails
): Promise<NotificationResult> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const apiVersion = process.env.WHATSAPP_API_VERSION?.trim() || "v21.0";
  const ownerNumber = (
    process.env.WHATSAPP_ADMIN_TO ||
    process.env.OWNER_WHATSAPP_NUMBER ||
    process.env.WHATSAPP_OWNER_NUMBER ||
    "919597308730"
  ).replace(/[^\d]/g, "");

  if (!token || !phoneNumberId || !ownerNumber) {
    return {
      status: "pending",
      detail:
        "WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID, or WHATSAPP_ADMIN_TO is not configured in Vercel Environment Variables.",
    };
  }

  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG?.trim() || "en";

  const payload = templateName
    ? {
        messaging_product: "whatsapp",
        to: ownerNumber,
        type: "template",
        template: {
          name: templateName,
          language: { code: templateLang },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: data.name },
                { type: "text", text: data.email },
                { type: "text", text: data.phone || "Not provided" },
                { type: "text", text: data.service },
                { type: "text", text: data.budget },
                { type: "text", text: data.preferredContact },
                { type: "text", text: data.description.slice(0, 900) },
                { type: "text", text: data.inquiryId },
                { type: "text", text: data.submittedAt },
              ],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: ownerNumber,
        type: "text",
        text: {
          preview_url: false,
          body: buildOwnerWhatsAppText(data),
        },
      };

  try {
    const res = await fetch(
      `https://graph.facebook.com/${encodeURIComponent(apiVersion)}/${encodeURIComponent(phoneNumberId)}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      const errBody = (await res.json().catch(() => ({}))) as {
        error?: { message?: string; code?: number };
      };
      const metaMsg = errBody.error?.message;
      console.error("[iDevX] WhatsApp notification failed", {
        inquiryId: data.inquiryId,
        status: res.status,
        code: errBody.error?.code,
      });
      return {
        status: "failed",
        detail: metaMsg
          ? `WhatsApp Cloud API (HTTP ${res.status}): ${metaMsg}`
          : `WhatsApp Cloud API rejected request (HTTP ${res.status}).`,
      };
    }

    const okBody = (await res.json().catch(() => ({}))) as {
      messages?: Array<{ id?: string }>;
    };
    return {
      status: "sent",
      providerMessageId: okBody.messages?.[0]?.id,
    };
  } catch {
    console.error("[iDevX] WhatsApp notification network error", {
      inquiryId: data.inquiryId,
    });
    return {
      status: "failed",
      detail: "Network error while contacting WhatsApp Cloud API.",
    };
  }
}
