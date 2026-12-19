"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { BrandLogo } from "@/components/brand/brand-logo";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { getAdminMe, getStoredAccessToken } from "@/lib/api";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getStoredAccessToken();
    if (!token) {
      router.replace("/Admin");
      return;
    }

    getAdminMe()
      .then(() => setReady(true))
      .catch(() => {
        router.replace("/Admin");
      });
  }, [router]);

  return (
    <>
      {!ready ? (
        <div className="flex min-h-screen items-center justify-center px-4">
          <div className="glass-panel flex flex-col items-center rounded-[32px] px-8 py-8 text-center">
            <BrandLogo kind="apxcore" className="mb-5 h-10" />
            <div className="session-ring mb-4 size-10 rounded-full border-2 border-cyan-300/40 border-t-cyan-600" />
            <p className="text-sm font-semibold">Opening the control room</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Checking your admin session...
            </p>
          </div>
        </div>
      ) : null}
      <div hidden={!ready}>
        <SidebarProvider>
          <AdminSidebar />
          <SidebarInset className="bg-transparent">
            <header className="mx-3 mt-3 flex h-16 items-center gap-3 rounded-[24px] border border-slate-200 bg-background/80 px-4 backdrop-blur-xl">
              <SidebarTrigger />
              <div>
                <p className="text-sm font-semibold">ApxCore product management</p>
                <p className="text-xs text-muted-foreground">Publish, protect, and present every Apex product.</p>
              </div>
            </header>
            <div className="flex-1 p-4 sm:p-6">{children}</div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </>
  );
}
