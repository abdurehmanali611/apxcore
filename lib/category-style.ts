const CATEGORY_STYLES: Record<
  string,
  { chip: string; badge: string; glow: string; gradient: string; wash: string }
> = {
  Healthcare: {
    chip: "bg-rose-500/12 text-rose-700 ring-rose-300/50",
    badge: "bg-rose-600 text-white ring-white/45",
    glow: "from-rose-500/35 via-fuchsia-500/15 to-transparent",
    gradient: "from-rose-500 via-pink-500 to-orange-400",
    wash: "shadow-[0_24px_60px_rgba(244,63,94,0.18)]",
  },
  Education: {
    chip: "bg-sky-500/12 text-sky-700 ring-sky-300/50",
    badge: "bg-blue-600 text-white ring-white/45",
    glow: "from-sky-500/35 via-blue-500/15 to-transparent",
    gradient: "from-sky-400 via-blue-500 to-indigo-500",
    wash: "shadow-[0_24px_60px_rgba(14,165,233,0.18)]",
  },
  "Retail and POS": {
    chip: "bg-amber-500/12 text-amber-800 ring-amber-300/50",
    badge: "bg-orange-600 text-white ring-white/45",
    glow: "from-amber-500/35 via-orange-500/15 to-transparent",
    gradient: "from-amber-400 via-orange-500 to-rose-500",
    wash: "shadow-[0_24px_60px_rgba(245,158,11,0.18)]",
  },
  Hospitality: {
    chip: "bg-orange-500/12 text-orange-700 ring-orange-300/50",
    badge: "bg-orange-600 text-white ring-white/45",
    glow: "from-orange-500/35 via-amber-500/15 to-transparent",
    gradient: "from-orange-400 via-amber-400 to-yellow-300",
    wash: "shadow-[0_24px_60px_rgba(249,115,22,0.18)]",
  },
  Manufacturing: {
    chip: "bg-slate-500/12 text-slate-700 ring-slate-300/60",
    badge: "bg-cyan-700 text-white ring-white/45",
    glow: "from-slate-400/30 via-cyan-500/15 to-transparent",
    gradient: "from-slate-300 via-cyan-400 to-blue-500",
    wash: "shadow-[0_24px_60px_rgba(56,189,248,0.16)]",
  },
  Logistics: {
    chip: "bg-cyan-500/12 text-cyan-800 ring-cyan-300/50",
    badge: "bg-teal-600 text-white ring-white/45",
    glow: "from-cyan-500/35 via-teal-500/15 to-transparent",
    gradient: "from-cyan-400 via-teal-400 to-emerald-400",
    wash: "shadow-[0_24px_60px_rgba(34,211,238,0.18)]",
  },
  "Finance and Accounting": {
    chip: "bg-emerald-500/12 text-emerald-800 ring-emerald-300/50",
    badge: "bg-emerald-700 text-white ring-white/45",
    glow: "from-emerald-500/35 via-lime-500/15 to-transparent",
    gradient: "from-emerald-400 via-green-500 to-teal-400",
    wash: "shadow-[0_24px_60px_rgba(16,185,129,0.18)]",
  },
  "Human Resources": {
    chip: "bg-violet-500/12 text-violet-700 ring-violet-300/50",
    badge: "bg-violet-600 text-white ring-white/45",
    glow: "from-violet-500/35 via-purple-500/15 to-transparent",
    gradient: "from-violet-400 via-purple-500 to-fuchsia-400",
    wash: "shadow-[0_24px_60px_rgba(139,92,246,0.18)]",
  },
  "Real Estate": {
    chip: "bg-lime-500/12 text-lime-800 ring-lime-300/50",
    badge: "bg-emerald-700 text-white ring-white/45",
    glow: "from-lime-500/35 via-emerald-500/15 to-transparent",
    gradient: "from-lime-400 via-emerald-400 to-teal-500",
    wash: "shadow-[0_24px_60px_rgba(132,204,22,0.16)]",
  },
  Agriculture: {
    chip: "bg-green-500/12 text-green-800 ring-green-300/50",
    badge: "bg-green-700 text-white ring-white/45",
    glow: "from-green-500/35 via-lime-500/15 to-transparent",
    gradient: "from-green-400 via-lime-400 to-yellow-300",
    wash: "shadow-[0_24px_60px_rgba(34,197,94,0.16)]",
  },
  Pharmacy: {
    chip: "bg-teal-500/12 text-teal-800 ring-teal-300/50",
    badge: "bg-teal-700 text-white ring-white/45",
    glow: "from-teal-500/35 via-cyan-500/15 to-transparent",
    gradient: "from-teal-400 via-cyan-400 to-sky-400",
    wash: "shadow-[0_24px_60px_rgba(45,212,191,0.16)]",
  },
  Construction: {
    chip: "bg-yellow-500/15 text-yellow-800 ring-yellow-300/50",
    badge: "bg-amber-700 text-white ring-white/45",
    glow: "from-yellow-500/35 via-amber-500/15 to-transparent",
    gradient: "from-yellow-300 via-amber-400 to-orange-500",
    wash: "shadow-[0_24px_60px_rgba(234,179,8,0.16)]",
  },
  Government: {
    chip: "bg-indigo-500/12 text-indigo-700 ring-indigo-300/50",
    badge: "bg-indigo-600 text-white ring-white/45",
    glow: "from-indigo-500/35 via-blue-500/15 to-transparent",
    gradient: "from-indigo-400 via-blue-500 to-cyan-400",
    wash: "shadow-[0_24px_60px_rgba(99,102,241,0.18)]",
  },
  "General Business": {
    chip: "bg-blue-500/12 text-blue-700 ring-blue-300/50",
    badge: "bg-indigo-600 text-white ring-white/45",
    glow: "from-blue-500/35 via-indigo-500/15 to-transparent",
    gradient: "from-blue-400 via-indigo-500 to-violet-500",
    wash: "shadow-[0_24px_60px_rgba(59,130,246,0.18)]",
  },
};

const FALLBACK = {
  chip: "bg-primary/12 text-primary ring-primary/30",
  badge: "bg-blue-600 text-white ring-white/45",
  glow: "from-primary/35 via-cyan-500/15 to-transparent",
  gradient: "from-blue-400 via-cyan-400 to-amber-300",
  wash: "shadow-[0_24px_60px_rgba(56,189,248,0.16)]",
};

export function getCategoryStyle(category: string) {
  return CATEGORY_STYLES[category] ?? FALLBACK;
}
