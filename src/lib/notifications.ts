import { BRAND_CONFIG } from "@/config/brand";

export type NotificationStatus = "sent" | "failed" | "not_configured";

export interface EnquiryDetails {
  enquiryId: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  preferredContact: string;
  description: string;
}

export interface NotificationResult {
  status: NotificationStatus;
  detail?: string;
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
  const safeId = escapeHtml(data.enquiryId);

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>New Project Enquiry — iDevX</title></head>
<body style="margin:0;padding:24px;background-color:#080808;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#101522;border:1px solid rgba(255,255,255,0.12);border-radius:16px;overflow:hidden;">
    <tr>
      <td style="height:4px;background:linear-gradient(90deg,#FF5A00,#FF2E7E,#7500FF);"></td>
    </tr>
    <tr>
      <td style="padding:28px 32px;">
        <p style="margin:0 0 8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#FF5A00;font-family:monospace;">iDevX · Project Notification</p>
        <h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;color:#ffffff;">You Have Received a New Project Inquiry!</h1>
        <p style="margin:0 0 24px;font-size:14px;color:#A1A8B8;">Enquiry ID: <strong style="color:#ffffff;">${safeId}</strong> &bull; ${safeDate}</p>

        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#080808;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:18px 20px;margin-bottom:20px;">
          <tr><td style="padding:6px 0;font-size:13px;color:#A1A8B8;width:150px;">Customer Name</td><td style="padding:6px 0;font-size:14px;color:#ffffff;font-weight:600;">${safeName}</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#A1A8B8;">Customer Email</td><td style="padding:6px 0;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#FF5A00;text-decoration:none;">${safeEmail}</a></td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#A1A8B8;">Customer Phone</td><td style="padding:6px 0;font-size:14px;">${
            telHref
              ? `<a href="${telHref}" style="color:#FF5A00;text-decoration:none;">${safePhone}</a>`
              : `<span style="color:#A1A8B8;">${safePhone}</span>`
          }</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#A1A8B8;">Requested Service</td><td style="padding:6px 0;font-size:14px;color:#ffffff;">${safeService}</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#A1A8B8;">Project Budget</td><td style="padding:6px 0;font-size:14px;color:#ffffff;">${safeBudget}</td></tr>
          <tr><td style="padding:6px 0;font-size:13px;color:#A1A8B8;">Preferred Contact</td><td style="padding:6px 0;font-size:14px;color:#ffffff;">${safePreferred}</td></tr>
        </table>

        <div style="background-color:#080808;border:1px solid rgba(255,255,255,0.08);border-radius:12px;padding:18px 20px;">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#A1A8B8;font-family:monospace;">Project Description</p>
          <p style="margin:0;font-size:14px;line-height:1.6;color:#E5E7EB;">${safeDescription}</p>
        </div>

        <p style="margin:24px 0 0;font-size:12px;color:#6E7689;">Sent automatically from ${escapeHtml(BRAND_CONFIG.website)} &bull; ${escapeHtml(BRAND_CONFIG.tagline)}</p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildOwnerWhatsAppText(data: EnquiryDetails): string {
  return [
    "NEW PROJECT ENQUIRY — iDevX",
    "A new customer has submitted a project enquiry.",
    "",
    "CUSTOMER DETAILS",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    "",
    "PROJECT DETAILS",
    `Service: ${data.service}`,
    `Budget: ${data.budget}`,
    "Description:",
    data.description,
    "",
    `Preferred Contact: ${data.preferredContact}`,
    `Enquiry ID: ${data.enquiryId}`,
    `Submitted: ${data.submittedAt}`,
    "",
    "Please review and contact the customer.",
  ].join("\n");
}

export async function sendOwnerEmailNotification(
  data: EnquiryDetails
): Promise<NotificationResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.NOTIFICATION_EMAIL || BRAND_CONFIG.email;

  if (!apiKey) {
    return {
      status: "not_configured",
      detail: "RESEND_API_KEY is not configured in environment variables.",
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
        from: process.env.RESEND_FROM_EMAIL || "iDevX <onboarding@resend.dev>",
        to: [recipient],
        reply_to: data.email,
        subject: "NEW PROJECT ENQUIRY RECEIVED — iDevX",
        html: buildOwnerHtmlEmail(data),
        text: buildOwnerWhatsAppText(data),
      }),
    });

    if (!res.ok) {
      return {
        status: "failed",
        detail: `Email provider returned HTTP ${res.status}.`,
      };
    }

    return { status: "sent" };
  } catch {
    return {
      status: "failed",
      detail: "Network error while contacting email provider.",
    };
  }
}

export async function sendOwnerWhatsAppNotification(
  data: EnquiryDetails
): Promise<NotificationResult> {
  // Optional Group Relay Webhook (e.g., Whapi.Cloud / UltraMsg / n8n bridge)
  // because Meta's official WhatsApp Cloud API only supports 1-on-1 numbers, not groups.
  const groupWebhookUrl = process.env.WHATSAPP_GROUP_WEBHOOK_URL?.trim();
  const groupId = process.env.WHATSAPP_GROUP_ID?.trim();
  if (groupWebhookUrl) {
    try {
      const res = await fetch(groupWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.WHATSAPP_GROUP_WEBHOOK_TOKEN
            ? {
                Authorization: `Bearer ${process.env.WHATSAPP_GROUP_WEBHOOK_TOKEN}`,
              }
            : {}),
        },
        body: JSON.stringify({
          groupId: groupId || undefined,
          groupInviteUrl: "https://chat.whatsapp.com/EJ9OkW2ihXN9UCvn3F97Cn",
          message: buildOwnerWhatsAppText(data),
          enquiry: data,
        }),
      });
      if (res.ok) {
        return { status: "sent" };
      }
      return {
        status: "failed",
        detail: `WhatsApp group webhook returned HTTP ${res.status}.`,
      };
    } catch {
      return {
        status: "failed",
        detail: "Network error while contacting WhatsApp group webhook.",
      };
    }
  }

  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const ownerNumbersRaw =
    process.env.WHATSAPP_OWNER_NUMBERS ||
    process.env.WHATSAPP_OWNER_NUMBER ||
    "919597308730";
  const ownerNumbers = ownerNumbersRaw
    .split(",")
    .map((n) => n.replace(/[^\d]/g, ""))
    .filter(Boolean);

  if (!token || !phoneNumberId || ownerNumbers.length === 0) {
    return {
      status: "not_configured",
      detail:
        "WHATSAPP_ACCESS_TOKEN or WHATSAPP_PHONE_NUMBER_ID is not configured in environment variables.",
    };
  }

  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const templateLang = process.env.WHATSAPP_TEMPLATE_LANG?.trim() || "en";

  try {
    const results = await Promise.all(
      ownerNumbers.map(async (ownerNumber) => {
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
                      { type: "text", text: data.description.slice(0, 900) },
                      { type: "text", text: data.preferredContact },
                      { type: "text", text: data.enquiryId },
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

        const res = await fetch(
          `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );
        return res.ok ? null : `HTTP ${res.status}`;
      })
    );

    const failures = results.filter(Boolean);
    if (failures.length === ownerNumbers.length) {
      return {
        status: "failed",
        detail: `WhatsApp Cloud API returned ${failures[0]}.`,
      };
    }

    return { status: "sent" };
  } catch {
    return {
      status: "failed",
      detail: "Network error while contacting WhatsApp Cloud API.",
    };
  }
}
