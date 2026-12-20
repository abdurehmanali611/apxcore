"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { ProductCard } from "@/components/public/product-card";
import { Button } from "@/components/ui/button";
import { getCategoryStyle } from "@/lib/category-style";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SectorProductRow({
  sector,
  products,
}: {
  sector: string;
  products: Product[];
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const style = getCategoryStyle(sector);
  const canScroll = products.length > 1;

  const scrollToIndex = (nextIndex: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) {
      return;
    }

    const clamped = Math.max(0, Math.min(products.length - 1, nextIndex));
    scroller.scrollTo({
      left: clamped * scroller.clientWidth,
      behavior: "smooth",
    });
    setIndex(clamped);
  };

  return (
    <section aria-label={`${sector} products`} className="space-y-3">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.18em] text-slate-500 uppercase">
            Sector
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-semibold tracking-tight">{sector}</h3>
            <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold ring-1", style.chip)}>
              {products.length} {products.length === 1 ? "product" : "products"}
            </span>
          </div>
        </div>
        {canScroll ? (
          <div className="flex items-center gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              {index + 1} / {products.length}
            </p>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-9 rounded-full border-slate-200 bg-white/80"
              aria-label={`Previous ${sector} product`}
              disabled={index === 0}
              onClick={() => scrollToIndex(index - 1)}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-9 rounded-full border-slate-200 bg-white/80"
              aria-label={`Next ${sector} product`}
              disabled={index === products.length - 1}
              onClick={() => scrollToIndex(index + 1)}
            >
              <ChevronRight />
            </Button>
          </div>
        ) : null}
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden scroll-smooth scrollbar-none overscroll-x-contain py-2"
          onScroll={(event) => {
            const scroller = event.currentTarget;
            if (!scroller.clientWidth) {
              return;
            }
            setIndex(Math.round(scroller.scrollLeft / scroller.clientWidth));
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-full min-w-full shrink-0 snap-start"
            >
              <ProductCard product={product} featured />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
