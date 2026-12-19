"use client";

import type { ReactNode } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const tones = {
  edit: "bg-white/92 text-sky-700 ring-1 ring-white/80 shadow-[0_10px_24px_rgba(14,165,233,0.28)] hover:bg-sky-50 hover:text-sky-800",
  delete:
    "bg-gradient-to-br from-rose-500 to-orange-500 text-white ring-1 ring-white/35 shadow-[0_10px_24px_rgba(244,63,94,0.38)] hover:brightness-110",
  refine:
    "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-white ring-1 ring-white/35 shadow-[0_10px_24px_rgba(139,92,246,0.35)] hover:brightness-110",
  open: "bg-white/92 text-violet-700 ring-1 ring-white/80 shadow-[0_10px_24px_rgba(109,40,217,0.22)] hover:bg-violet-50 hover:text-violet-800",
} as const;

export function AdminIconAction({
  label,
  tone,
  href,
  onClick,
  children,
}: {
  label: string;
  tone: keyof typeof tones;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const className = cn(
    "size-9 rounded-full border-0 p-0 transition-transform hover:-translate-y-0.5",
    tones[tone],
  );

  const control = href ? (
    <Button asChild size="icon" className={className}>
      <Link href={href} target="_blank" rel="noreferrer" aria-label={label}>
        {children}
      </Link>
    </Button>
  ) : (
    <Button
      type="button"
      size="icon"
      className={className}
      aria-label={label}
      onClick={onClick}
    >
      {children}
    </Button>
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>{control}</TooltipTrigger>
      <TooltipContent
        side="bottom"
        sideOffset={8}
        className="rounded-full bg-slate-950 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-white shadow-lg"
      >
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
