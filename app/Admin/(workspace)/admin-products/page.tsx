import { ProductsManager } from "@/components/admin/products-manager";

export default function AdminOnlyProductsPage() {
  return (
    <ProductsManager
      title="Admin Products"
      description="Products marked Admin only stay off the public catalog and are listed here."
      adminOnly
      showAdd={false}
      showActions={false}
    />
  );
}
