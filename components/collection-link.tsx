import { ArrowUpRight } from "lucide-react";

export function CollectionLink({ href, children }: { href: string; children: string }) {
  return (
    <div className="flex justify-center pb-14 pt-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
      >
        {children} <ArrowUpRight size={16} aria-hidden />
      </a>
    </div>
  );
}
