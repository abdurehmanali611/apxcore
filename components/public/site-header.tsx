import Link from "next/link";

import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import { CONTACT_URL } from "@/lib/types";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-background/75 backdrop-blur-2xl">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center">
          <BrandLogo kind="apxcore" className="h-9" priority />
        </Link>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/#products">Products</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <a href="https://www.apexsolutionhub.com" target="_blank" rel="noreferrer">
              Apex Solution
            </a>
          </Button>
          <Button asChild size="sm" className="cta-gradient hover:opacity-100">
            <a href={CONTACT_URL} target="_blank" rel="noreferrer">
              Contact
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
