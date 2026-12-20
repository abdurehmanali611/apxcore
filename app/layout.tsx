import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Atmosphere } from "@/components/visual/atmosphere";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ApxCore-Central Managing Platform",
  description: "The central platform managing all Apex products and projects",
  icons: {
    icon: "/assets/apxcore-mark.png",
    apple: "/assets/apxcore-mark.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full antialiased font-sans", jakarta.variable, geistMono.variable)}
    >
      <body className="aurora-canvas flex min-h-full flex-col">
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>
          <TooltipProvider>
            <Atmosphere />
            {children}
            <Toaster position="top-right" richColors />
          </TooltipProvider>
        </ThemeProvider>
      </body>
      <script defer src="https://analytics.apxcore.io/script.js" data-website-id="6c1113a3-2d53-43c9-8ff6-1b9e8368a67b"></script>
    </html>
  );
}
