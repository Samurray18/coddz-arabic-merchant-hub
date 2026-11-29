import type { ReactNode } from "react";
import { carrierLogoUrl } from "@/lib/coddz";

interface CarrierLogoProps {
  name: string;
  className?: string;
  alt?: string;
  fallback?: ReactNode;
}

/** Shows the carrier's logo when a matching asset exists. */
export function CarrierLogo({
  name,
  className = "max-h-full max-w-full object-contain",
  alt = `${name} logo`,
  fallback = null,
}: CarrierLogoProps) {
  const src = carrierLogoUrl(name);
  if (!src) return <>{fallback}</>;
  return <img src={src} alt={alt} className={className} />;
}
