"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Pencil } from "lucide-react";
import { toast } from "sonner";

import { AdminIconAction } from "@/components/admin/admin-icon-action";
import { AdminMediaCard } from "@/components/admin/admin-media-card";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { getAdminPortfolios, updateAdminPortfolio } from "@/lib/api";
import { getCategoryStyle } from "@/lib/category-style";
import type { Portfolio, PortfolioFeature } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PortfolioManager() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Portfolio | null>(null);
  const [headline, setHeadline] = useState("");
  const [tagline, setTagline] = useState("");
  const [overview, setOverview] = useState("");
  const [ctaLabel, setCtaLabel] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [saving, setSaving] = useState(false);

  const loadPortfolios = useCallback(async () => {
    try {
      setPortfolios(await getAdminPortfolios());
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not load portfolios",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    getAdminPortfolios()
      .then((data) => {
        if (active) {
          setPortfolios(data);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          toast.error(
            error instanceof Error ? error.message : "Could not load portfolios",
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
  }, []);

  function openEditor(portfolio: Portfolio) {
    setEditing(portfolio);
    setHeadline(portfolio.headline);
    setTagline(portfolio.tagline);
    setOverview(portfolio.overview);
    setCtaLabel(portfolio.cta_label);
    setFeaturesText(
      portfolio.features
        .map((feature) => `${feature.title} | ${feature.description}`)
        .join("\n"),
    );
  }

  async function savePortfolio() {
    if (!editing) {
      return;
    }
    if (!headline.trim()) {
      toast.error("Enter a headline");
      return;
    }
    if (!ctaLabel.trim()) {
      toast.error("Enter the button label");
      return;
    }
    const features: PortfolioFeature[] = featuresText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [title, ...rest] = line.split("|");
        return {
          title: title.trim(),
          description: rest.join("|").trim(),
        };
      });

    setSaving(true);
    try {
      await updateAdminPortfolio(editing.id, {
        headline,
        tagline,
        overview,
        features,
        gallery: editing.gallery,
        cta_label: ctaLabel,
      });
      toast.success("Portfolio updated");
      setEditing(null);
      setLoading(true);
      await loadPortfolios();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not update portfolio",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel relative overflow-hidden rounded-[28px] p-6">
        <div className="absolute -top-16 right-8 size-40 rounded-full bg-violet-400/20 blur-3xl" />
        <p className="relative text-xs font-semibold tracking-[0.22em] text-violet-700 uppercase">
          Public storytelling
        </p>
        <h1 className="relative mt-2 text-3xl font-semibold tracking-tight">Product Portfolio</h1>
        <p className="relative mt-2 max-w-2xl text-sm text-muted-foreground">
          Each public product gets a starter page. Refine the copy here, then preview
          the live portfolio.
        </p>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-64 rounded-[28px]" />
          <Skeleton className="h-64 rounded-[28px]" />
        </div>
      ) : portfolios.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {portfolios.map((portfolio) => (
            <AdminMediaCard
              key={portfolio.id}
              imageUrl={portfolio.product.image_url}
              imageAlt={portfolio.product.name}
              category={portfolio.product.category}
              title={portfolio.headline}
              subtitle={portfolio.product.name}
              description={portfolio.overview || portfolio.product.description}
              imageActions={
                <>
                  <AdminIconAction
                    label={`Refine ${portfolio.product.name}`}
                    tone="refine"
                    onClick={() => openEditor(portfolio)}
                  >
                    <Pencil />
                  </AdminIconAction>
                  <AdminIconAction
                    label={`Open live page for ${portfolio.product.name}`}
                    tone="open"
                    href={`/portfolio/${portfolio.product.slug}`}
                  >
                    <ArrowUpRight />
                  </AdminIconAction>
                </>
              }
            />
          ))}
        </div>
      ) : (
        <Empty className="glass-panel border-slate-200">
          <EmptyHeader>
            <EmptyTitle>No public portfolios yet</EmptyTitle>
            <EmptyDescription>
              Create a public product and its starter portfolio page will appear here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="flex max-h-[calc(100dvh-1.5rem)] w-full flex-col gap-0 overflow-hidden border-0 bg-white p-0 shadow-[0_30px_80px_rgba(15,23,42,0.18)] sm:max-w-3xl">
          <div className="h-1.5 shrink-0 bg-gradient-to-r from-violet-500 via-cyan-400 to-amber-300" />
          <form
            className="flex min-h-0 flex-1 flex-col"
            onSubmit={(event) => {
              event.preventDefault();
              void savePortfolio();
            }}
          >
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <DialogHeader className="pr-10">
                <p className="text-xs font-semibold tracking-[0.18em] text-violet-700 uppercase">
                  Refine portfolio
                </p>
                <DialogTitle className="text-2xl font-semibold tracking-tight">
                  {editing?.product.name ?? "Portfolio page"}
                </DialogTitle>
                <DialogDescription>
                  Update the public page copy, features, and button label.
                </DialogDescription>
              </DialogHeader>

              <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="headline">Headline</Label>
                    <Input
                      id="headline"
                      value={headline}
                      placeholder="Portfolio headline"
                      className="h-11 border-slate-200 bg-slate-50 px-4"
                      onChange={(event) => setHeadline(event.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                      id="tagline"
                      value={tagline}
                      placeholder="Short line under the headline"
                      className="h-11 border-slate-200 bg-slate-50 px-4"
                      onChange={(event) => setTagline(event.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="overview">Overview</Label>
                    <Textarea
                      id="overview"
                      value={overview}
                      placeholder="What visitors should know about this product"
                      className="min-h-36 border-slate-200 bg-slate-50 px-4 py-3"
                      onChange={(event) => setOverview(event.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-50">
                    <div className="relative h-36">
                      {editing?.product.image_url ? (
                        <Image
                          src={editing.product.image_url}
                          alt={editing.product.name}
                          fill
                          className="object-cover"
                          sizes="28rem"
                        />
                      ) : (
                        <div
                          className={cn(
                            "relative flex h-full items-center justify-center bg-gradient-to-br",
                            getCategoryStyle(editing?.product.category ?? "").gradient,
                          )}
                        >
                          <BrandLogo
                            kind="stacked"
                            decorative
                            className="relative h-14 drop-shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
                          />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1 px-4 py-3">
                      <p className="text-sm font-semibold">{editing?.product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {editing?.product.category}
                        {" · "}
                        {editing?.product.is_link_accessible
                          ? "Button opens the project link"
                          : "Button opens the Apex contact page"}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="features">Features</Label>
                    <Textarea
                      id="features"
                      placeholder="Feature title | Short description"
                      className="min-h-32 border-slate-200 bg-slate-50 px-4 py-3"
                      value={featuresText}
                      onChange={(event) => setFeaturesText(event.target.value)}
                    />
                    <p className="text-xs leading-5 text-muted-foreground">
                      One feature per line: title | description
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cta">Button label</Label>
                    <Input
                      id="cta"
                      value={ctaLabel}
                      placeholder="Contact Apex"
                      className="h-11 border-slate-200 bg-slate-50 px-4"
                      onChange={(event) => setCtaLabel(event.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter className="shrink-0 flex-row items-center justify-end border-t border-slate-200 bg-slate-50/80 px-5 py-4 sm:px-7">
              <Button
                type="button"
                variant="outline"
                className="border-slate-200 bg-white"
                onClick={() => setEditing(null)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="cta-gradient hover:opacity-100"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save portfolio"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
