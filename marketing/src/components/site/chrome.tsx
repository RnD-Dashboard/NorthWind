"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Beam, Roll } from "@/components/ui/fx";
import { cn } from "@/lib/utils";
import { MegaNav, MobileNav } from "@/components/site/mega-menu";
import { APP_URL } from "@/lib/site";

export { APP_URL };



/** Primary call to action: dark pill with the arrow tile, border beam and text roll. */
export function PrimaryCta({ children, href = `${APP_URL}/signup`, beam = true, light, className }: { children: string; href?: string; beam?: boolean; light?: boolean; className?: string }) {
  return (
    <Link href={href} className={cn("fx-btn group inline-flex h-11 items-center gap-3 rounded-full pl-5 pr-1.5 text-[14px] font-medium", light ? "bg-white text-ink-900" : "bg-ink-900 text-white", className)}>
      {beam && <Beam />}
      <Roll>{children}</Roll>
      <span className={cn("grid size-8 place-items-center rounded-full", light ? "bg-ink-900 text-white" : "bg-white text-ink-900")}><ArrowUpRight className="size-4" /></span>
    </Link>
  );
}

export function GhostCta({ children, href, light }: { children: string; href: string; light?: boolean }) {
  return (
    <Link href={href} className={cn("fx-btn inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium", light ? "text-white hover:bg-white/10" : "text-foreground hover:bg-black/[0.04]")}>
      <Roll>{children}</Roll>
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("resize", close);
    return () => { document.body.style.overflow = prev; window.removeEventListener("resize", close); };
  }, [open]);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", open ? "bg-white" : scrolled ? "fx-glass-bar border-b border-black/[0.05]" : "bg-transparent")}>
      <div className="mx-auto flex h-16 max-w-[1360px] max-sm:h-14 items-center gap-12 px-5 lg:px-10">
        <Link href="/" aria-label="Lasso home" className="shrink-0"><Logo /></Link>
        <MegaNav />
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Link href="/contact" className="rounded-md px-3 py-2 text-[14px] text-gray-800 transition-colors hover:text-foreground">Contact sales</Link>
          <Link href={`${APP_URL}/login`} className="rounded-md px-3 py-2 text-[14px] text-gray-800 transition-colors hover:text-foreground">Sign in</Link>
          <Link href={`${APP_URL}/signup`} className="fx-btn inline-flex h-9 items-center rounded-full bg-ink-900 px-4 text-[14px] font-medium text-white"><Roll>Start free trial</Roll></Link>
        </div>
        <button className={cn("ml-auto grid size-9 place-items-center rounded-full max-sm:rounded-lg md:hidden", open ? "bg-transparent" : "bg-white/80")} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-white max-sm:top-14 md:hidden">
          <div className="px-5 pt-2"><MobileNav onPick={() => setOpen(false)} /></div>
          <div className="mt-auto flex flex-col items-center gap-3 px-5 pb-6 pt-5">
            <Link href={`${APP_URL}/login`} className="fx-btn grid h-11 w-full place-items-center rounded-full bg-white text-[14px] font-medium ring-1 ring-inset ring-black/[0.08] max-sm:m-body-s-m"><Roll>Sign in</Roll></Link>
            <Link href={`${APP_URL}/signup`} className="fx-btn group grid h-11 w-full grid-cols-[32px_1fr_32px] items-center rounded-full bg-ink-900 px-1.5 text-[14px] font-medium text-white max-sm:m-body-s-m">
              <span />
              <span className="justify-self-center"><Roll>Start free trial</Roll></span>
              <span className="grid size-8 place-items-center rounded-full bg-white text-ink-900"><ArrowUpRight className="size-4" /></span>
            </Link>
            <p className="text-[13px] leading-[18px] text-gray-500 max-sm:m-label">14-day free trial · No card needed.</p>
          </div>
        </div>
      )}
    </header>
  );
}
