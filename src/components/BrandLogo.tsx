import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";

interface BrandLogoProps {
  className?: string;
  height?: number;
}

export function BrandLogo({ className = "", height = 56 }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src={BRAND_CONFIG.logoSrc}
        alt={BRAND_CONFIG.logoAlt}
        width={height}
        height={height}
        priority
        unoptimized
        className="h-12 w-12 sm:h-14 sm:w-14 object-contain mix-blend-multiply"
      />
    </span>
  );
}
