/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import localFont from "next/font/local";
import { useState } from "react";
import { ArrowUpRight, Check, MailWarning, MessageSquareReply, PauseCircle, Plus, Sparkles, X } from "lucide-react";
import { searches, shortlisted, user } from "@/lib/mock";
import { cn } from "@/lib/utils";

/*
 * Dashboard v2. Design style: soft grey canvas, off-white cards with 28px corners, lime highlights,
 * gradient cards, ruler ticks and Geist Pixel (Circle) numbers.
 * Layout: Lasso's own, following the sourcing flow — find, shortlist, contact, reply.
 */

const pixel = localFont({ src: "../../app/fonts/GeistPixel-Circle.woff2", variable: "--font-pixel", weight: "500", display: "swap" });

const card = "rounded-[28px] bg-[#f6f6f6] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(0,0,0,0.04)]";
const num = "font-[family-name:var(--font-pixel)] tabular-nums tracking-[-0.02em]";
const pill = "rounded-full bg-white px-3.5 py-1.5 text-[12px] text-[#2a2a2a] shadow-sm transition-colors hover:bg-[#fafafa]";

function Lime({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full bg-[#e5f74a] px-2 py-0.5 text-[10.5px] font-medium text-[#2b3000]", className)}>{children}</span>;
}

function Ticks({ n = 40, hi, light, className }: { n?: number; hi?: number; light?: boolean; className?: string }) {
  return (
    <div className={cn("flex h-4 items-end justify-between", className)}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className={cn("w-px rounded-full", i === hi ? (light ? "h-4 bg-white" : "h-4 bg-[#333]") : i % 5 === 0 ? (light ? "h-2.5 bg-white/60" : "h-2.5 bg-black/25") : light ? "h-1.5 bg-white/35" : "h-1.5 bg-black/15")} />
      ))}
    </div>
  );
}

function CardHead({ title, href, action = "See all" }: { title: string; href?: string; action?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-[14px] text-[#2a2a2a]">{title}</h2>
      {href && <Link href={href} className={pill}>{action}</Link>}
    </div>
  );
}

/* ---------------------------------------------------------------- header */

function Header() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[13px] text-[#8a8a8a]">Good morning, {user.firstName}</p>
        <h1 className="mt-1 text-[32px] font-light leading-none tracking-[-0.035em] text-[#1d1d1d] sm:text-[40px]">Your hiring this month</h1>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-white/60 px-3.5 py-2 text-[12px] text-[#6a6a6a]">Nov 4 – Dec 3</span>
        <Link href="/search/new" className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1d] px-4 py-2 text-[12.5px] text-white hover:bg-black"><Plus className="size-3.5" />New search</Link>
      </div>
    </div>
  );
}

/* ------------------------------------------------- 1. pipeline, full width */

const STAGES = [
  { v: 1284, l: "Sourced", d: "profiles reviewed by Lasso" },
  { v: 126, l: "Shortlisted", d: "saved to your collections" },
  { v: 84, l: "Contacted", d: "first emails sent" },
  { v: 15, l: "Replied", d: "candidates wrote back" },
];

function Pipeline() {
  return (
    <div className={cn(card, "p-6 lg:p-8")}>
      <CardHead title="Your pipeline" href="/collections" action="Open library" />
      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-0">
        {STAGES.map((s, i) => {
          const prev = STAGES[i - 1];
          const conv = prev ? Math.round((s.v / prev.v) * 1000) / 10 : null;
          return (
            <div key={s.l} className={cn("relative lg:px-6", i > 0 && "lg:border-l lg:border-black/[0.07]", i === 0 && "lg:pl-0")}>
              <div className="flex items-center gap-2 text-[12px] text-[#8a8a8a]">
                {s.l}
                {/* share of the previous step that made it here */}
                {conv !== null && <Lime>{conv}%</Lime>}
              </div>
              <div className={cn(num, "mt-2 text-[44px] leading-none text-[#3a3a3a] sm:text-[48px] lg:text-[56px]")}>{s.v.toLocaleString("en-US")}</div>
              <div className="mt-2 text-[11.5px] text-[#9a9a9a]">{s.d}</div>
              <Ticks className="mt-5" n={30} hi={Math.max(2, Math.round((s.v / STAGES[0].v) * 29))} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------- 2. row of three */

function LiveSearch() {
  const s = searches[0];
  const pct = Math.round(s.progress * 100);
  return (
    <Link href="/searches" className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-[28px] p-6 transition-transform hover:-translate-y-0.5" style={{ background: "radial-gradient(90% 85% at 32% 78%, #ff5a2a 0%, #ff7d4a 24%, #f7ae94 50%, #ead9d6 76%, #e2e0e3 100%)" }}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[12px] text-[#5a3a32]">Searching now</div>
          <div className="mt-0.5 text-[15px] text-[#2a2020]">{s.title}</div>
        </div>
        <span className="grid size-8 place-items-center rounded-full bg-white/85"><ArrowUpRight className="size-4" /></span>
      </div>
      <div className="mt-auto flex items-end justify-between text-white">
        <div>
          <div className={cn(num, "text-[60px] leading-none")}>{s.strong}</div>
          <div className="mt-1 text-[12px] text-white/90">strong matches so far</div>
        </div>
        <div className="text-right">
          <div className={cn(num, "text-[22px] leading-none")}>{pct}%</div>
          <div className="mt-1 text-[11px] text-white/85">{s.reviewed} reviewed</div>
        </div>
      </div>
      <Ticks className="mt-5" n={44} hi={Math.round(s.progress * 43)} light />
    </Link>
  );
}

const ATTENTION = [
  { id: "a1", icon: MessageSquareReply, t: "2 replies waiting", d: "Maya Chen and Erik Lindqvist wrote back", cta: "Reply", href: "/outreach", tone: "bg-[#e5f74a] text-[#2b3000]" },
  { id: "a2", icon: MailWarning, t: "3 candidates need an email", d: "Find work emails before you reach out", cta: "Find", href: "/collections/c1", tone: "bg-white text-[#2a2a2a]" },
  { id: "a3", icon: PauseCircle, t: "Sequence paused", d: "Backend · Go stopped after a bounce", cta: "Resume", href: "/outreach", tone: "bg-white text-[#2a2a2a]" },
];

function Attention() {
  const [done, setDone] = useState<string[]>([]);
  const items = ATTENTION.filter((a) => !done.includes(a.id));
  return (
    <div className={cn(card, "flex min-h-[270px] flex-col p-6")}>
      <div className="flex items-center gap-2">
        <h2 className="text-[14px] text-[#2a2a2a]">Needs your attention</h2>
        <span className={cn(num, "text-[14px] text-[#9a9a9a]")}>{items.length}</span>
      </div>
      <div className="mt-4 space-y-2">
        {items.map((a) => (
          <div key={a.id} className="flex items-center gap-3 rounded-[20px] bg-white/80 p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#efefef]"><a.icon className="size-4 text-[#4a4a4a]" /></span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] text-[#2a2a2a]">{a.t}</div>
              <div className="truncate text-[11px] text-[#9a9a9a]">{a.d}</div>
            </div>
            <Link href={a.href} className={cn("shrink-0 rounded-full px-3 py-1.5 text-[11.5px] shadow-sm", a.tone)}>{a.cta}</Link>
            <button onClick={() => setDone((d) => [...d, a.id])} aria-label="Dismiss" className="grid size-7 shrink-0 place-items-center rounded-full text-[#9a9a9a] hover:bg-black/[0.05] hover:text-[#2a2a2a]"><X className="size-3.5" /></button>
          </div>
        ))}
        {items.length === 0 && (
          <div className="grid place-items-center rounded-[20px] bg-white/80 py-10 text-center">
            <span className="grid size-9 place-items-center rounded-full bg-[#e5f74a]"><Check className="size-4 text-[#2b3000]" /></span>
            <div className="mt-2 text-[12.5px] text-[#2a2a2a]">You&apos;re all caught up</div>
            <button onClick={() => setDone([])} className="mt-1 text-[11px] text-[#9a9a9a] underline underline-offset-2">Show again</button>
          </div>
        )}
      </div>
    </div>
  );
}

/** 14 days of replies, drawn as a column of pixel dots per day. */
const REPLIES = [0, 1, 0, 2, 1, 1, 3, 1, 2, 2, 1, 3, 2, 4];

function ReplyRate() {
  return (
    <div className="relative flex min-h-[270px] flex-col overflow-hidden rounded-[28px] p-6" style={{ background: "radial-gradient(110% 90% at 50% 110%, #1f8a2a 0%, #45a83f 30%, #9fcf7a 55%, #e2dcb6 80%, #ece7d8 100%)" }}>
      <div className="text-[12px] text-[#4f5a3a]">Reply rate</div>
      <div className={cn(num, "mt-auto text-[60px] leading-none text-white")}>18%</div>
      <div className="mt-1 text-[12px] text-white/90">+12.2% vs last month</div>
      <div className="mt-5 flex h-10 items-end justify-between">
        {REPLIES.map((r, i) => (
          <span key={i} className="flex flex-col-reverse gap-[3px]">
            {Array.from({ length: Math.max(1, r * 2) }).map((_, k) => <span key={k} className={cn("size-[4px] rounded-full", r === 0 ? "bg-white/30" : "bg-white/90")} />)}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------ 3. two columns */

const CRITERIA: Record<string, string[]> = { p1: ["Design systems", "B2B SaaS", "Figma"], p2: ["Research", "B2B SaaS", "Figma"], p3: ["Leadership", "Figma"], p4: ["Go", "Distributed systems"] };

function BestMatches() {
  const [state, setState] = useState<Record<string, "kept" | "skipped">>({});
  const people = shortlisted.slice(0, 4);
  return (
    <div className={cn(card, "p-6")}>
      <CardHead title="Today's best matches" href="/collections" />
      <div className="mt-4 space-y-2">
        {people.map((p) => {
          const st = state[p.id];
          return (
            <div key={p.id} className={cn("flex flex-wrap items-center gap-3 rounded-[20px] bg-white/80 p-3 transition-opacity sm:flex-nowrap", st === "skipped" && "opacity-40")}>
              <img src={p.avatar} alt="" className="size-10 shrink-0 rounded-full object-cover" />
              <Link href={`/candidates/${p.id}`} className="min-w-0 flex-1">
                <div className="truncate text-[13px] text-[#2a2a2a]">{p.name}</div>
                <div className="truncate text-[11px] text-[#9a9a9a]">{p.title} · {p.company}</div>
              </Link>
              <div className="hidden min-w-0 gap-1 lg:flex">
                {(CRITERIA[p.id] ?? []).slice(0, 2).map((c) => <span key={c} className="whitespace-nowrap rounded-full bg-[#efefef] px-2 py-0.5 text-[10.5px] text-[#6a6a6a]">{c}</span>)}
              </div>
              <span className={cn(num, "w-12 shrink-0 text-right text-[26px] leading-none text-[#3a3a3a]")}>{p.match}</span>
              <div className="flex shrink-0 gap-1.5 max-sm:basis-full max-sm:pl-[52px]">
                {st === "kept" ? (
                  <Lime className="px-3 py-1.5 text-[11.5px]"><Check className="mr-1 size-3" />Shortlisted</Lime>
                ) : (
                  <>
                    <button onClick={() => setState((s) => ({ ...s, [p.id]: "kept" }))} className="rounded-full bg-[#1d1d1d] px-3 py-1.5 text-[11.5px] text-white hover:bg-black">Shortlist</button>
                    <button onClick={() => setState((s) => { const n = { ...s }; if (n[p.id] === "skipped") delete n[p.id]; else n[p.id] = "skipped"; return n; })} className="rounded-full bg-white px-3 py-1.5 text-[11.5px] text-[#6a6a6a] shadow-sm hover:text-[#2a2a2a]">{st === "skipped" ? "Undo" : "Skip"}</button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OpenRoles() {
  return (
    <div className={cn(card, "p-6")}>
      <CardHead title="Open roles" href="/searches" />
      <div className="mt-4 space-y-2">
        {searches.map((r) => {
          const live = r.status === "searching";
          return (
            <Link key={r.id} href="/searches" className="block rounded-[20px] bg-white/80 p-4 transition-colors hover:bg-white">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-[13px] text-[#2a2a2a]">{r.title}</div>
                  <div className="mt-0.5 text-[11px] text-[#9a9a9a]">{r.shortlisted} shortlisted · {r.updated}</div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {live ? <Lime>Live</Lime> : <span className="rounded-full bg-[#efefef] px-2 py-0.5 text-[10.5px] text-[#6a6a6a]">Ready</span>}
                  <span className={cn(num, "text-[22px] leading-none text-[#3a3a3a]")}>{r.strong}</span>
                </div>
              </div>
              <div className="relative mt-3 h-1.5 rounded-full bg-black/[0.07]">
                <span className={cn("absolute inset-y-0 left-0 rounded-full", live ? "bg-[#ff7a3d]" : "bg-[#2a2a2a]")} style={{ width: `${r.progress * 100}%` }} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------- 4. activity strip */

const ACTIVITY = [
  { t: "Maya Chen replied", s: "2 min ago", a: "/avatars/a5.jpg" },
  { t: "12 new matches · Backend", s: "14 min ago", icon: true },
  { t: "Daniel Reyes opened your email", s: "1 hr ago", a: "/avatars/a2.jpg" },
  { t: "Data Scientist search finished", s: "1 hr ago", icon: true },
  { t: "Erik Lindqvist replied", s: "Yesterday", a: "/avatars/a1.jpg" },
];

function Activity() {
  return (
    <div className="mt-6">
      <h2 className="text-[14px] text-[#2a2a2a]">Recent activity</h2>
      <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden">
        {ACTIVITY.map((x) => (
          <div key={x.t} className="flex shrink-0 items-center gap-2.5 rounded-full bg-white/80 py-1.5 pl-1.5 pr-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            {x.a ? <img src={x.a} alt="" className="size-7 rounded-full object-cover" /> : <span className="grid size-7 place-items-center rounded-full bg-[#e5f74a]"><Sparkles className="size-3.5 text-[#2b3000]" /></span>}
            <span className="whitespace-nowrap text-[12px] text-[#2a2a2a]">{x.t}</span>
            <span className="whitespace-nowrap text-[11px] text-[#9a9a9a]">{x.s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- page */

export function OverviewV2() {
  return (
    <div className={cn(pixel.variable, "min-h-full flex-1 bg-[#e9e9e9]")}>
      <div className="mx-auto w-full max-w-[1684px] px-4 pb-10 pt-6 lg:px-8 lg:pt-8">
        <Header />
        <div className="mt-6"><Pipeline /></div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12 [&>*]:min-w-0">
          <div className="xl:col-span-4"><LiveSearch /></div>
          <div className="md:col-span-2 md:row-start-2 xl:col-span-5 xl:row-start-auto"><Attention /></div>
          <div className="md:col-start-2 md:row-start-1 xl:col-span-3 xl:col-start-auto xl:row-start-auto"><ReplyRate /></div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-12 [&>*]:min-w-0">
          <div className="xl:col-span-7"><BestMatches /></div>
          <div className="xl:col-span-5"><OpenRoles /></div>
        </div>
        <Activity />
      </div>
    </div>
  );
}
