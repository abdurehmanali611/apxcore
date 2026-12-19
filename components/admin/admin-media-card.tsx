import type { ReactNode } from "react";
import Image from "next/image";

import { BrandLogo } from "@/components/brand/brand-logo";
import { getCategoryStyle } from "@/lib/category-style";
import { cn } from "@/lib/utils";

export function AdminMediaCard({
  imageUrl,
  imageAlt,
  category,
  title,
  subtitle,
  description,
  meta,
  badges,
  actions,
  imageActions,
}: {
  imageUrl?: string;
  imageAlt: string;
  category: string;
  title: string;
  subtitle?: string;
  description: string;
  meta?: string;
  badges?: ReactNode;
  actions?: ReactNode;
  imageActions?: ReactNode;
}) {
  const style = getCategoryStyle(category);

  return (
    <article className={cn("glass-panel flex h-full flex-col overflow-hidden rounded-[28px]", style.wash)}>
      <div className="relative aspect-[16/10] overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className={cn("relative flex h-full items-center justify-center bg-gradient-to-br", style.gradient)}>
            <div className="absolute -top-8 -left-6 size-28 rounded-full bg-white/20 blur-2xl" />
            <BrandLogo kind="stacked" decorative className="relative h-16 drop-shadow-[0_10px_24px_rgba(0,0,0,0.28)]" />
          </div>
        )}
        <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          <span className={cn("max-w-full rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap shadow-sm ring-1", style.badge)}>
            {category}
          </span>
          {imageActions ? (
            <div className="flex shrink-0 items-center gap-1.5">{imageActions}</div>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {badges ? <div className="flex flex-wrap items-center gap-2">{badges}</div> : null}
        <div>
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>
        <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">{description}</p>
        {meta ? <p className="text-xs text-muted-foreground">{meta}</p> : null}
        {actions ? <div className="mt-auto flex flex-wrap items-center justify-center gap-2 pt-1">{actions}</div> : null}
      </div>
    </article>
  );
}
