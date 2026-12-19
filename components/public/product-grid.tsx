import { Boxes } from "lucide-react";

import { CatalogIntro } from "@/components/public/catalog-intro";
import { ProductCatalog } from "@/components/public/product-catalog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { getPublicProducts } from "@/lib/api";
import type { Product } from "@/lib/types";

export async function ProductGrid() {
  let products: Product[] | null = null;

  try {
    products = await getPublicProducts();
  } catch {
    products = null;
  }

  if (!products) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 sm:px-6">
        <CatalogIntro productCount={0} sectorCount={0} readyCount={0} />
        <Empty className="glass-panel border-slate-200">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Boxes />
            </EmptyMedia>
            <EmptyTitle>Catalog unavailable</EmptyTitle>
            <EmptyDescription>
              The product catalog could not be loaded. Please refresh in a moment.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 sm:px-6">
        <CatalogIntro productCount={0} sectorCount={0} readyCount={0} />
        <Empty className="glass-panel border-slate-200">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Boxes />
            </EmptyMedia>
            <EmptyTitle>Products are on the way</EmptyTitle>
            <EmptyDescription>
              Public Apex products will appear here as soon as they are published.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  return <ProductCatalog products={products} />;
}
