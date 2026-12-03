/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import localFont from "next/font/local";
import { useState } from "react";
import { ArrowUpRight, Check, MailWarning, MessageSquareReply, PauseCircle, Plus, Sparkles, X } from "lucide-react";
import { collections, pipelineDays, searches, shortlistDaily, shortlisted, user, weeklySourced, type CandidateStatus } from "@/lib/mock";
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

/* ------------------------------------------- 1. pipeline: four cards with charts */

const SOURCED_WEEKS = weeklySourced; // profiles sourced per week, last 12 weeks
const SHORT_DAYS = shortlistDaily; // shortlisted per day, last 14 days
const CONTACT_DAYS = pipelineDays.map((d) => ({ label: d.day, value: d.contacted }));
const REPLY_DAYS = pipelineDays.map((d) => ({ label: d.day, value: d.replied }));

function StageCard({ label, value, desc, conv, from, to, children }: { label: string; value: number; desc: string; conv?: number; from: string; to: string; children: React.ReactNode }) {
  return (
    <div className={cn(card, "flex min-h-[250px] flex-col p-5")}>
      <div className="flex h-6 items-center gap-2 text-[12.5px] text-[#6a6a6a]">
        {label}
        {/* share of the previous step that made it here */}
        {conv !== undefined && <Lime>{conv}%</Lime>}
      </div>
      <div className={cn(num, "mt-2 text-[44px] leading-none text-[#3a3a3a]")}>{value.toLocaleString("en-US")}</div>
      <div className="mt-1.5 text-[11.5px] text-[#9a9a9a]">{desc}</div>
      <div className="mt-auto pt-5">{children}</div>
      <div className="mt-2 flex justify-between text-[10.5px] text-[#aaa]"><span>{from}</span><span>{to}</span></div>
    </div>
  );
}

/** Weekly bars; the latest week is highlighted. */
function WeekBars({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-16 items-end gap-1.5">
      {data.map((d, i) => {
        const last = i === data.length - 1;
        return (
          <div key={d.label} className="group relative flex h-full flex-1 items-end" title={`${d.label}: ${d.value}`}>
            <div className={cn("w-full rounded-[5px] transition-colors", last ? "bg-[#1d1d1d]" : "bg-black/[0.09] group-hover:bg-black/20")} style={{ height: `${(d.value / max) * 100}%` }} />
            {last && <span className={cn(num, "absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] text-[#1d1d1d]")}>{d.value}</span>}
          </div>
        );
      })}
    </div>
  );
}

/** Smooth line with a soft fill and a dot on the latest day. */
function SmoothLine({ data }: { data: { label: string; value: number }[] }) {
  const W = 240, H = 64, max = Math.max(...data.map((d) => d.value));
  const pts = data.map((d, i) => [(i / (data.length - 1)) * W, H - 4 - (d.value / max) * (H - 10)] as const);
  const path = pts.map(([x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    return `C${cx},${py} ${cx},${y} ${x},${y}`;
  }).join(" ");
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-16 w-full overflow-visible">
      <defs>
        <linearGradient id="short-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff7a3d" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ff7a3d" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L${W},${H} L0,${H} Z`} fill="url(#short-fill)" />
      <path d={path} fill="none" stroke="#ff7a3d" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
      <circle cx={lx} cy={ly} r="3.5" fill="#fff" stroke="#ff7a3d" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** One column of pixel dots per day. */
function DotColumns({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-16 items-end justify-between">
      {data.map((d, i) => (
        <span key={d.label} className="flex flex-col-reverse gap-[3px]" title={`${d.label}: ${d.value}`}>
          {Array.from({ length: max }).map((_, k) => (
            <span key={k} className={cn("size-[6px] rounded-full", k < d.value ? (i === data.length - 1 ? "bg-[#1d1d1d]" : "bg-[#6a6a6a]") : "bg-black/[0.06]")} />
          ))}
        </span>
      ))}
    </div>
  );
}

/** Slim lollipop bars; days with replies get a lime head. */
function Lollipops({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex h-16 items-end justify-between">
      {data.map((d) => (
        <span key={d.label} className="flex h-full flex-col items-center justify-end" title={`${d.label}: ${d.value}`}>
          <span className={cn("size-[9px] rounded-full", d.value ? "bg-[#e5f74a] ring-1 ring-[#c9db2f]" : "bg-black/[0.08]")} />
          <span className="w-px bg-black/20" style={{ height: `${(d.value / max) * 44 + 4}px` }} />
        </span>
      ))}
    </div>
  );
}

function Pipeline() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 [&>*]:min-w-0">
      <StageCard label="Sourced" value={1284} desc="profiles reviewed by Lasso" from={SOURCED_WEEKS[0].label} to="This week">
        <WeekBars data={SOURCED_WEEKS} />
      </StageCard>
      <StageCard label="Shortlisted" value={126} conv={9.8} desc="saved to your collections" from={SHORT_DAYS[0].label} to="Today">
        <SmoothLine data={SHORT_DAYS} />
      </StageCard>
      <StageCard label="Contacted" value={84} conv={66.7} desc="first emails sent" from={CONTACT_DAYS[0].label} to="Today">
        <DotColumns data={CONTACT_DAYS} />
      </StageCard>
      <StageCard label="Replied" value={15} conv={17.9} desc="candidates wrote back" from={REPLY_DAYS[0].label} to="Today">
        <Lollipops data={REPLY_DAYS} />
      </StageCard>
    </div>
  );
}

/* ------------------------------------------------------- 2. row of three */

function LiveSearch() {
  const s = searches[0];
  const pct = Math.round(s.progress * 100);
  return (
    <Link href="/searches" className="group relative flex h-full min-h-[270px] flex-col overflow-hidden rounded-[28px] p-6 transition-transform hover:-translate-y-0.5" style={{ background: "radial-gradient(90% 85% at 32% 78%, #ff5a2a 0%, #ff7d4a 24%, #f7ae94 50%, #ead9d6 76%, #e2e0e3 100%)" }}>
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
    <div className={cn(card, "flex h-full min-h-[270px] flex-col p-6")}>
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
    <div className="relative flex h-full min-h-[270px] flex-col overflow-hidden rounded-[28px] p-6" style={{ background: "radial-gradient(110% 90% at 50% 110%, #1f8a2a 0%, #45a83f 30%, #9fcf7a 55%, #e2dcb6 80%, #ece7d8 100%)" }}>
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

/* Recently shortlisted (same information as the v1 dashboard): candidate, collection, status and match. */
const STATUS: Record<CandidateStatus, { label: string; c: string }> = {
  replied: { label: "Replied", c: "bg-[#e5f74a] text-[#2b3000]" },
  emailed: { label: "Emailed", c: "bg-[#1d1d1d] text-white" },
  "no-email": { label: "No email yet", c: "bg-[#ffe6d6] text-[#a8480f]" },
  new: { label: "Not contacted", c: "bg-white text-[#6a6a6a] shadow-sm" },
};
const TONE_DOT: Record<string, string> = { blue: "bg-[#ff7a3d]", violet: "bg-[#8b6cf0]", amber: "bg-[#f5a524]", green: "bg-[#3cae3f]", rose: "bg-[#e5484d]", slate: "bg-[#8a8a8a]" };

function RecentlyShortlisted() {
  const people = shortlisted.slice(0, 4);
  return (
    <div className={cn(card, "flex h-full flex-col p-6")}>
      <CardHead title="Recently shortlisted" href="/collections" action="View all" />
      <div className="mt-4 flex flex-1 flex-col gap-2">
        {people.map((p) => {
          const col = collections.find((x) => x.id === p.collection)!;
          const st = STATUS[p.status];
          return (
            <Link key={p.id} href={`/candidates/${p.id}`} className="flex flex-1 flex-wrap items-center gap-3 rounded-[20px] bg-white/80 p-3 transition-colors hover:bg-white sm:flex-nowrap">
              <img src={p.avatar} alt="" className="size-10 shrink-0 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] text-[#2a2a2a]">{p.name}</div>
                <div className="truncate text-[11px] text-[#9a9a9a]">{p.title} · {p.company}</div>
              </div>
              <span className="hidden min-w-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#efefef] px-2 py-0.5 text-[10.5px] text-[#6a6a6a] sm:inline-flex">
                <span className={cn("size-1.5 shrink-0 rounded-full", TONE_DOT[col.tone])} />{col.name}
              </span>
              <span className={cn(num, "w-14 shrink-0 text-right text-[26px] leading-none text-[#3a3a3a]")}>{p.match}%</span>
              <span className="flex shrink-0 items-center justify-end gap-2 sm:w-[104px] max-sm:basis-full max-sm:justify-start max-sm:pl-[52px]">
                {/* collection shown here on smaller screens */}
                <span className="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#efefef] px-2 py-1 text-[10.5px] text-[#6a6a6a] sm:hidden">
                  <span className={cn("size-1.5 shrink-0 rounded-full", TONE_DOT[col.tone])} />{col.name}
                </span>
                <span className={cn("whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px]", st.c)}>{st.label}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function OpenRoles() {
  return (
    <div className={cn(card, "flex h-full flex-col p-6")}>
      <CardHead title="Open roles" href="/searches" />
      <div className="mt-4 flex flex-1 flex-col gap-2">
        {searches.map((r) => {
          const live = r.status === "searching";
          return (
            <Link key={r.id} href="/searches" className="flex flex-1 flex-col justify-center rounded-[20px] bg-white/80 p-4 transition-colors hover:bg-white">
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
          <div className="xl:col-span-7"><RecentlyShortlisted /></div>
          <div className="xl:col-span-5"><OpenRoles /></div>
        </div>
        <Activity />
      </div>
    </div>
  );
}
