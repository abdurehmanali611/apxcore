"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Boxes,
  Eye,
  EyeOff,
  FolderKanban,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getAdminMe,
  getStoredAccessToken,
  loginAdmin,
  storeAuthTokens,
} from "@/lib/api";
import { cn } from "@/lib/utils";

const rooms = [
  {
    title: "Products",
    copy: "Publish the public catalog and keep each product ready to open.",
    icon: Boxes,
    tone: "bg-cyan-500/12 text-cyan-800 ring-cyan-300/40",
  },
  {
    title: "Admin products",
    copy: "Keep internal tools behind the admin wall.",
    icon: Shield,
    tone: "bg-amber-500/15 text-amber-800 ring-amber-300/40",
  },
  {
    title: "Product portfolio",
    copy: "Shape the public page for every published product.",
    icon: FolderKanban,
    tone: "bg-violet-500/12 text-violet-800 ring-violet-300/40",
  },
] as const;

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, []);

  useEffect(() => {
    const token = getStoredAccessToken();
    if (!token) {
      return;
    }
    getAdminMe()
      .then(() => router.replace("/Admin/products"))
      .catch(() => undefined);
  }, [router]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    try {
      const tokens = await loginAdmin(username, password);
      storeAuthTokens(tokens.access, tokens.refresh);
      toast.success("Welcome back");
      router.replace("/Admin/products");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden px-4 py-6 sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-10 left-[-8%] size-72 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute top-16 right-[-6%] size-80 rounded-full bg-amber-200/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-64 rounded-full bg-cyan-200/30 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl items-center">
        <div className="glass-panel grid h-full max-h-full w-full overflow-hidden rounded-[36px] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative hidden h-full overflow-hidden bg-gradient-to-br from-cyan-50/90 via-white/40 to-amber-50/80 p-8 lg:flex lg:flex-col lg:justify-between xl:p-10">
            <div className="absolute -top-16 -left-10 size-52 rounded-full bg-cyan-300/30 blur-3xl" />
            <div className="absolute right-0 bottom-0 size-56 rounded-full bg-amber-300/25 blur-3xl" />
            <div className="relative space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <BrandLogo kind="apxcore" className="h-10" priority />
                <span className="h-8 w-px bg-slate-200" />
                <BrandLogo kind="apex" className="h-7" />
              </div>
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/15 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-cyan-800 uppercase">
                  <ShieldCheck className="size-3.5" />
                  Control room
                </div>
                <h1 className="max-w-xl text-3xl font-semibold tracking-tight xl:text-4xl">
                  Command the catalog from a{" "}
                  <span className="gradient-text">brighter control room.</span>
                </h1>
                <p className="max-w-md text-sm leading-6 text-muted-foreground xl:text-base xl:leading-7">
                  Sign in to publish products, shape portfolios, and keep internal
                  tools safely behind the admin wall.
                </p>
              </div>
            </div>

            <div className="relative mt-5 grid gap-2.5">
              {rooms.map((room) => {
                const Icon = room.icon;
                return (
                  <div
                    key={room.title}
                    className="flex gap-3 rounded-[20px] border border-white/80 bg-white/70 p-3"
                  >
                    <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-2xl ring-1", room.tone)}>
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{room.title}</p>
                      <p className="mt-0.5 text-sm leading-5 text-muted-foreground">{room.copy}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative flex h-full flex-col justify-center bg-slate-50/70 p-6 sm:p-8 lg:p-10">
            <div className="mx-auto w-full max-w-md rounded-[28px] border border-slate-200/90 bg-white p-5 shadow-[0_24px_50px_rgba(15,23,42,0.12)] sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-muted-foreground transition hover:text-foreground"
                >
                  <ArrowLeft className="size-4" />
                  Back to catalog
                </Link>
                <BrandLogo kind="apxcore" className="h-8 lg:hidden" priority />
              </div>

              <div className="mb-5 space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/12 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-cyan-800 uppercase">
                  <ShieldCheck className="size-3.5" />
                  Admin access
                </div>
                <h2 className="text-3xl font-semibold tracking-tight">Sign in</h2>
                <p className="text-sm leading-6 text-muted-foreground">
                  Use the Django superuser account to manage Apex products.
                </p>
              </div>

              <form className="space-y-4" onSubmit={onSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    autoComplete="username"
                    placeholder="Enter username"
                    className="h-11 border-slate-200 bg-slate-50 px-4"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter password"
                      className="h-11 border-slate-200 bg-slate-50 px-4 pr-12"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((current) => !current)}
                      className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-xl text-muted-foreground hover:bg-slate-100 hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>
                <Button
                  type="submit"
                  className="cta-gradient h-11 w-full hover:opacity-100"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Enter workspace"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
