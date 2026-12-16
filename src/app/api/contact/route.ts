import { NextResponse } from "next/server";
import { BRAND_CONFIG } from "@/config/brand";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  description?: string;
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

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const description = body.description?.trim() ?? "";

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || description.length < 15) {
    return NextResponse.json(
      { ok: false, error: "Please complete all required fields." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "No automated email relay (RESEND_API_KEY) is configured on the server yet.",
      },
      { status: 501 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL ?? "iDevX <onboarding@resend.dev>",
        to: [BRAND_CONFIG.email],
        reply_to: email,
        subject: `[iDevX Inquiry] ${body.service ?? "Project"} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${body.phone?.trim() || "Not provided"}`,
          `Service: ${body.service ?? "Not specified"}`,
          `Budget: ${body.budget ?? "Not specified"}`,
          "",
          description,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, configured: true, error: "Email provider rejected the request." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, configured: true });
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, error: "Failed to reach email service." },
      { status: 502 }
    );
  }
}
