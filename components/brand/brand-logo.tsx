import Image from "next/image";

import { cn } from "@/lib/utils";

const logos = {
  apxcore: {
    src: "/assets/apxcore-clear.png",
    alt: "apxcore",
    width: 1411,
    height: 343,
  },
  apex: {
    src: "/assets/apex-logo-primary.png",
    alt: "Apex Solution",
    width: 320,
    height: 80,
  },
  stacked: {
    src: "/assets/apex-logo-stacked.png",
    alt: "Apex Solution",
    width: 160,
    height: 110,
  },
} as const;

export function BrandLogo({
  kind,
  className,
  priority = false,
  decorative = false,
}: {
  kind: keyof typeof logos;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const logo = logos[kind];

  return (
    <Image
      src={logo.src}
      alt={decorative ? "" : logo.alt}
      width={logo.width}
      height={logo.height}
      sizes={kind === "apxcore" ? "220px" : "160px"}
      className={cn("w-auto object-contain", className)}
      priority={priority}
    />
  );
}
