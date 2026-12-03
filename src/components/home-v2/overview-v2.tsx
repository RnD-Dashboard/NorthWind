/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import localFont from "next/font/local";
import { useState } from "react";
import { ArrowUpRight, Mail, Plus, Sparkles, TrendingUp, UserCheck, X } from "lucide-react";
import { searches, shortlisted, user } from "@/lib/mock";
import { cn } from "@/lib/utils";

/* Dashboard v2: soft grey canvas, off-white cards with large radii, lime highlights,
   gradient score cards and Geist Pixel (Circle) for every number. */

const pixel = localFont({ src: "../../app/fonts/GeistPixel-Circle.woff2", variable: "--font-pixel", weight: "500", display: "swap" });

const LIME = "bg-[#e5f74a] text-[#2b3000]";
const card = "rounded-[28px] bg-[#f6f6f6] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(0,0,0,0.04)]";
const num = "font-[family-name:var(--font-pixel)] tabular-nums tracking-[-0.02em]";

function Lime({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-medium", LIME, className)}>{children}</span>;
}

/** A row of thin ticks, like a ruler. `hi` marks the highlighted tick. */
function Ticks({ n = 48, hi, className, light }: { n?: number; hi?: number; className?: string; light?: boolean }) {
  return (
    <div className={cn("flex h-5 items-end justify-between", className)}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className={cn("w-px rounded-full", i === hi ? (light ? "h-5 bg-white" : "h-5 bg-[#333]") : i % 6 === 0 ? (light ? "h-3 bg-white/60" : "h-3 bg-black/25") : light ? "h-2 bg-white/35" : "h-2 bg-black/15")} />
      ))}
    </div>
  );
}

/** Dot-matrix bars at the bottom of the gradient cards. */
function DotBars({ values, className }: { values: number[]; className?: string }) {
  return (
    <div className={cn("flex items-end gap-[3px]", className)}>
      {values.map((v, i) => (
        <span key={i} className="flex flex-col gap-[3px]">
          {Array.from({ length: v }).map((_, k) => <span key={k} className="size-[3px] rounded-full bg-white/80" />)}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ header */

const HEADLINE = [
  { v: "1,284", l: "Sourced", tag: "Total" },
  { v: "126", l: "Shortlisted" },
  { v: "84", l: "Contacted" },
  { v: "15", l: "Replied" },
];

/** 14 days of activity: each dot is a day, coloured by what happened most. */
const DAYS = ["s", "c", "s", "r", "c", "s", "c", "r", "s", "c", "r", "c", "s", "r"] as const;
const DOT = { s: "bg-black/30", c: "bg-[#ff8a1f]", r: "bg-[#3cae3f]" };

function Header() {
  return (
    <div className="min-w-0">
      <p className="text-[13px] text-[#8a8a8a]">Good morning</p>
      <h1 className="mt-1 text-[34px] font-light leading-none tracking-[-0.035em] text-[#1d1d1d] sm:text-[44px]">{user.name}</h1>

      <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
        {HEADLINE.map((h) => (
          <div key={h.l} className="flex items-start gap-2">
            <span className={cn(num, "text-[40px] leading-none text-[#5a5a5a] sm:text-[46px]")}>{h.v}</span>
            <span className="mt-1 flex flex-col items-start gap-1">
              {h.tag ? <Lime>{h.tag}</Lime> : null}
              <span className="text-[11px] text-[#8a8a8a]">{h.l}</span>
            </span>
          </div>
        ))}
      </div>

      {/* activity strip */}
      <div className="relative mt-7">
        <div className="flex h-12 items-center justify-between rounded-full bg-[#efefef] px-6 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]">
          {DAYS.map((d, i) => (
            <span key={i} className="flex flex-col items-center gap-1.5">
              <span className={cn("size-[5px] rounded-full", DOT[d])} />
              <span className="h-3 w-px bg-black/10" />
            </span>
          ))}
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-2 text-center shadow-[0_8px_24px_-10px_rgba(0,0,0,0.25)]">
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#2a2a2a]"><TrendingUp className="size-3.5 text-[#3cae3f]" />Replies improving</div>
          <div className="text-[10.5px] text-[#8a8a8a]">+12.2% in the last 14 days</div>
        </div>
        <div className="mt-2 flex justify-between px-6 text-[11px] text-[#9a9a9a]"><span>Nov 18</span><span>Today</span></div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------- top right tiles */

function NewSearchTile() {
  return (
    <Link href="/search/new" className={cn(card, "group relative flex min-h-[220px] flex-col justify-between p-5 transition-transform hover:-translate-y-0.5")}>
      <div className="flex items-start justify-between">
        <span className="text-[13px] leading-snug text-[#3a3a3a]">Start a<br />new search</span>
        <span className="grid size-8 place-items-center rounded-full bg-white shadow-sm"><Plus className="size-4" /></span>
      </div>
      <div className="relative mx-auto h-16 w-[86%]">
        <span className="absolute inset-x-3 top-0 h-12 -rotate-3 rounded-xl bg-white/70 shadow-sm" />
        <span className="absolute inset-x-1 top-2 h-12 rotate-2 rounded-xl bg-white shadow-sm" />
        <span className="absolute inset-x-0 top-4 flex h-12 items-center gap-2 rounded-xl bg-white px-3 text-[10.5px] text-[#9a9a9a] shadow-md"><Sparkles className="size-3 shrink-0 text-[#ff8a1f]" /><span className="truncate">Describe the role…</span></span>
      </div>
      <div className="rounded-2xl bg-white/70 px-3 py-2">
        <div className="text-[11.5px] text-[#3a3a3a]">Saved searches</div>
        <div className="text-[10.5px] text-[#9a9a9a]">{searches.length} this month</div>
      </div>
    </Link>
  );
}

function LiveSearchTile() {
  const s = searches[0];
  return (
    <Link href="/searches" className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[28px] p-5 text-white transition-transform hover:-translate-y-0.5" style={{ background: "radial-gradient(circle at 50% 52%, #e83a52 0%, #f0607a 18%, #f39aae 42%, #f6c9d3 70%, #f7dde3 100%)" }}>
      <div className="flex items-start justify-between">
        <span className="text-[12px] leading-snug text-[#7a2032]">Live search<br /><span className="text-[#7a2032]/70">{s.title}</span></span>
        <span className="grid size-8 place-items-center rounded-full bg-white/80 text-[#2a2a2a]"><ArrowUpRight className="size-4" /></span>
      </div>
      <div className="mx-auto grid size-20 place-items-center rounded-full ring-1 ring-white/50">
        <div className="grid size-12 place-items-center rounded-full bg-white/20 ring-1 ring-white/60">
          <span className="size-3 rounded-full bg-white" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className={cn(num, "text-[26px] leading-none text-[#7a2032]")}>{Math.round(s.progress * 100)}%</span>
        <span className="text-[10.5px] text-[#7a2032]/75">{s.reviewed} reviewed</span>
      </div>
    </Link>
  );
}

/* ------------------------------------------------------------- score cards */

function MatchQualityCard() {
  return (
    <div className="relative flex min-h-[260px] flex-col overflow-hidden rounded-[28px] p-6 text-white" style={{ background: "radial-gradient(120% 95% at 50% 105%, #1f8a2a 0%, #3ea33b 28%, #8cc66a 50%, #e6cf9d 74%, #f3d6b4 100%)" }}>
      <div className="text-center text-[12.5px] text-[#6a5636]">Match quality</div>
      <div className="mt-auto text-center">
        <div className={cn(num, "text-[64px] leading-none")}>86</div>
        <div className="mt-1 text-[12px] text-white/85">Strong shortlist</div>
      </div>
      <DotBars className="mx-auto mt-6" values={[1, 2, 1, 3, 2, 4, 3, 5, 4, 3, 5, 6, 4, 5, 3, 4, 2, 3, 1, 2]} />
    </div>
  );
}

function ReplyRateCard() {
  return (
    <div className="relative flex min-h-[260px] flex-col overflow-hidden rounded-[28px] p-6" style={{ background: "radial-gradient(75% 85% at 52% 52%, #ff7a00 0%, #ff9a2e 26%, #f6c4a0 52%, #d6d3d6 78%, #cfd3da 100%)" }}>
      <div className="text-center text-[12.5px] text-[#4a4a4a]">Reply rate</div>
      <div className="mt-auto text-center text-white">
        <div className={cn(num, "text-[64px] leading-none")}>18%</div>
        <div className="mt-1 text-[12px] text-white/90">+12.2% vs last month</div>
      </div>
      <Ticks className="mt-6" n={44} hi={30} light />
    </div>
  );
}

function RunningCard() {
  const [open, setOpen] = useState(true);
  const running = searches.filter((s) => s.status === "searching");
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className={cn(card, "flex min-h-[260px] items-center justify-center p-6 text-[13px] text-[#8a8a8a] hover:text-[#2a2a2a]")}>Show running searches</button>
    );
  }
  return (
    <div className={cn(card, "relative flex min-h-[260px] flex-col p-6")}>
      <div className="flex items-start justify-between">
        <span className="text-[13px] text-[#3a3a3a]">Searches in progress</span>
        <button onClick={() => setOpen(false)} aria-label="Hide" className="grid size-8 place-items-center rounded-full bg-white shadow-sm hover:bg-[#fafafa]"><X className="size-3.5" /></button>
      </div>
      <div className="mt-6 flex items-end gap-2">
        <span className={cn(num, "text-[40px] leading-none text-[#3a3a3a]")}>{running.length}</span>
        <span className="mb-1 text-[11px] text-[#8a8a8a]">of {searches.length} running</span>
      </div>
      <div className="mt-5 space-y-3">
        {running.map((s) => (
          <div key={s.id}>
            <div className="flex justify-between text-[11.5px]"><span className="text-[#3a3a3a]">{s.title}</span><span className={cn(num, "text-[#8a8a8a]")}>{Math.round(s.progress * 100)}%</span></div>
            <div className="relative mt-1.5 h-1.5 rounded-full bg-black/[0.07]">
              <span className="absolute inset-y-0 left-0 rounded-full bg-[#2a2a2a]" style={{ width: `${s.progress * 100}%` }} />
              <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e5f74a] ring-2 ring-white" style={{ left: `${s.progress * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-auto pt-4 text-[11px] leading-snug text-[#9a9a9a]">We&apos;ll let you know when each shortlist is ready.</p>
    </div>
  );
}

/* ------------------------------------------------------------- bottom rows */

function SectionHead({ title, sub, href }: { title: string; sub: string; href: string }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#1d1d1d]">{title}</h2>
        <p className="mt-0.5 text-[11.5px] text-[#9a9a9a]">{sub}</p>
      </div>
      <Link href={href} className="shrink-0 rounded-full bg-white px-3.5 py-1.5 text-[12px] text-[#2a2a2a] shadow-sm hover:bg-[#fafafa]">See all</Link>
    </div>
  );
}

const SPARK = ["M0 14 C10 12 14 4 24 6 S40 16 50 10 S66 2 80 8", "M0 10 C12 14 20 6 30 8 S48 4 56 10 S70 14 80 6", "M0 12 C10 6 22 14 32 10 S50 2 60 6 S72 10 80 4"];

function TopMatches() {
  return (
    <div>
      <SectionHead title="Top matches" sub="The strongest people across your searches." href="/collections" />
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {shortlisted.slice(0, 3).map((p, i) => (
          <Link key={p.id} href={`/candidates/${p.id}`} className={cn(card, "flex flex-col p-4 transition-transform hover:-translate-y-0.5")}>
            <div className="flex items-center gap-2">
              <img src={p.avatar} alt="" className="size-6 rounded-full object-cover" />
              <span className="min-w-0 truncate text-[11.5px] text-[#3a3a3a]">{p.name}</span>
            </div>
            <div className="mt-5 flex items-end gap-1">
              <span className={cn(num, "text-[40px] leading-none text-[#4a4a4a]")}>{p.match}</span>
              <span className="mb-1 text-[11px] text-[#9a9a9a]">% match</span>
            </div>
            <div className="mt-1 truncate text-[11px] text-[#9a9a9a]">{p.title} · {p.company}</div>
            {i === 1 ? (
              <svg viewBox="0 0 80 18" className="mt-4 h-5 w-full" fill="none"><path d={SPARK[i]} stroke="#2a2a2a" strokeWidth="1.2" /></svg>
            ) : (
              <Ticks className="mt-4" n={28} hi={i === 0 ? 22 : 18} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

const ORBS = [
  "radial-gradient(circle at 35% 30%, #ffffff 0%, #c8f0c4 18%, #6fcf6a 45%, #2f8f3a 80%)",
  "radial-gradient(circle at 35% 30%, #ffffff 0%, #d8e8ff 18%, #8ab6ff 45%, #3f6fe0 80%)",
  "radial-gradient(circle at 35% 30%, #ffffff 0%, #ffe0c4 18%, #ffa65c 45%, #d9620f 80%)",
];

function OpenRoles() {
  const roles = searches.slice(0, 3);
  const tags = ["Hot", "New", ""];
  return (
    <div>
      <SectionHead title="Open roles" sub="Shortlists building for each role." href="/searches" />
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {roles.map((r, i) => (
          <Link key={r.id} href="/searches" className={cn(card, "flex flex-col items-center p-4 text-center transition-transform hover:-translate-y-0.5")}>
            <div className="flex h-5 w-full items-center">{tags[i] ? <Lime>{tags[i]}</Lime> : <span className="text-[10.5px] text-[#9a9a9a]">Ready</span>}</div>
            <span className="mt-3 size-14 rounded-full shadow-[0_10px_20px_-8px_rgba(0,0,0,0.35)]" style={{ background: ORBS[i] }} />
            <span className="mt-4 line-clamp-1 text-[11.5px] text-[#4a4a4a]">{r.title}</span>
            <span className={cn(num, "mt-1 text-[24px] leading-none text-[#2a2a2a]")}>{r.strong}</span>
            <span className="mt-1 text-[10.5px] text-[#9a9a9a]">strong matches</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- the page */

export function OverviewV2() {
  return (
    <div className={cn(pixel.variable, "min-h-full flex-1 bg-[#e9e9e9]")}>
      <div className="mx-auto w-full max-w-[1684px] px-4 pb-10 pt-6 lg:px-8 lg:pt-8">
        {/* row 1: header + two tiles */}
        <div className="grid gap-4 xl:grid-cols-12">
          <div className="xl:col-span-8"><Header /></div>
          <div className="grid grid-cols-2 gap-4 xl:col-span-4">
            <NewSearchTile />
            <LiveSearchTile />
          </div>
        </div>

        {/* row 2: score cards + running searches */}
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-12">
          <div className="xl:col-span-4"><MatchQualityCard /></div>
          <div className="xl:col-span-4"><ReplyRateCard /></div>
          <div className="md:col-span-2 xl:col-span-4"><RunningCard /></div>
        </div>

        {/* row 3: top matches + open roles */}
        <div className="mt-8 grid gap-8 xl:grid-cols-2 xl:gap-6">
          <TopMatches />
          <OpenRoles />
        </div>

        {/* quick links */}
        <div className="mt-8 flex flex-wrap gap-2">
          {[[UserCheck, "Review shortlist", "/collections"], [Mail, "Open outreach", "/outreach"]].map(([I, l, h]) => {
            const Icon = I as typeof Mail;
            return <Link key={l as string} href={h as string} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12.5px] text-[#2a2a2a] shadow-sm hover:bg-[#fafafa]"><Icon className="size-3.5" />{l as string}</Link>;
          })}
        </div>
      </div>
    </div>
  );
}
