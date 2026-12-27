"use client";

import { usePathname } from "next/navigation";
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
