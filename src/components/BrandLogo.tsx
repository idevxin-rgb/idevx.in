import Image from "next/image";
import { BRAND_CONFIG } from "@/config/brand";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center select-none shrink-0 ${className}`}>
      <Image
        src={BRAND_CONFIG.logoSrc}
        alt={BRAND_CONFIG.logoAlt}
        width={761}
        height={520}
        priority
        unoptimized
        className="w-[60px] sm:w-[74px] h-auto object-contain"
      />
    </span>
  );
}
