import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="max-w-lg text-center space-y-6">
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-[#FF5A00]">
          Error 404
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="text-base text-[#A1A8B8]">
          The page you are looking for does not exist or has moved to a new
          route.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
