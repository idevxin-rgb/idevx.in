import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";

interface BrandLogoProps {
  className?: string;
  height?: number;
}

export function BrandLogo({ className = "", height = 42 }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src={BRAND_CONFIG.logoSrc}
        alt={BRAND_CONFIG.logoAlt}
        width={height}
        height={height}
        priority
        unoptimized
        className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl object-contain"
      />
    </span>
  );
}
