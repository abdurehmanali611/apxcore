import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LayoutTemplate } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { ProductCategoryBadge } from "@/components/public/product-category-badge";
import { Button } from "@/components/ui/button";
import { getCategoryStyle } from "@/lib/category-style";
import {
  getProductActionLabel,
  getProductActionUrl,
  type Product,
} from "@/lib/types";
import { cn } from "@/lib/utils";

function accessLabel(product: Product) {
  return product.is_link_accessible && product.project_link
    ? "Link ready"
    : "Contact first";
}

export function ProductCard({
  product,
  featured = false,
}: {
  product: Product;
  featured?: boolean;
}) {
  const actionUrl = getProductActionUrl(product);
  const actionLabel = getProductActionLabel(product);
  const style = getCategoryStyle(product.category);
  const ready = product.is_link_accessible && Boolean(product.project_link);

  return (
    <article
      className={cn(
        "group glass-panel relative flex h-full overflow-hidden rounded-[32px] transition duration-300 hover:-translate-y-1.5",
        style.wash,
        featured ? "flex-col lg:flex-row" : "flex-col",
      )}
    >
      <div
        data-product-visual=""
        className={cn(
          "relative overflow-hidden",
          featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[22rem] lg:w-[46%]" : "aspect-[16/10]",
        )}
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            data-product-image=""
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes={featured ? "100vw" : "(max-width: 768px) 100vw, 33vw"}
          />
        ) : (
          <div
            data-product-gradient=""
            className={cn("relative flex h-full min-h-56 items-center justify-center bg-gradient-to-br", style.gradient)}
          >
            <div className="absolute -top-10 -left-8 size-36 rounded-full bg-white/25 blur-2xl" />
            <div className="absolute -right-8 -bottom-10 size-40 rounded-full bg-black/10 blur-2xl" />
            <div className="absolute inset-6 rounded-[28px] border border-white/25" />
            <BrandLogo
              kind="stacked"
              decorative
              className={cn("relative drop-shadow-[0_12px_30px_rgba(15,23,42,0.18)]", featured ? "h-28" : "h-20")}
            />
          </div>
        )}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <ProductCategoryBadge
            key={`${product.id}-${product.image_url}`}
            category={product.category}
            fromImage={Boolean(product.image_url)}
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/55 via-slate-950/15 to-transparent px-4 pt-12 pb-4">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
            Public portfolio
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            Open the product page
          </p>
        </div>
      </div>
      <div className={cn("relative flex flex-1 flex-col gap-5 p-6", featured && "lg:justify-center lg:p-8")}>
        <div className="flex flex-wrap items-center gap-2">
          {featured ? (
            <span className="rounded-full bg-cyan-500/12 px-3 py-1 text-xs font-semibold text-cyan-800 ring-1 ring-cyan-300/40">
              Featured
            </span>
          ) : null}
          <span
            className={cn(
              "rounded-full px-3 py-1 text-xs font-semibold ring-1",
              ready
                ? "bg-emerald-500/12 text-emerald-800 ring-emerald-300/40"
                : "bg-amber-500/15 text-amber-800 ring-amber-300/40",
            )}
          >
            {accessLabel(product)}
          </span>
        </div>
        <div className="space-y-2">
          <h3 className={cn("font-semibold tracking-tight", featured ? "text-3xl sm:text-4xl" : "text-xl")}>
            {product.name}
          </h3>
          <p className={cn("text-sm leading-6 text-muted-foreground", featured ? "max-w-xl text-base leading-7" : "line-clamp-3")}>
            {product.description}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white/70 px-3 py-2">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">Sector</p>
            <p className="mt-1 text-sm font-semibold">{product.category}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white/70 px-3 py-2">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">Access</p>
            <p className="mt-1 text-sm font-semibold">{ready ? "Live link" : "Apex contact"}</p>
          </div>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">
          {ready
            ? "This product opens directly from its live project link."
            : "This product is not link-ready yet, so visitors go to Apex contact."}
        </p>
        <div className={cn("flex flex-col gap-2 sm:flex-row", featured ? "lg:mt-1" : "mt-auto")}>
          <Button asChild className="cta-gradient w-full hover:opacity-100 sm:flex-1">
            <Link href={`/portfolio/${product.slug}`}>
              <LayoutTemplate />
              View portfolio
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full border-slate-200 bg-white/80 sm:flex-1">
            <a href={actionUrl} target="_blank" rel="noreferrer">
              {actionLabel}
              <ArrowUpRight />
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
