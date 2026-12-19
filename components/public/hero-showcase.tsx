import { ArrowUpRight } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/lib/types";

export function HeroShowcase() {
  return (
    <article className="glass-panel overflow-hidden rounded-[32px] shadow-[0_24px_60px_rgba(37,99,235,0.14)]">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white/85 px-4 py-3">
        <span className="size-2.5 rounded-full bg-rose-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <div className="ml-2 min-w-0 flex-1 truncate rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          www.apexsolutionhub.com
        </div>
      </div>
      <a
        href={SITE_URL}
        target="_blank"
        rel="noreferrer"
        className="relative block aspect-[16/11] overflow-hidden bg-slate-950"
        aria-label="Open the Apex Solution official website"
      >
        <iframe
          src={SITE_URL}
          title="Apex Solution official website"
          className="pointer-events-none absolute top-0 left-0 h-[250%] w-[250%] origin-top-left scale-[0.4] border-0"
          tabIndex={-1}
        />
      </a>
      <div className="space-y-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-cyan-500/12 px-3 py-1 text-xs font-semibold text-cyan-800 ring-1 ring-cyan-300/40">
            Official website
          </span>
          <BrandLogo kind="apex" className="h-6" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">Apex Solution</h2>
          <p className="text-sm leading-6 text-muted-foreground">
            Ethiopia&apos;s AI-first technology company. Visit the official site
            for services, projects, and consultations.
          </p>
        </div>
        <Button asChild className="cta-gradient w-full hover:opacity-100">
          <a href={SITE_URL} target="_blank" rel="noreferrer">
            Visit official website
            <ArrowUpRight />
          </a>
        </Button>
      </div>
    </article>
  );
}
