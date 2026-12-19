import { ProductsManager } from "@/components/admin/products-manager";

export default function AdminProductsPage() {
  return (
    <ProductsManager
      title="Products"
      description="Create, edit, and remove products. Public products appear on the portal home page."
    />
  );
}
