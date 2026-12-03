/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import localFont from "next/font/local";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, ChevronRight, Mail, MailOpen, Plus, Share2, Upload, UserCheck } from "lucide-react";
import { OptionsMenu } from "@/components/ui/pop";
import { ImportDialog, AddRoleDialog } from "@/components/popups/page-popups";
import { ShareDialog } from "@/components/popups/common-popups";
import { collections, pipelineDays, replyBreakdown, roles, searches, shortlisted, sourced, type CandidateStatus } from "@/lib/mock";
import { cn } from "@/lib/utils";

/*
 * Dashboard v2 — same content as the v1 dashboard, nothing added or removed.
 * Colours and shapes: grey canvas, off-white cards with large radii, lime highlights,
 * soft gradient cards and Geist Pixel (Circle) numbers.
 * Layout: left column (overview, sourced, top matches), middle column (metrics, reply rate,
 * pipeline activity), right column (open roles panel), recently shortlisted underneath.
 */

const pixel = localFont({ src: "../../app/fonts/GeistPixel-Circle.woff2", variable: "--font-pixel", weight: "500", display: "swap" });

const card = "rounded-[28px] bg-[#f6f6f6] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(0,0,0,0.04)]";
const num = "font-[family-name:var(--font-pixel)] tabular-nums tracking-[-0.02em]";
const pillBtn = "inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] text-[#2a2a2a] shadow-sm transition-colors hover:bg-[#fafafa]";

/** Change vs last period: lime when up, soft red when down. */
function Delta({ value, suffix, light }: { value: number; suffix?: string; light?: boolean }) {
  const up = value >= 0;
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5 text-[11.5px]">
      <span className={cn("inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium", up ? "bg-[#e5f74a] text-[#2b3000]" : "bg-[#ffe1dc] text-[#b3261e]")}>
        {up ? <ArrowUpRight className="size-3" strokeWidth={2.5} /> : <ArrowDownRight className="size-3" strokeWidth={2.5} />}
        {up ? "+" : ""}{value}%
      </span>
      {suffix && <span className={light ? "text-white/80" : "text-[#9a9a9a]"}>{suffix}</span>}
    </span>
  );
}

/* --------------------------------------------------------- left column */

function Overview() {
  return (
    <div>
      <h1 className="text-[32px] font-light leading-[1.05] tracking-[-0.035em] text-[#1d1d1d] sm:text-[38px]">Hiring overview</h1>
      <p className="mt-1 max-w-[380px] text-[18px] font-light leading-snug tracking-[-0.02em] text-[#9a9a9a]">Everything Lasso found, shortlisted and sent for you this month.</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <OptionsMenu
          align="start"
          value="This month"
          options={["This week", "This month", "Last 30 days", "This quarter"]}
          triggerClassName="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-[12.5px] text-[#2a2a2a] shadow-sm hover:bg-[#fafafa]"
        />
        <span className="inline-flex items-center gap-1.5 text-[12px] text-[#8a8a8a]">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#9bc400] opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-[#9bc400]" />
          </span>
          Live updates
        </span>
      </div>
    </div>
  );
}

function Sourced() {
  return (
    <div className="mt-7">
      <div className="flex items-center gap-2 text-[12.5px] text-[#6a6a6a]">
        Candidates sourced
        <span className="rounded-full bg-white px-2 py-0.5 text-[11px] text-[#6a6a6a] shadow-sm">{searches.length} searches</span>
      </div>
      <div className="mt-2 flex items-end gap-3">
        <span className={cn(num, "text-[64px] leading-none text-[#1d1d1d]")}>{sourced.total.toLocaleString("en-US")}</span>
        <span className="mb-1.5 flex flex-col gap-1">
          <Delta value={sourced.delta} />
          <span className="text-[11.5px] text-[#9a9a9a]"><span className={cn(num, "text-[#2a2a2a]")}>{sourced.strong}</span> strong matches</span>
        </span>
      </div>

      {/* each search as a soft segment, filled to its progress */}
      <div className="mt-5 grid grid-cols-2 gap-2">
        {searches.map((s) => {
          const live = s.status === "searching";
          return (
            <Link key={s.id} href={`/search/${s.id}`} className="group rounded-[18px] bg-white/70 p-3 transition-colors hover:bg-white">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[11.5px] text-[#2a2a2a]">{s.title}</span>
                <span className={cn("size-1.5 shrink-0 rounded-full", live ? "animate-pulse bg-[#ff7a3d]" : "bg-[#3cae3f]")} />
              </div>
              <div className="mt-2.5 h-5 overflow-hidden rounded-full bg-[#ececec]">
                <div className={cn("flex h-full items-center justify-end rounded-full pr-1.5", live ? "bg-gradient-to-r from-[#ffd9c2] to-[#ff7a3d]" : "bg-gradient-to-r from-[#d9efc8] to-[#3cae3f]")} style={{ width: `${Math.max(s.progress * 100, 18)}%` }}>
                  <span className="size-2.5 rounded-full bg-white" />
                </div>
              </div>
              <div className="mt-1.5 text-[10.5px] text-[#9a9a9a]"><span className={cn(num, "text-[#4a4a4a]")}>{s.strong}</span> strong</div>
            </Link>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/search/new" className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1d] px-4 py-2 text-[12px] text-white hover:bg-black"><Plus className="size-3.5" />New search</Link>
        <ImportDialog triggerClassName={pillBtn} trigger={<><Upload className="size-3.5 text-[#6a6a6a]" />Import list</>} />
        <ShareDialog title="Share hiring report" link="report-nov" triggerClassName={pillBtn} trigger={<><Share2 className="size-3.5 text-[#6a6a6a]" />Share report</>} />
      </div>
    </div>
  );
}

const MATCH_BG = [
  "radial-gradient(120% 100% at 30% 110%, #2f9a37 0%, #6bbd4f 35%, #c9dc9a 65%, #efe2c4 100%)",
  "radial-gradient(110% 100% at 70% 100%, #ff7a1a 0%, #ffa45a 35%, #f6cbb0 65%, #e3dcdc 100%)",
  "radial-gradient(110% 100% at 50% 100%, #e83a52 0%, #f27a8f 35%, #f5b9c5 65%, #ede0e3 100%)",
];

function TopMatches() {
  const top = shortlisted.slice(0, 3);
  return (
    <div className="mt-8">
      <div className="flex items-end justify-between border-b border-black/[0.07] pb-2">
        <div className="flex items-center gap-2">
          <span className="text-[14px] text-[#1d1d1d]">Top matches</span>
          <span className="text-[11.5px] text-[#9a9a9a]">Best of this week</span>
        </div>
        <Link href="/search/s1" className="grid size-8 place-items-center rounded-full bg-white shadow-sm hover:bg-[#fafafa]" aria-label="Open top matches"><ArrowUpRight className="size-4" /></Link>
      </div>
      <div className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {top.map((c, i) => (
          <Link key={c.id} href={`/candidates/${c.id}`} className="flex min-h-[200px] w-[200px] shrink-0 snap-start flex-col rounded-[24px] p-4 text-white transition-transform hover:-translate-y-0.5 sm:w-auto" style={{ background: MATCH_BG[i] }}>
            <img src={c.avatar} alt="" className="size-9 rounded-full object-cover ring-2 ring-white/50" />
            <div className="mt-2 leading-tight">
              <div className="text-[12.5px] text-[#2a2a2a]">{c.name}</div>
              <div className="truncate text-[10.5px] text-[#2a2a2a]/60">{c.company}</div>
            </div>
            <div className="mt-auto">
              <div className="text-[10.5px] text-white/85">Match</div>
              <div className={cn(num, "text-[40px] leading-none")}>{c.match}%</div>
              <div className="mt-2 h-1 rounded-full bg-white/30"><div className="h-full rounded-full bg-white" style={{ width: `${c.match}%` }} /></div>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {([["Design", 38], ["Engineering", 21], ["Growth", 17]] as const).map(([k, v]) => (
          <div key={k} className="rounded-[18px] bg-white/70 px-3 py-2">
            <div className="text-[10.5px] text-[#9a9a9a]">{k}</div>
            <div className={cn(num, "text-[20px] leading-tight text-[#2a2a2a]")}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------ middle column */

function SmallMetric({ icon: Icon, label, value, delta }: { icon: React.ElementType; label: string; value: string; delta: number }) {
  return (
    <div className={cn(card, "flex aspect-square min-h-[170px] flex-col p-5 sm:aspect-auto xl:aspect-square")}>
      <div className="flex items-start justify-between">
        <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm"><Icon className="size-4 text-[#4a4a4a]" /></span>
        <span className="text-right text-[11.5px] text-[#9a9a9a]">vs last month</span>
      </div>
      <div className="mt-3 text-[13px] text-[#2a2a2a]">{label}</div>
      <div className="mt-auto flex items-end justify-between gap-2">
        <span className={cn(num, "text-[44px] leading-none text-[#2a2a2a]")}>{value}</span>
        <span className="mb-1"><Delta value={delta} /></span>
      </div>
    </div>
  );
}

function ReplyRate() {
  return (
    <div className={cn(card, "p-5")}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm"><MailOpen className="size-4 text-[#4a4a4a]" /></span>
          <div>
            <div className="text-[13px] text-[#2a2a2a]">Reply rate</div>
            <Delta value={12.2} suffix="vs last month" />
          </div>
        </div>
        <span className={cn(num, "text-[40px] leading-none text-[#2a2a2a]")}>18%</span>
      </div>
      <div className="mt-4 flex gap-1">
        {replyBreakdown.map((s, i) => (
          <div key={s.key} style={{ width: `${s.pct}%` }}>
            <div className="mb-1.5 text-[10.5px]">
              {i === 0 ? <span className="inline-flex h-4 items-center rounded-full bg-[#e5f74a] px-1.5 font-medium text-[#2b3000]">{s.pct}%</span> : <span className="inline-block h-4 leading-4 text-[#9a9a9a]">{s.pct}%</span>}
            </div>
            <div className={cn("h-2 rounded-full", i === 0 ? "bg-[#ff7a3d]" : i === 1 ? "bg-[#2a2a2a]" : "bg-[#dcdcdc]")} />
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
        {replyBreakdown.map((s, i) => (
          <span key={s.key} className="inline-flex items-center gap-1.5 text-[11px] text-[#8a8a8a]">
            <span className={cn("size-1.5 rounded-full", i === 0 ? "bg-[#ff7a3d]" : i === 1 ? "bg-[#2a2a2a]" : "bg-[#cfcfcf]")} />{s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

const LEGEND = [
  { key: "replied", label: "Replied", c: "bg-[#ff7a3d]" },
  { key: "contacted", label: "Contacted", c: "bg-[#2a2a2a]" },
  { key: "shortlisted", label: "Shortlisted", c: "bg-[#cfcfcf]" },
] as const;
const totalOf = (d: (typeof pipelineDays)[number]) => d.shortlisted + d.contacted + d.replied;
const ROWS = Math.max(...pipelineDays.map(totalOf));

/** One column per day, one rounded square per candidate. Hover a day to read it. */
function PipelineActivity() {
  const today = pipelineDays.length - 1;
  const [active, setActive] = useState(today);
  const sum = pipelineDays.reduce((a, d) => a + d.contacted + d.replied, 0);
  const d = pipelineDays[active];
  return (
    <div className={cn(card, "p-5")}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[13px] text-[#2a2a2a]">Pipeline activity</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className={cn(num, "text-[30px] leading-none text-[#2a2a2a]")}>{sum}</span>
            <span className="text-[11.5px] text-[#9a9a9a]">contacted</span>
            <Delta value={8.6} suffix="vs last 14 days" />
          </div>
        </div>
        <OptionsMenu align="end" width={160} value="14 days" options={["7 days", "14 days", "30 days"]} triggerClassName="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-white px-3 text-[11.5px] text-[#4a4a4a] shadow-sm hover:bg-[#fafafa]" />
      </div>
      <div className="@container mt-5" onMouseLeave={() => setActive(today)}>
        <div className="flex justify-between gap-1" style={{ ["--cell" as string]: "clamp(8px, calc((100cqw - 13 * 4px) / 14), 16px)" }}>
          {pipelineDays.map((day, i) => {
            const cells = [...Array(day.replied).fill(LEGEND[0].c), ...Array(day.contacted).fill(LEGEND[1].c), ...Array(day.shortlisted).fill(LEGEND[2].c)];
            const on = i === active;
            return (
              <button key={day.day} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} aria-label={`${day.day}: ${day.shortlisted} shortlisted, ${day.contacted} contacted, ${day.replied} replied`} className="flex flex-col items-center">
                <div className="flex flex-col-reverse gap-1">
                  {Array.from({ length: ROWS }).map((_, r) => <span key={r} className={cn("rounded-full transition-opacity", cells[r] ?? "bg-[#ececec]", !on && cells[r] && "opacity-80")} style={{ width: "var(--cell)", height: "var(--cell)" }} />)}
                </div>
                <span className={cn("mt-2 text-[10px]", on ? "rounded-full bg-[#e5f74a] px-1.5 text-[#2b3000]" : "text-[#aaa]", i % 2 === 1 && !on && "max-sm:invisible")}>{day.day.split(" ")[1]}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-black/[0.06] pt-2.5 text-[11.5px]">
          <span className="flex flex-wrap gap-x-3 gap-y-1">
            {LEGEND.map((l) => (
              <span key={l.key} className="inline-flex items-center gap-1.5">
                <span className={cn("size-2 rounded-full", l.c)} />
                <span className={cn(num, "text-[#2a2a2a]")}>{d[l.key]}</span>
                <span className="text-[#9a9a9a]">{l.label.toLowerCase()}</span>
              </span>
            ))}
          </span>
          <span className="text-[#9a9a9a]">{d.day}</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------- right column */

/** Open roles in a tall gradient panel; each role's shortlist shown as filled slots out of its target. */
function OpenRoles() {
  const totalShort = roles.reduce((n, r) => n + r.shortlisted, 0);
  const totalTarget = roles.reduce((n, r) => n + r.target, 0);
  const totalPct = Math.round((totalShort / totalTarget) * 100);
  return (
    <section className="relative flex h-full flex-col overflow-hidden rounded-[32px] p-5" style={{ background: "radial-gradient(90% 60% at 100% 0%, #c9e3a0 0%, transparent 60%), radial-gradient(80% 60% at 0% 100%, #f6b39f 0%, transparent 65%), radial-gradient(70% 50% at 100% 100%, #f3a7b8 0%, transparent 60%), #ebe6e1" }}>
      <div className="flex items-center justify-between gap-3">
        <div className="text-[18px] font-light tracking-[-0.02em] text-[#1d1d1d]">Open roles</div>
        <AddRoleDialog
          triggerClassName="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1d] py-1.5 pl-1.5 pr-3.5 text-[12px] text-white hover:bg-black"
          trigger={<><span className="grid size-5 place-items-center rounded-full bg-white text-[#1d1d1d]"><Plus className="size-3" strokeWidth={2.5} /></span>Add role</>}
        />
      </div>

      <div className="mt-5 flex items-end gap-2">
        <span className={cn(num, "text-[48px] leading-none text-[#1d1d1d]")}>{totalShort}</span>
        <span className="mb-1 text-[12px] text-[#6a6a6a]">of {totalTarget} shortlisted across {roles.length} roles</span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="relative h-1.5 flex-1 rounded-full bg-white/60"><span className="absolute inset-y-0 left-0 rounded-full bg-[#1d1d1d]" style={{ width: `${totalPct}%` }} /></div>
        <span className={cn(num, "text-[13px] text-[#2a2a2a]")}>{totalPct}%</span>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        {roles.map((r) => {
          const pct = Math.round((r.shortlisted / r.target) * 100);
          return (
            <Link key={r.id} href={`/search/${r.id}`} className="group flex flex-col rounded-[22px] bg-white/55 p-4 backdrop-blur-md transition-colors hover:bg-white/75">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-[13px] text-[#1d1d1d]">{r.title}</div>
                  <div className="mt-0.5 text-[11px] text-[#6a6a6a]"><span className={cn(num, "text-[#1d1d1d]")}>{r.shortlisted}</span> / {r.target} · {pct}%</div>
                </div>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/80 text-[#6a6a6a] group-hover:text-[#1d1d1d]"><ChevronRight className="size-3.5" /></span>
              </div>
              <div className="mt-3 grid grid-cols-10 gap-1.5">
                {Array.from({ length: r.target }).map((_, k) => (
                  <span key={k} className={cn("grid aspect-square place-items-center rounded-[8px]", k < r.shortlisted ? "bg-white shadow-sm" : "bg-white/35")}>
                    {k < r.shortlisted && <span className="grid size-3.5 place-items-center rounded-full bg-[#e5f74a]"><Check className="size-2 text-[#2b3000]" strokeWidth={3.5} /></span>}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- bottom */

const STATUS: Record<CandidateStatus, { label: string; c: string }> = {
  new: { label: "Not contacted", c: "bg-white text-[#6a6a6a]" },
  emailed: { label: "Emailed", c: "bg-[#2a2a2a] text-white" },
  replied: { label: "Replied", c: "bg-[#e5f74a] text-[#2b3000]" },
  "no-email": { label: "No email yet", c: "bg-[#ffe6d6] text-[#a8480f]" },
};
const DOT: Record<string, string> = { blue: "bg-[#5b8def]", violet: "bg-[#8b6cf0]", amber: "bg-[#f5a524]", green: "bg-[#3cae3f]", rose: "bg-[#e5484d]", slate: "bg-[#8a8a8a]" };

function RecentlyShortlisted() {
  return (
    <div className={cn(card, "@container p-3 sm:p-4")}>
      <div className="flex items-center justify-between px-2 pb-2 pt-1">
        <div className="flex items-center gap-2 text-[14px] text-[#1d1d1d]"><UserCheck className="size-4 text-[#6a6a6a]" />Recently shortlisted</div>
        <Link href="/collections" className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[12px] text-[#2a2a2a] shadow-sm hover:bg-[#fafafa]">View all <ChevronRight className="size-3" /></Link>
      </div>
      <div className="space-y-1.5">
        {shortlisted.slice(0, 4).map((c) => {
          const col = collections.find((x) => x.id === c.collection)!;
          return (
            <Link key={c.id} href={`/candidates/${c.id}`} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-[18px] bg-white/70 px-3 py-2.5 transition-colors hover:bg-white @3xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto_minmax(0,200px)_auto]">
              <span className="flex min-w-0 items-center gap-3">
                <img src={c.avatar} alt="" className="size-9 shrink-0 rounded-full object-cover" />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-[13px] text-[#1d1d1d]">{c.name}</span>
                  <span className="block truncate text-[11px] text-[#9a9a9a]">{c.title} · {c.company}</span>
                </span>
              </span>
              <span className="hidden min-w-0 items-center gap-2 text-[12px] text-[#6a6a6a] @3xl:flex"><span className={cn("size-1.5 shrink-0 rounded-full", DOT[col.tone])} /><span className="truncate">{col.name}</span></span>
              <span className={cn("whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] shadow-sm", STATUS[c.status].c)}>{STATUS[c.status].label}</span>
              <span className="flex items-center gap-2.5">
                <span className="hidden h-1.5 flex-1 rounded-full bg-black/[0.07] @3xl:block"><span className="block h-full rounded-full bg-[#ff7a3d]" style={{ width: `${c.match}%` }} /></span>
                <span className={cn(num, "w-10 text-right text-[15px] text-[#2a2a2a]")}>{c.match}%</span>
              </span>
              <ChevronRight className="hidden size-4 text-[#bbb] @3xl:block" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- page */

export function OverviewV2() {
  return (
    <div className={cn(pixel.variable, "min-h-full flex-1 bg-[#e9e9e9]")}>
      <div className="mx-auto w-full max-w-[1684px] px-4 pb-10 pt-6 lg:px-8 lg:pt-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-12 [&>*]:min-w-0">
          {/* left */}
          <div className="xl:col-span-4">
            <Overview />
            <Sourced />
            <TopMatches />
          </div>
          {/* middle */}
          <div className="flex flex-col gap-4 xl:col-span-4">
            <div className="grid grid-cols-2 gap-4">
              <SmallMetric icon={UserCheck} label="Shortlisted" value="126" delta={8.2} />
              <SmallMetric icon={Mail} label="Emails sent" value="84" delta={-5.3} />
            </div>
            <ReplyRate />
            <PipelineActivity />
          </div>
          {/* right */}
          <div className="lg:col-span-2 xl:col-span-4">
            <OpenRoles />
          </div>
        </div>
        <div className="mt-6"><RecentlyShortlisted /></div>
      </div>
    </div>
  );
}
