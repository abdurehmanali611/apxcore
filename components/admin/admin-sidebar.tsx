"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Boxes, FolderKanban, LogOut, Shield } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import { clearAuthTokens } from "@/lib/api";
import { cn } from "@/lib/utils";

const items = [
  {
    href: "/Admin/products",
    label: "Products",
    icon: Boxes,
    well: "bg-cyan-500/12 text-cyan-700",
    active: "from-cyan-400/25 to-sky-400/10",
  },
  {
    href: "/Admin/admin-products",
    label: "Admin Products",
    icon: Shield,
    well: "bg-amber-500/15 text-amber-700",
    active: "from-amber-400/25 to-orange-400/10",
  },
  {
    href: "/Admin/portfolio",
    label: "Product Portfolio",
    icon: FolderKanban,
    well: "bg-violet-500/12 text-violet-700",
    active: "from-violet-400/25 to-fuchsia-400/10",
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();

  function closeMobile() {
    if (isMobile) {
      setOpenMobile(false);
    }
  }

  function signOut() {
    closeMobile();
    clearAuthTokens();
    router.replace("/Admin");
  }

  return (
    <Sidebar
      variant="floating"
      className="border-0 [&_[data-sidebar=sidebar]]:rounded-[28px] [&_[data-sidebar=sidebar]]:bg-sidebar/90 [&_[data-sidebar=sidebar]]:shadow-[0_24px_60px_rgba(37,99,235,0.12)] [&_[data-sidebar=sidebar]]:ring-1 [&_[data-sidebar=sidebar]]:ring-slate-200"
    >
      <SidebarHeader className="px-3 py-4">
        <BrandLogo kind="apxcore" className="h-9" />
        <p className="px-1 pt-3 text-[11px] font-semibold tracking-[0.22em] text-cyan-700 uppercase">
          Control room
        </p>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = pathname === item.href;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.label}
                      className={cn(
                        "h-11 rounded-2xl",
                        active && `bg-gradient-to-r ${item.active}`,
                      )}
                    >
                      <Link href={item.href} onClick={closeMobile}>
                        <span className={cn("flex size-7 items-center justify-center rounded-xl", item.well)}>
                          <item.icon className="size-4" />
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="gap-3 border-t border-slate-200/80 p-3">
        <div className="rounded-2xl bg-gradient-to-r from-amber-50 to-cyan-50 px-3 py-2.5 ring-1 ring-amber-200/70 group-data-[collapsible=icon]:hidden">
          <p className="text-xs font-semibold text-amber-800">Signed in</p>
          <p className="text-[11px] text-muted-foreground">Apex product workspace</p>
        </div>
        <Button
          variant="outline"
          aria-label="Sign out"
          className="h-11 w-full justify-start gap-3 rounded-2xl border-rose-200/80 bg-white px-2.5 text-sm font-semibold text-rose-700 shadow-[0_10px_24px_rgba(244,63,94,0.08)] hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800 group-data-[collapsible=icon]:size-11 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
          onClick={signOut}
        >
          <span className="flex size-7 items-center justify-center rounded-xl bg-rose-500/12 text-rose-700">
            <LogOut className="size-4" />
          </span>
          <span className="group-data-[collapsible=icon]:hidden">Sign out</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
