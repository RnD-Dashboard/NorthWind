"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { OptionsMenu } from "@/components/ui/pop";
import { searches, user } from "@/lib/mock";
import { cn } from "@/lib/utils";

/*
 * Dashboard v2 hero: a dark rounded banner with the greeting on the left and a fanned stack of glass
 * cards (the searches running now) on the right. The first row of cards overlaps its bottom edge.
 * Same information as the v1 header; the glass cards reuse search data already in the app.
 */
const STACK = [...searches].sort((a, b) => Number(b.status === "searching") - Number(a.status === "searching")).slice(0, 3);

export function HeroBanner() {
  return (
    <section className="relative isolate overflow-hidden rounded-[28px] bg-ink-900 px-6 pb-24 pt-8 text-white sm:px-10 sm:pt-10">
      {/* soft orange glow and faint lines */}
      <div aria-hidden className="absolute -right-24 -top-40 -z-10 size-[520px] rounded-full bg-brand-500/30 blur-[110px]" />
      <div aria-hidden className="absolute -bottom-40 left-1/3 -z-10 size-[420px] rounded-full bg-brand-700/20 blur-[120px]" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.05] [background-image:repeating-linear-gradient(135deg,#fff_0_1px,transparent_1px_7px)]" />

      <div className="flex items-start justify-between gap-8">
        <div className="min-w-0">
          <h1 className="text-[34px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[44px]">
            Good morning,
            <span className="block font-[Georgia,serif] text-[30px] font-normal italic tracking-[-0.01em] text-white/85 sm:text-[38px]">{user.name}</span>
          </h1>
          <p className="mt-4 max-w-[420px] text-[13px] leading-relaxed text-white/60">Everything Lasso found, shortlisted and sent for you this month.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <OptionsMenu
              align="start"
              icon={CalendarDays}
              value="This month"
              options={["This week", "This month", "Last 30 days", "This quarter"]}
              triggerClassName="inline-flex h-8 items-center gap-2 rounded-full bg-white/10 px-3 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur hover:bg-white/15"
            />
            <span className="inline-flex items-center gap-1.5 text-xs text-white/60">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-500" />
              </span>
              Live updates
            </span>
          </div>
        </div>

        {/* fanned glass cards: searches running now */}
        <div className="relative mr-2 mt-1 hidden h-[170px] w-[320px] shrink-0 lg:block">
          {STACK.map((s, i) => {
            const front = i === 0;
            const live = s.status === "searching";
            return (
              <Link
                key={s.id}
                href={`/search/${s.id}`}
                className={cn(
                  "absolute right-0 w-[290px] rounded-[20px] p-4 ring-1 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1",
                  front ? "bg-white/[0.14] ring-white/25" : "bg-white/[0.07] ring-white/10",
                )}
                style={{ top: `${(2 - i) * 18}px`, right: `${i * 14}px`, zIndex: 3 - i, transform: `rotate(${i * -3}deg)`, opacity: 1 - i * 0.25 }}
              >
                <div className="flex items-center justify-between text-[11px] text-white/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className={cn("size-1.5 rounded-full", live ? "animate-pulse bg-brand-500" : "bg-success")} />
                    {live ? "Searching now" : "Ready"}
                  </span>
                  <ArrowUpRight className="size-3.5" />
                </div>
                <div className="mt-2 truncate text-[15px] font-medium">{s.title}</div>
                <div className="mt-3 flex items-center gap-3">
                  <span className="h-1 flex-1 rounded-full bg-white/15"><span className="block h-full rounded-full bg-brand-500" style={{ width: `${s.progress * 100}%` }} /></span>
                  <span className="text-[11px] tabular text-white/70">{Math.round(s.progress * 100)}%</span>
                </div>
                <div className="mt-2 text-[11px] text-white/60"><span className="font-medium text-white tabular">{s.strong}</span> strong matches · {s.reviewed} reviewed</div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
