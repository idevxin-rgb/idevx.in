import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";

interface BrandLogoProps {
  className?: string;
  height?: number;
}

export function BrandLogo({ className = "", height = 40 }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-white px-2.5 py-1 shadow-sm select-none ${className}`}
    >
      <Image
        src={BRAND_CONFIG.logoSrc}
        alt={BRAND_CONFIG.logoAlt}
        width={height}
        height={height}
        priority
        unoptimized
        className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
      />
    </span>
  );
}
