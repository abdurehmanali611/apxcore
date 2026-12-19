import Link from "next/link";

import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <div className="glass-panel max-w-md rounded-[32px] px-8 py-10">
        <BrandLogo kind="apxcore" className="mx-auto mb-6 h-10" />
        <p className="text-xs font-semibold tracking-[0.22em] text-amber-700 uppercase">
          404
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This product portfolio is unavailable or the page does not exist.
        </p>
        <Button asChild className="cta-gradient mt-6 hover:opacity-100">
          <Link href="/">Back to products</Link>
        </Button>
      </div>
    </div>
  );
}
