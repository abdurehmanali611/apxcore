import { Suspense } from "react";

import { CustomSystemSection } from "@/components/public/custom-system-section";
import { HeroSection } from "@/components/public/hero-section";
import { ProductGrid } from "@/components/public/product-grid";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <section id="products" className="relative scroll-mt-24 overflow-x-clip overflow-y-visible">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-10 left-[-6%] size-64 rounded-full bg-cyan-300/20 blur-3xl" />
            <div className="absolute right-[-4%] bottom-16 size-72 rounded-full bg-amber-200/25 blur-3xl" />
            <div className="absolute top-1/3 left-1/2 size-56 -translate-x-1/2 rounded-full bg-rose-200/15 blur-3xl" />
          </div>
          <div className="relative w-full py-14">
            <Suspense
              fallback={
                <div className="space-y-6">
                  <Skeleton className="h-44 rounded-[32px]" />
                  <Skeleton className="h-24 rounded-[28px]" />
                  <Skeleton className="h-[24rem] rounded-[32px]" />
                </div>
              }
            >
              <ProductGrid />
            </Suspense>
          </div>
        </section>
        <CustomSystemSection />
      </main>
      <SiteFooter />
    </>
  );
}
