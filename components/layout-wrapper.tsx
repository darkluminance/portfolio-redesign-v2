"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export function LayoutWrapper({
  children,
  buildYear,
}: {
  children: React.ReactNode;
  buildYear: number;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/resume-builder")) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let wheel: Lenis | undefined;
    function syncMotion() {
      wheel?.destroy();
      wheel = motion.matches ? new Lenis({ autoRaf: true, lerp: 0.15 }) : undefined;
    }

    // Let native links, keyboard navigation and scrollbar drags interrupt inertia.
    const interrupt = () => wheel?.reset();
    syncMotion();
    motion.addEventListener("change", syncMotion);
    window.addEventListener("pointerdown", interrupt);
    window.addEventListener("keydown", interrupt);
    return () => {
      motion.removeEventListener("change", syncMotion);
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("keydown", interrupt);
      wheel?.destroy();
    };
  }, [pathname]);

  // The resume-builder tool keeps its own full-width, chrome-less layout.
  if (pathname.startsWith("/resume-builder")) {
    return (
      <div className="mx-auto p-6 leading-relaxed tracking-wide">{children}</div>
    );
  }

  return (
    <div id="top" className="flex min-h-svh flex-col">
      <div className="mx-auto w-full max-w-[1040px] flex-1 px-[22px] md:px-[88px]">
        <SiteNav />
        <main>{children}</main>
      </div>
      <SiteFooter home={pathname === "/"} buildYear={buildYear} />
    </div>
  );
}
