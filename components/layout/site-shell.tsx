"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { DevelopmentBadge } from "@/components/layout/development-badge";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { RouteScrollReset } from "@/components/layout/route-scroll-reset";
import { WelcomePopup } from "@/components/layout/welcome-popup";
import { cn } from "@/lib/utils";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <>
      <Suspense fallback={null}>
        <RouteScrollReset />
      </Suspense>
      <WelcomePopup />
      <DevelopmentBadge />
      <Header />
      <main
        className={cn(
          "mx-auto flex w-full max-w-7xl flex-col px-3 pb-14 sm:px-6 sm:pb-16 lg:px-8",
          isHome ? "pt-0" : "pt-20 sm:pt-24"
        )}
      >
        {children}
      </main>
      <Footer />
    </>
  );
}
