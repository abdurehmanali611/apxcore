export function CatalogIntro({
  productCount,
  sectorCount,
  readyCount,
}: {
  productCount: number;
  sectorCount: number;
  readyCount: number;
}) {
  const stats = [
    {
      label: "Public products",
      value: String(productCount),
      tone: "text-cyan-700",
    },
    {
      label: "Sectors live",
      value: String(sectorCount),
      tone: "text-violet-700",
    },
    {
      label: "Ready to open",
      value: String(readyCount),
      tone: "text-amber-700",
    },
  ];

  return (
    <div className="glass-panel relative overflow-hidden rounded-[32px] px-5 py-6 sm:px-8 sm:py-8">
      <div className="absolute -top-16 right-0 size-44 rounded-full bg-cyan-300/25 blur-3xl" />
      <div className="absolute -bottom-16 left-8 size-40 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-[0.22em] text-cyan-700 uppercase">
            Live catalog
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Products
          </h2>
          <p className="text-sm leading-6 text-muted-foreground sm:text-base">
            Browse published Apex products, open each portfolio, and jump into the
            live project or Apex contact.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-white/75 px-3 py-3 sm:min-w-32 sm:px-4"
            >
              <p className={`text-2xl font-semibold tracking-tight ${stat.tone}`}>
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] leading-4 font-semibold text-slate-600 sm:text-xs sm:whitespace-nowrap">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
