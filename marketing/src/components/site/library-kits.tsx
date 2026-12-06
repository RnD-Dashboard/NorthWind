/* eslint-disable @next/next/no-img-element */
"use client";

import { Check, Code, FolderKanban, Mail, MessageSquareReply, PenTool, Share2, TrendingUp, Users } from "lucide-react";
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

function Avatars({ n, size = 24, from = 1 }: { n: number; size?: number; from?: number }) {
  return (
    <span className="flex -space-x-1.5">
      {Array.from({ length: n }, (_, i) => (
        <img key={i} src={`/avatars/a${from + i}.jpg`} alt="" className="rounded-full object-cover ring-2 ring-white" style={{ width: size, height: size }} />
      ))}
    </span>
  );
}

/** Hero collage: collections on the left, a save action in the middle, what happened next on the right. */
export function LibraryCollage() {
  return (
    <div className="flex flex-col gap-3 p-4 sm:p-8 lg:block lg:h-full lg:p-0">
      <FadeIn delay={500} className="lg:absolute lg:left-10 lg:top-1/2 lg:w-[270px] lg:-translate-y-1/2">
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

      <FadeIn delay={700} className="lg:absolute lg:bottom-10 lg:left-1/2 lg:w-[400px] lg:-translate-x-1/2">
        <div className={cn(card, "p-4")}>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium">Senior Product Designer</span>
            <span className="rounded-full bg-gray-25 px-2 py-0.5 text-[11px] text-gray-500">12 selected</span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Avatars n={6} size={28} />
            <span className="text-[12px] text-gray-500">+6 more</span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="flex h-9 flex-1 items-center gap-2 rounded-full bg-gray-25 px-3 text-[12px] text-gray-600 ring-1 ring-black/[0.04]">
              <FolderKanban className="size-3.5 text-gray-400" />Product Designers — SF
            </span>
            <span className="inline-flex h-9 items-center rounded-full bg-ink-900 px-4 text-[12px] font-medium text-white">Save</span>
          </div>
        </div>
      </FadeIn>

      <div className="flex flex-col gap-3 lg:absolute lg:right-10 lg:top-10 lg:w-[280px]">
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
      {[["Maya Chen", "Senior Product Designer · Loom", 1, true], ["Daniel Reyes", "Senior UX Designer · Intercom", 2, false]].map(([n, r, a, saved]) => (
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
      {[["maya@loom.com", 1], ["daniel@intercom.io", 2], ["emma@mixpanel.com", 3]].map(([e, a]) => (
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
