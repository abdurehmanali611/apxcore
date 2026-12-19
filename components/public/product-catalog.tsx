"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, LayoutTemplate, MessageCircle, Search, X } from "lucide-react";

import { Combobox } from "@/components/combobox";
import { CatalogIntro } from "@/components/public/catalog-intro";
import { SectorProductRow } from "@/components/public/sector-product-row";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PRODUCT_CATEGORIES, type Product } from "@/lib/types";
import { cn } from "@/lib/utils";

const guide = [
  {
    title: "Portfolio",
    copy: "Every public product has a page with the overview, capabilities, and next step.",
    icon: LayoutTemplate,
    tone: "bg-cyan-500/12 text-cyan-800 ring-cyan-300/40",
  },
  {
    title: "Link ready",
    copy: "When a project link is open, visitors can jump straight into the live product.",
    icon: ArrowUpRight,
    tone: "bg-emerald-500/12 text-emerald-800 ring-emerald-300/40",
  },
  {
    title: "Contact first",
    copy: "If a product is still being prepared, the portal sends visitors to Apex contact.",
    icon: MessageCircle,
    tone: "bg-amber-500/15 text-amber-800 ring-amber-300/40",
  },
] as const;

function isReady(product: Product) {
  return product.is_link_accessible && Boolean(product.project_link);
}

export function ProductCatalog({ products }: { products: Product[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const categories = useMemo(() => {
    const known = new Set<string>(PRODUCT_CATEGORIES);
    const extras = products
      .map((product) => product.category)
      .filter((item) => !known.has(item));
    return ["All", ...PRODUCT_CATEGORIES, ...Array.from(new Set(extras))];
  }, [products]);
  const term = query.trim().toLowerCase();
  const visible = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesQuery = !term
      || product.name.toLowerCase().includes(term)
      || product.description.toLowerCase().includes(term)
      || product.category.toLowerCase().includes(term);
    return matchesCategory && matchesQuery;
  });
  const sectorCount = new Set(products.map((product) => product.category)).size;
  const readyCount = products.filter(isReady).length;
  const grouped = new Map<string, Product[]>();
  for (const product of visible) {
    const list = grouped.get(product.category) ?? [];
    list.push(product);
    grouped.set(product.category, list);
  }
  const knownSectors = new Set<string>(PRODUCT_CATEGORIES);
  const sectorRows = [
    ...PRODUCT_CATEGORIES.filter((item) => grouped.has(item)),
    ...Array.from(grouped.keys()).filter((item) => !knownSectors.has(item)),
  ].map((sector) => ({
    sector,
    products: grouped.get(sector) ?? [],
  }));

  return (
    <div className="space-y-6">
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 sm:px-6">
        <CatalogIntro
          productCount={products.length}
          sectorCount={sectorCount}
          readyCount={readyCount}
        />

        <div className="glass-panel rounded-[28px] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-600 uppercase">
              Filter by sector
            </p>
            <p className="text-xs font-medium text-muted-foreground">
              Showing {visible.length} of {products.length}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="relative min-w-0 flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                aria-label="Search products"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search"
                className="h-11 rounded-2xl border-slate-200 bg-white/80 pr-10 pl-10"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-slate-100 hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              ) : null}
            </div>
            <div className="min-w-0 flex-1 sm:max-w-sm">
              <Combobox
                label="Sector"
                value={category}
                onChange={setCategory}
                options={categories.map((item) => ({
                  value: item,
                  label: item === "All" ? "All sectors" : item,
                }))}
                placeholder="Choose a sector"
                searchPlaceholder="Search sectors…"
                empty="No sector matches."
              />
            </div>
          </div>
        </div>
      </div>

      {sectorRows.length ? (
        <div className="space-y-10">
          {sectorRows.map((row) => (
            <SectorProductRow
              key={`${row.sector}-${row.products.map((product) => product.id).join("-")}`}
              sector={row.sector}
              products={row.products}
            />
          ))}
        </div>
      ) : (
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="glass-panel rounded-[28px] px-6 py-10 text-center">
            <p className="text-lg font-semibold">
              {term ? "No products match this search" : "No products in this sector yet"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {term
                ? "Try another name, or clear the search to see the catalog."
                : "Choose another sector, or view the full catalog."}
            </p>
            <Button
              type="button"
              className="cta-gradient mt-5 hover:opacity-100"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
            >
              View all products
            </Button>
          </div>
        </div>
      )}

      <div className="mx-auto grid w-full max-w-6xl gap-3 px-4 sm:px-6 md:grid-cols-3">
        {guide.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="glass-panel rounded-[24px] p-4">
              <div className="flex items-center gap-3">
                <span className={cn("flex size-9 items-center justify-center rounded-2xl ring-1", item.tone)}>
                  <Icon className="size-4" />
                </span>
                <p className="text-sm font-semibold">{item.title}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.copy}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
