import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact iDevX",
  description:
    "Start a project with iDevX. Reach us at idevx.in@gmail.com or +91 9597308730.",
};

export default function ContactPage() {
  return (
    <div className="pt-12">
      <ContactSection />
    </div>
  );
}
