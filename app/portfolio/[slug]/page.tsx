import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getPublicPortfolio } from "@/lib/api";
import { getCategoryStyle } from "@/lib/category-style";
import { getProductActionUrl, type Portfolio } from "@/lib/types";
import { cn } from "@/lib/utils";

async function PortfolioContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let portfolio: Portfolio | null = null;

  try {
    portfolio = await getPublicPortfolio(slug);
  } catch {
    portfolio = null;
  }

  if (!portfolio) {
    notFound();
  }

  const product = portfolio.product;
  const actionUrl = getProductActionUrl(product);
  const style = getCategoryStyle(product.category);
  const gallery = portfolio.gallery.length
    ? portfolio.gallery
    : product.image_url
      ? [product.image_url]
      : [];

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-slate-200/80">
          <div className={cn("absolute inset-0 bg-gradient-to-br opacity-28", style.gradient)} />
          <div className="absolute inset-0 bg-background/55" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
            <div className="space-y-5">
              <Button asChild variant="ghost" size="sm" className="px-0">
                <Link href="/">
                  <ArrowLeft />
                  Back to products
                </Link>
              </Button>
              <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1", style.chip)}>
                {product.category}
              </span>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                {portfolio.headline}
              </h1>
              {portfolio.tagline ? (
                <p className="text-lg text-cyan-800">{portfolio.tagline}</p>
              ) : null}
              <p className="max-w-2xl leading-7 text-muted-foreground">
                {portfolio.overview || product.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild className="cta-gradient hover:opacity-100">
                  <a href={actionUrl} target="_blank" rel="noreferrer">
                    {portfolio.cta_label}
                    <ArrowUpRight />
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-slate-200 bg-white/80">
                  <Link href="/">View all products</Link>
                </Button>
              </div>
            </div>
            <div className={cn("glass-panel relative aspect-[4/3] overflow-hidden rounded-[32px]", style.wash)}>
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              ) : (
                <div className={cn("relative flex h-full items-center justify-center bg-gradient-to-br", style.gradient)}>
                  <div className="absolute -top-10 -left-8 size-40 rounded-full bg-white/20 blur-2xl" />
                  <div className="absolute -right-10 -bottom-10 size-44 rounded-full bg-black/15 blur-2xl" />
                  <BrandLogo kind="stacked" className="relative h-28 drop-shadow-[0_12px_30px_rgba(0,0,0,0.28)]" />
                </div>
              )}
            </div>
          </div>
        </section>

        {portfolio.features.length ? (
          <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-amber-700 uppercase">
              Capabilities
            </p>
            <h2 className="mt-2 mb-6 text-3xl font-semibold tracking-tight">
              What this product delivers
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {portfolio.features.map((feature, index) => (
                <article key={feature.title} className="glass-panel rounded-[24px] p-5">
                  <div className="flex items-center gap-3">
                    <span className={cn("flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br text-sm font-semibold text-slate-950", style.gradient)}>
                      0{index + 1}
                    </span>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {gallery.length > 1 ? (
          <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6">
            <h2 className="mb-6 text-3xl font-semibold tracking-tight">Gallery</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {gallery.map((imageUrl) => (
                <div
                  key={imageUrl}
                  className="glass-panel relative aspect-[16/10] overflow-hidden rounded-[24px]"
                >
                  <Image
                    src={imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          <div className="glass-panel relative overflow-hidden rounded-[32px] px-6 py-10 sm:px-10">
            <div className={cn("absolute inset-0 bg-gradient-to-r opacity-20", style.gradient)} />
            <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
                  <Sparkles className="size-3.5" />
                  Ready to go further
                </p>
                <h2 className="text-3xl font-semibold tracking-tight">
                  Open {product.name} or talk with Apex Solution.
                </h2>
              </div>
              <Button asChild size="lg" className="cta-gradient hover:opacity-100">
                <a href={actionUrl} target="_blank" rel="noreferrer">
                  {portfolio.cta_label}
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export default function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-16">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-72 w-full rounded-[32px]" />
        </div>
      }
    >
      <PortfolioContent params={params} />
    </Suspense>
  );
}
