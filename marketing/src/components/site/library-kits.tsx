/* eslint-disable @next/next/no-img-element */
"use client";

import { Check, Code, Mail, MessageSquareReply, PenTool, Share2, TrendingUp, Users } from "lucide-react";
import { FadeIn } from "@/components/site/motion";
import { cn } from "@/lib/utils";

/* Cards for the Library page, drawn from the app's Library screens (dashboard v2 style). */

const card = "rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_24px_48px_-28px_rgba(16,24,40,0.45)]";
const label = "font-mono text-[10px] uppercase tracking-[0.08em] text-gray-400";

const COLLECTIONS = [
  { t: "Product Designers — SF", n: 12, I: PenTool, c: "bg-brand-50 text-brand-600" },
  { t: "Backend · Go", n: 9, I: Code, c: "bg-violet-50 text-violet-600" },
  { t: "Growth leads", n: 7, I: TrendingUp, c: "bg-amber-50 text-amber-600" },
  { t: "Design leadership", n: 5, I: Users, c: "bg-green-50 text-green-600" },
];

const PEOPLE = [
  { n: "Maya Chen", r: "Senior Product Designer · Loom", e: "maya@loom.com", s: "Replied", c: "bg-green-50 text-green-700", a: 5 },
  { n: "Daniel Reyes", r: "Senior UX Designer · Intercom", e: "daniel@intercom.io", s: "Opened", c: "bg-violet-50 text-violet-700", a: 2 },
  { n: "Emma Larsen", r: "Design Lead · Mixpanel", e: "emma@mixpanel.com", s: "Emailed", c: "bg-brand-50 text-brand-700", a: 11 },
  { n: "Jonah Park", r: "Product Designer · Notion", e: "jonah@notion.so", s: "Emailed", c: "bg-brand-50 text-brand-700", a: 8 },
  { n: "Sofia Alvarez", r: "Senior Designer · Figma", e: "Finding…", s: "Not contacted", c: "bg-gray-100 text-gray-600", a: 3 },
  { n: "Marcus Lee", r: "Product Designer · Linear", e: "Finding…", s: "Not contacted", c: "bg-gray-100 text-gray-600", a: 4 },
  { n: "Leila Haddad", r: "UX Lead · Airtable", e: "—", s: "Not contacted", c: "bg-gray-100 text-gray-600", a: 7 },
];

/**
 * Hero collage, built as one group in the middle of the painting: the collection window in the centre
 * (running off the bottom edge like the product shots), collections on its left and what happened
 * next on its right, each 24px away so the group reads as one block.
 */
export function LibraryCollage() {
  return (
    <div className="relative flex flex-col gap-3 p-4 sm:p-8 lg:block lg:h-full lg:p-0">
      {/* Centre: the collection */}
      <FadeIn delay={400} className="order-2 lg:absolute lg:left-1/2 lg:top-14 lg:w-[560px] lg:-translate-x-1/2">
        <div className={cn(card, "overflow-hidden lg:rounded-b-none")}>
          <div className="flex items-center justify-between border-b border-black/[0.06] px-5 py-4">
            <span>
              <span className="block text-[15px] font-medium">Product Designers — SF</span>
              <span className="mt-0.5 block text-[12px] text-gray-500">12 candidates · shared with your team</span>
            </span>
            <span className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink-900 px-3 text-[12px] font-medium text-white"><Mail className="size-3.5" />Find emails</span>
          </div>
          <div className={cn(label, "hidden grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] gap-4 px-5 pb-1 pt-3 sm:grid")}><span>Candidate</span><span>Email</span><span className="w-[92px]">Status</span></div>
          <ul className="px-2 pb-2">
            {PEOPLE.map((p, i) => (
              <li key={p.n} className={cn("fx-pop grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl px-3 py-2.5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] [&+&]:border-t [&+&]:border-black/[0.04]", i > 4 && "max-lg:hidden")} style={{ animationDelay: `${600 + i * 90}ms` }}>
                <span className="flex min-w-0 items-center gap-2.5">
                  <img src={`/avatars/a${p.a}.jpg`} alt="" className="size-8 shrink-0 rounded-full object-cover" />
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-medium">{p.n}</span>
                    <span className="block truncate text-[11px] text-gray-500">{p.r}</span>
                  </span>
                </span>
                <span className="hidden truncate text-[12px] text-gray-600 sm:block">{p.e}</span>
                <span className={cn("inline-flex h-6 w-[92px] items-center justify-center rounded-full text-[11px] font-medium", p.c)}>{p.s}</span>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>

      {/* Left: collections */}
      <FadeIn delay={700} className="order-1 lg:absolute lg:left-[calc(50%-554px)] lg:top-[150px] lg:w-[250px]">
        <div className={cn(card, "p-3")}>
          <div className={cn(label, "px-2 pb-2 pt-1")}>Collections</div>
          <ul className="space-y-1">
            {COLLECTIONS.map((c, i) => (
              <li key={c.t} className={cn("flex items-center gap-2.5 rounded-xl px-2 py-2", i === 0 && "bg-gray-25")}>
                <span className={cn("grid size-7 place-items-center rounded-lg", c.c)}><c.I className="size-3.5" strokeWidth={1.75} /></span>
                <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{c.t}</span>
                <span className="text-[12px] text-gray-400 tabular-nums">{c.n}</span>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>

      {/* Right: what happened next */}
      <div className="order-3 flex flex-col gap-3 lg:absolute lg:left-[calc(50%+304px)] lg:top-[100px] lg:w-[260px]">
        {[
          { I: Mail, t: "Work emails found", s: "9 of 12 in one click", c: "bg-brand-50 text-brand-600" },
          { I: MessageSquareReply, t: "3 replied this week", s: "Straight to your Gmail", c: "bg-green-50 text-green-600" },
          { I: Share2, t: "Shared with the team", s: "Priya and 2 others viewed", c: "bg-violet-50 text-violet-600" },
        ].map((x, i) => (
          <FadeIn key={x.t} delay={900 + i * 150}>
            <div className={cn(card, "flex items-center gap-3 p-3")}>
              <span className={cn("grid size-9 place-items-center rounded-xl", x.c)}><x.I className="size-4" strokeWidth={1.75} /></span>
              <span>
                <span className="block text-[13px] font-medium">{x.t}</span>
                <span className="block text-[12px] text-gray-500">{x.s}</span>
              </span>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

/** Step 1: a search result saved to a collection. */
export function SaveMini() {
  return (
    <div className={cn(card, "w-full max-w-[300px] p-3")}>
      {[["Maya Chen", "Senior Product Designer · Loom", 5, true], ["Daniel Reyes", "Senior UX Designer · Intercom", 2, false]].map(([n, r, a, saved]) => (
        <div key={n as string} className="flex items-center gap-2.5 rounded-xl px-2 py-2 [&+&]:border-t [&+&]:border-black/[0.04]">
          <img src={`/avatars/a${a}.jpg`} alt="" className="size-8 rounded-full object-cover" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-medium">{n}</span>
            <span className="block truncate text-[11px] text-gray-500">{r}</span>
          </span>
          {saved
            ? <span className="inline-flex h-7 items-center gap-1 rounded-full bg-green-50 px-2.5 text-[11px] font-medium text-green-700"><Check className="size-3" />Saved</span>
            : <span className="inline-flex h-7 items-center rounded-full bg-ink-900 px-2.5 text-[11px] font-medium text-white">Save</span>}
        </div>
      ))}
    </div>
  );
}

/** Step 2: work emails found for the people in a collection. */
export function EmailMini() {
  return (
    <div className={cn(card, "w-full max-w-[300px] p-3")}>
      <div className={cn(label, "px-2 pb-2 pt-1")}>Find emails</div>
      {[["maya@loom.com", 5], ["daniel@intercom.io", 2], ["emma@mixpanel.com", 11]].map(([e, a]) => (
        <div key={e} className="flex items-center gap-2.5 px-2 py-1.5">
          <img src={`/avatars/a${a}.jpg`} alt="" className="size-6 rounded-full object-cover" />
          <span className="min-w-0 flex-1 truncate text-[12px] text-gray-700">{e}</span>
          <span className="grid size-5 place-items-center rounded-full bg-green-500 text-white"><Check className="size-3" strokeWidth={3} /></span>
        </div>
      ))}
    </div>
  );
}

/** Step 3: where every person in the collection stands. */
export function StatusMini() {
  return (
    <div className={cn(card, "w-full max-w-[300px] p-3")}>
      <div className={cn(label, "px-2 pb-2 pt-1")}>Status</div>
      {[["Not contacted", 4, "bg-gray-300"], ["Emailed", 5, "bg-brand-500"], ["Opened", 3, "bg-violet-500"], ["Replied", 3, "bg-green-500"]].map(([t, n, c]) => (
        <div key={t as string} className="flex items-center gap-2.5 px-2 py-1.5">
          <span className={cn("size-2 rounded-full", c as string)} />
          <span className="flex-1 text-[12px] text-gray-700">{t}</span>
          <span className="text-[12px] font-medium tabular-nums">{n}</span>
        </div>
      ))}
    </div>
  );
}
