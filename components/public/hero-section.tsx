import { Sparkles } from "lucide-react";

import { HeroShowcase } from "@/components/public/hero-showcase";
import { Button } from "@/components/ui/button";
import { getCategoryStyle } from "@/lib/category-style";
import { CONTACT_URL, PRODUCT_CATEGORIES } from "@/lib/types";
import { cn } from "@/lib/utils";

const highlights = [
  ["Live catalog", "Public products in one place."],
  ["Portfolios", "A page for every public product."],
  ["Next step", "Open the project or contact Apex."],
] as const;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-[-8%] size-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute top-10 right-[-6%] size-80 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-64 rounded-full bg-cyan-200/30 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
      </div>
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <div className="min-w-0 space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-amber-800 uppercase">
            <Sparkles className="size-3.5" />
            Apex product portal
          </div>
          <div className="max-w-2xl space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Every Apex product,{" "}
              <span className="gradient-text">ready to explore.</span>
            </h1>
            <p className="text-base leading-7 text-muted-foreground sm:text-lg">
              Open a live portfolio, jump into the project, or contact Apex
              Solution when a product is still being prepared.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="cta-gradient hover:opacity-100">
              <a href="#products">Explore products</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-slate-200 bg-white/80">
              <a href={CONTACT_URL} target="_blank" rel="noreferrer">
                Start a conversation
              </a>
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {highlights.map(([title, copy], index) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200/80 bg-white/70 p-4"
              >
                <p
                  className={cn(
                    "text-xs font-semibold tracking-[0.18em] uppercase",
                    index === 0
                      ? "text-cyan-700"
                      : index === 1
                        ? "text-violet-700"
                        : "text-amber-700",
                  )}
                >
                  0{index + 1}
                </p>
                <p className="mt-2 text-sm font-semibold">{title}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{copy}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {PRODUCT_CATEGORIES.map((category) => {
              const style = getCategoryStyle(category);
              return (
                <span
                  key={category}
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
                    style.chip,
                  )}
                >
                  {category}
                </span>
              );
            })}
          </div>
        </div>
        <div className="min-w-0">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
