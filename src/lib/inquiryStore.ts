import fs from "node:fs/promises";
import path from "node:path";
import type { EnquiryDetails, NotificationResult } from "./notifications";

export interface DeliveryLogEntry {
  timestamp: string;
  channel: "email" | "whatsapp";
  status: NotificationResult["status"];
  detail?: string;
  providerMessageId?: string;
}

export interface StoredInquiry {
  details: EnquiryDetails;
  notifications: {
    email: NotificationResult;
    whatsapp: NotificationResult;
  };
  deliveryLogs: DeliveryLogEntry[];
  createdAtMs: number;
}

const memoryStore = new Map<string, StoredInquiry>();
const STORE_PATH = path.join("/tmp", "idevx-inquiries.json");

export async function saveInquiry(record: StoredInquiry): Promise<void> {
  memoryStore.set(record.details.inquiryId, record);

  try {
    const existingRaw = await fs.readFile(STORE_PATH, "utf8").catch(() => "{}");
    const parsed = JSON.parse(existingRaw) as Record<string, StoredInquiry>;
    parsed[record.details.inquiryId] = record;
    await fs.writeFile(STORE_PATH, JSON.stringify(parsed, null, 2), "utf8");
  } catch {
    // Non-fatal if /tmp persistence is unavailable
  }
}

export async function getInquiry(
  inquiryId: string
): Promise<StoredInquiry | null> {
  const inMem = memoryStore.get(inquiryId);
  if (inMem) return inMem;

  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Record<string, StoredInquiry>;
    return parsed[inquiryId] ?? null;
  } catch {
    return null;
  }
}
