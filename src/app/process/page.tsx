import type { Metadata } from "next";
import { InteractiveProcessTimeline } from "@/components/InteractiveProcessTimeline";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "iDevX five-stage engineering workflow: 01 Discover, 02 Strategize, 03 Design, 04 Develop, 05 Deploy.",
};

export default function ProcessPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl space-y-5 mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF6200] font-semibold">
            Our Process
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-[#0F172A]">
            Structured Delivery From{" "}
            <span className="text-idevx-gradient">Discovery to Launch.</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Select any stage below to explore how we take ideas from initial
            requirements to secure, production-deployed digital products.
          </p>
        </div>

        <InteractiveProcessTimeline />
      </div>
    </div>
  );
}
