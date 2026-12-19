import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { BrandLogo } from "@/components/brand/brand-logo";
import { getCategoryStyle } from "@/lib/category-style";
import { CONTACT_URL, PRODUCT_CATEGORIES } from "@/lib/types";
import { cn } from "@/lib/utils";

const portalLinks = [
  { href: "/", label: "Home" },
  { href: "/#products", label: "Live catalog" },
];

const companyLinks = [
  { href: "https://www.apexsolutionhub.com", label: "Apex Solution" },
  { href: CONTACT_URL, label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-slate-200/80">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-primary/0 via-amber-500/70 to-cyan-500/0" />
      <div className="absolute -top-24 left-[12%] size-56 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -right-10 bottom-0 size-64 rounded-full bg-amber-300/12 blur-3xl" />
      <div className="absolute right-[28%] -bottom-16 size-52 rounded-full bg-cyan-400/12 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl px-4 pt-14 pb-8 sm:px-6">
        <div className="glass-panel overflow-hidden rounded-[32px] p-6 sm:p-8">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.7fr_0.75fr_0.9fr]">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/" className="inline-flex">
                  <BrandLogo kind="apxcore" className="h-10" />
                </Link>
                <span className="hidden h-8 w-px bg-slate-200 sm:block" />
                <BrandLogo kind="apex" className="h-8" />
              </div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                The central portal for every Apex product. Browse the live catalog,
                open each portfolio, and start a conversation when a product is not
                yet link-ready.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Manage", "Plan", "Deliver"].map((label, index) => (
                  <span
                    key={label}
                    className={
                      index === 0
                        ? "rounded-full bg-cyan-500/12 px-3 py-1 text-xs font-semibold text-cyan-800 ring-1 ring-cyan-300/40"
                        : index === 1
                          ? "rounded-full bg-violet-500/12 px-3 py-1 text-xs font-semibold text-violet-800 ring-1 ring-violet-300/40"
                          : "rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-300/40"
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-cyan-700 uppercase">
                Portal
              </p>
              <div className="space-y-2 text-sm">
                {portalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block text-muted-foreground transition hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-violet-700 uppercase">
                Company
              </p>
              <div className="space-y-2 text-sm">
                {companyLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-muted-foreground transition hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.2em] text-amber-700 uppercase">
                Start a project
              </p>
              <p className="text-sm leading-6 text-muted-foreground">
                Tell Apex Solution what you want to build, launch, or refine.
              </p>
              <a
                href={CONTACT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-2xl bg-gradient-to-r from-primary via-cyan-400 to-amber-300 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_12px_30px_rgba(56,189,248,0.28)]"
              >
                Talk to Apex Solution
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-slate-200 pt-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan-700 uppercase">
              Sectors
            </p>
            <div className="flex flex-wrap gap-2">
              {PRODUCT_CATEGORIES.map((category) => {
                const style = getCategoryStyle(category);
                return (
                  <span
                    key={category}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1",
                      style.chip,
                    )}
                  >
                    {category}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Apex Solution. All rights reserved.</p>
            <p className="tracking-[0.16em] text-cyan-700 uppercase">
              ApxCore · Manage · Plan · Deliver
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
