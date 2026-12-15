import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";

interface BrandLogoProps {
  className?: string;
  height?: number;
}

export function BrandLogo({ className = "", height = 36 }: BrandLogoProps) {
  const width = Math.round(height * 4);
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src={BRAND_CONFIG.logoSrc}
        alt={BRAND_CONFIG.logoAlt}
        width={width}
        height={height}
        priority
        unoptimized
        className="h-8 w-auto sm:h-9 object-contain"
      />
    </span>
  );
}
