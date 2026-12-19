"use client";

import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { AdminIconAction } from "@/components/admin/admin-icon-action";
import { AdminMediaCard } from "@/components/admin/admin-media-card";
import { DeleteProductDialog } from "@/components/admin/delete-product-dialog";
import { ProductFormDialog } from "@/components/admin/product-form-dialog";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import {
  createAdminProduct,
  deleteAdminProduct,
  getAdminProducts,
  updateAdminProduct,
} from "@/lib/api";
import type { Product, ProductPayload } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductsManager({
  title,
  description,
  adminOnly,
  showAdd = true,
  showActions = true,
}: {
  title: string;
  description: string;
  adminOnly?: boolean;
  showAdd?: boolean;
  showActions?: boolean;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const loadProducts = useCallback(async () => {
    try {
      const data = await getAdminProducts(adminOnly);
      setProducts(data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load products");
    } finally {
      setLoading(false);
    }
  }, [adminOnly]);

  useEffect(() => {
    let active = true;

    getAdminProducts(adminOnly)
      .then((data) => {
        if (active) {
          setProducts(data);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          toast.error(
            error instanceof Error ? error.message : "Could not load products",
          );
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [adminOnly]);

  async function handleSave(payload: ProductPayload) {
    if (editing) {
      await updateAdminProduct(editing.id, payload);
      toast.success("Product updated");
    } else {
      await createAdminProduct(payload);
      toast.success("Product created");
    }
    setEditing(null);
    setLoading(true);
    await loadProducts();
  }

  async function handleDelete() {
    if (!deleting) {
      return;
    }
    try {
      await deleteAdminProduct(deleting.id);
      toast.success("Product deleted");
      setDeleting(null);
      setLoading(true);
      await loadProducts();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete product");
    }
  }

  const publicCount = products.filter((product) => !product.is_admin_only).length;
  const adminCount = products.filter((product) => product.is_admin_only).length;

  return (
    <div className="space-y-6">
      <div className="glass-panel relative overflow-hidden rounded-[28px] p-6">
        <div className="absolute -top-16 right-0 size-40 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -bottom-16 left-10 size-40 rounded-full bg-amber-300/10 blur-3xl" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-cyan-700 uppercase">
              Catalog workspace
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
          </div>
          {showAdd ? (
            <Button
              className="cta-gradient hover:opacity-100"
              onClick={() => {
                setEditing(null);
                setFormOpen(true);
              }}
            >
              <Plus />
              Add Project
            </Button>
          ) : null}
        </div>
        <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-cyan-400/10 px-4 py-3 ring-1 ring-cyan-300/20">
            <p className="text-xs text-cyan-800">Visible here</p>
            <p className="text-2xl font-semibold">{products.length}</p>
          </div>
          <div className="rounded-2xl bg-emerald-400/10 px-4 py-3 ring-1 ring-emerald-300/20">
            <p className="text-xs text-emerald-800">Public</p>
            <p className="text-2xl font-semibold">{publicCount}</p>
          </div>
          <div className="rounded-2xl bg-amber-400/10 px-4 py-3 ring-1 ring-amber-300/20">
            <p className="text-xs text-amber-800">Admin only</p>
            <p className="text-2xl font-semibold">{adminCount}</p>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-72 rounded-[28px]" />
          <Skeleton className="h-72 rounded-[28px]" />
        </div>
      ) : products.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <AdminMediaCard
              key={product.id}
              imageUrl={product.image_url}
              imageAlt={product.name}
              category={product.category}
              title={product.name}
              description={product.description}
              meta={product.is_link_accessible ? "Opens the project link" : "Sends visitors to Apex contact"}
              badges={
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold ring-1",
                    product.is_admin_only
                      ? "bg-amber-500/15 text-amber-800 ring-amber-300/40"
                      : "bg-emerald-500/12 text-emerald-800 ring-emerald-300/40",
                  )}
                >
                  {product.is_admin_only ? "Admin only" : "Public"}
                </span>
              }
              imageActions={
                showActions ? (
                  <>
                    <AdminIconAction
                      label={`Edit ${product.name}`}
                      tone="edit"
                      onClick={() => {
                        setEditing(product);
                        setFormOpen(true);
                      }}
                    >
                      <Pencil />
                    </AdminIconAction>
                    <AdminIconAction
                      label={`Delete ${product.name}`}
                      tone="delete"
                      onClick={() => setDeleting(product)}
                    >
                      <Trash2 />
                    </AdminIconAction>
                  </>
                ) : null
              }
            />
          ))}
        </div>
      ) : (
        <Empty className="glass-panel border-slate-200">
          <EmptyHeader>
            <EmptyTitle>No products yet</EmptyTitle>
            <EmptyDescription>
              {showActions
                ? "Create a product to start filling this workspace."
                : "Admin-only products will appear here once they are marked Admin only."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      {showActions ? (
        <>
          <ProductFormDialog
            key={`${formOpen ? "open" : "closed"}-${editing?.id ?? "new"}`}
            open={formOpen}
            onOpenChange={(open) => {
              setFormOpen(open);
              if (!open) {
                setEditing(null);
              }
            }}
            product={editing}
            onSubmit={handleSave}
          />
          <DeleteProductDialog
            open={Boolean(deleting)}
            onOpenChange={(open) => {
              if (!open) {
                setDeleting(null);
              }
            }}
            productName={deleting?.name}
            onConfirm={handleDelete}
          />
        </>
      ) : null}
    </div>
  );
}
