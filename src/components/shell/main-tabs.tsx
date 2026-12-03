"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Library, Send, UserSearch } from "lucide-react";
import { cn } from "@/lib/utils";

/* v2: the four main sections as pill tabs in the middle of the top bar (FinManage style). */
const tabs = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, match: ["/welcome"] },
  { href: "/search/new", label: "Sourcing", icon: UserSearch, match: ["/search", "/searches"] },
  { href: "/collections", label: "Library", icon: Library, match: ["/collections", "/candidates"] },
  { href: "/outreach", label: "Outreach", icon: Send, match: ["/outreach"] },
];

export function MainTabs({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className={cn("items-center gap-1.5", className)}>
      {tabs.map(({ href, label, icon: Icon, match }) => {
        const active = (href === "/" && pathname === "/") || match.some((m) => pathname.startsWith(m));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-colors",
              active
                ? "bg-ink-900 font-medium text-white shadow-[0_4px_10px_-4px_rgba(0,0,0,0.45)]"
                : "border border-black/[0.06] bg-white text-gray-600 shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:text-foreground"
            )}
          >
            <Icon className="size-3.5" strokeWidth={1.75} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
