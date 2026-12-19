"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Link2, RefreshCw, Shield, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Combobox } from "@/components/combobox";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  captureProjectPageImage,
  isHttpUrl,
} from "@/lib/capture-project-page";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { PRODUCT_CATEGORIES, type Product, type ProductPayload } from "@/lib/types";
import { cn } from "@/lib/utils";

const emptyForm: ProductPayload = {
  name: "",
  description: "",
  category: "",
  image_url: "",
  is_admin_only: false,
  is_link_accessible: true,
  project_link: "",
};

export function ProductFormDialog({
  open,
  onOpenChange,
  product,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product | null;
  onSubmit: (payload: ProductPayload) => Promise<void>;
}) {
  const [form, setForm] = useState<ProductPayload>(() =>
    product
      ? {
          name: product.name,
          description: product.description,
          category: product.category,
          image_url: product.image_url,
          is_admin_only: product.is_admin_only,
          is_link_accessible: product.is_link_accessible,
          project_link: product.project_link,
        }
      : emptyForm,
  );
  const [uploading, setUploading] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [saving, setSaving] = useState(false);
  const categories = useMemo(() => [...PRODUCT_CATEGORIES], []);
  const editing = Boolean(product);
  const captureTimer = useRef<number | null>(null);
  const captureSeq = useRef(0);
  const manualImageLink = useRef<string | null>(
    product?.image_url ? product.project_link : null,
  );

  async function applyCapturedPage(link: string) {
    const seq = ++captureSeq.current;
    setCapturing(true);
    try {
      const url = await captureProjectPageImage(link);
      if (seq !== captureSeq.current || manualImageLink.current === link) {
        return url;
      }
      setForm((current) =>
        current.project_link === link ? { ...current, image_url: url } : current,
      );
      toast.success("Project page applied as the image");
      return url;
    } catch (error) {
      if (seq === captureSeq.current) {
        toast.error(
          error instanceof Error ? error.message : "Could not capture the project page",
        );
      }
      return "";
    } finally {
      if (seq === captureSeq.current) {
        setCapturing(false);
      }
    }
  }

  function scheduleCapture(link: string) {
    if (captureTimer.current) {
      window.clearTimeout(captureTimer.current);
    }
    if (!isHttpUrl(link) || manualImageLink.current === link) {
      return;
    }
    captureTimer.current = window.setTimeout(() => {
      void applyCapturedPage(link);
    }, 700);
  }

  async function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setUploading(true);
    try {
      const url = await uploadImageToCloudinary(file, { folder: "apxcore/products" });
      manualImageLink.current = form.project_link;
      captureSeq.current += 1;
      setCapturing(false);
      setForm((current) => ({ ...current, image_url: url }));
      toast.success("Image uploaded");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Image upload failed");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  function handleRemoveImage() {
    manualImageLink.current = form.project_link || null;
    captureSeq.current += 1;
    setCapturing(false);
    setForm((current) => ({ ...current, image_url: "" }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.category) {
      toast.error("Choose a category");
      return;
    }
    if (form.is_link_accessible && !form.project_link) {
      toast.error("Enter the project link");
      return;
    }
    setSaving(true);
    try {
      let imageUrl = form.image_url;
      if (
        !imageUrl &&
        form.is_link_accessible &&
        isHttpUrl(form.project_link) &&
        manualImageLink.current !== form.project_link
      ) {
        imageUrl = await applyCapturedPage(form.project_link);
      }
      await onSubmit({
        ...form,
        image_url: imageUrl,
        project_link: form.is_link_accessible ? form.project_link : "",
      });
      onOpenChange(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[calc(100dvh-1.5rem)] w-full flex-col gap-0 overflow-hidden border-0 bg-white p-0 shadow-[0_30px_80px_rgba(15,23,42,0.18)] sm:max-w-3xl">
        <div className="h-1.5 shrink-0 bg-gradient-to-r from-primary via-cyan-400 to-amber-300" />
        <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            <DialogHeader className="pr-10">
              <p className="text-xs font-semibold tracking-[0.18em] text-cyan-700 uppercase">
                {editing ? "Edit product" : "Add product"}
              </p>
              <DialogTitle className="text-2xl font-semibold tracking-tight">
                {editing ? product?.name : "Create a catalog product"}
              </DialogTitle>
              <DialogDescription>
                {editing
                  ? "Update the product details, sector, image, and access."
                  : "Publish a product for the public catalog or keep it admin-only."}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="product-name">Name</Label>
                  <Input
                    id="product-name"
                    value={form.name}
                    placeholder="Product name"
                    className="h-11 border-slate-200 bg-slate-50 px-4"
                    onChange={(event) =>
                      setForm((current) => ({ ...current, name: event.target.value }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="product-description">Description</Label>
                  <Textarea
                    id="product-description"
                    value={form.description}
                    placeholder="What this product helps people do"
                    className="min-h-28 border-slate-200 bg-slate-50 px-4 py-3"
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        description: event.target.value,
                      }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="product-category">Category</Label>
                  <Combobox
                    id="product-category"
                    label="Category"
                    value={form.category}
                    onChange={(category) =>
                      setForm((current) => ({
                        ...current,
                        category,
                      }))
                    }
                    options={categories.map((item) => ({ value: item, label: item }))}
                    placeholder="Select an ERP sector"
                    searchPlaceholder="Search sectors…"
                    empty="No sector found."
                    side="top"
                    collisionPadding={16}
                    listClassName="max-h-48"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-2 lg:min-h-full">
                <Label htmlFor="product-image">Image</Label>
                {form.image_url ? (
                  <div className="flex min-h-40 flex-1 flex-col gap-3 sm:min-h-52">
                    <div className="relative min-h-40 flex-1 overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50 sm:min-h-52">
                      <Image
                        src={form.image_url}
                        alt="Product preview"
                        fill
                        className="object-cover"
                        sizes="28rem"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="border-slate-200 bg-white"
                        disabled={uploading || capturing}
                        onClick={() => document.getElementById("product-image")?.click()}
                      >
                        <RefreshCw />
                        {capturing
                          ? "Capturing..."
                          : uploading
                            ? "Uploading..."
                            : "Replace"}
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        disabled={uploading || capturing}
                        onClick={handleRemoveImage}
                      >
                        <Trash2 />
                        Remove
                      </Button>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="product-image"
                    className={cn(
                      "relative flex min-h-40 flex-1 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[24px] border border-dashed border-slate-300 bg-slate-50 text-center transition hover:border-cyan-300 hover:bg-cyan-50/50 sm:min-h-52",
                      (uploading || capturing) && "pointer-events-none opacity-70",
                    )}
                  >
                    <span className="flex flex-col items-center gap-2 px-4">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-cyan-500/12 text-cyan-800 ring-1 ring-cyan-300/40">
                        <ImagePlus className="size-5" />
                      </span>
                      <span className="text-sm font-semibold">
                        {capturing
                          ? "Capturing the project page..."
                          : uploading
                            ? "Uploading..."
                            : "Upload product image"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Or enter a project link to use that opening page
                      </span>
                    </span>
                  </label>
                )}
                <Input
                  id="product-image"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleImageChange}
                  disabled={uploading || capturing}
                />
                <p className="text-xs leading-5 text-muted-foreground">
                  A project link uses the page that opens, including its navbar or login screen. You can replace that image after.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label className="flex items-start gap-3 rounded-[22px] border border-amber-200 bg-amber-50/80 p-4">
                <Checkbox
                  aria-label="Admin only"
                  checked={form.is_admin_only}
                  onCheckedChange={(checked) =>
                    setForm((current) => ({
                      ...current,
                      is_admin_only: checked === true,
                    }))
                  }
                />
                <span>
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Shield className="size-3.5 text-amber-700" />
                    Admin only
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                    Hidden from the public page and listed under Admin Products.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 rounded-[22px] border border-cyan-200 bg-cyan-50/80 p-4">
                <Checkbox
                  aria-label="Link accessible"
                  checked={form.is_link_accessible}
                  onCheckedChange={(checked) =>
                    setForm((current) => ({
                      ...current,
                      is_link_accessible: checked === true,
                    }))
                  }
                />
                <span>
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Link2 className="size-3.5 text-cyan-700" />
                    Link accessible
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                    If unchecked, the public product action opens the Apex contact page.
                  </span>
                </span>
              </label>
            </div>

            {form.is_link_accessible ? (
              <div className="mt-4 space-y-2">
                <Label htmlFor="project-link">Project link</Label>
                <Input
                  id="project-link"
                  type="url"
                  placeholder="https://"
                  className="h-11 border-slate-200 bg-slate-50 px-4"
                  value={form.project_link}
                  onChange={(event) => {
                    const projectLink = event.target.value;
                    if (manualImageLink.current && manualImageLink.current !== projectLink) {
                      manualImageLink.current = null;
                    }
                    setForm((current) => ({
                      ...current,
                      project_link: projectLink,
                    }));
                    scheduleCapture(projectLink);
                  }}
                  required
                />
              </div>
            ) : null}
          </div>

          <DialogFooter className="shrink-0 flex-row items-center justify-end border-t border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-7">
            <Button type="button" variant="outline" className="border-slate-200 bg-white" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving || uploading || capturing}
              className="cta-gradient hover:opacity-100"
            >
              {saving ? "Saving..." : editing ? "Save changes" : "Create product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
