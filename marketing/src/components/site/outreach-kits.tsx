/* eslint-disable @next/next/no-img-element */
"use client";

import { Check, Clock, Mail, MessageSquareReply, Send, Square } from "lucide-react";
import { DotBar } from "@/components/ui/dot-bar";
import { useInView } from "@/components/site/motion";
import { cn } from "@/lib/utils";

/* Cards for the Outreach page, drawn from the app's Outreach screens (dashboard v2 style). */

const card = "rounded-[24px] border border-black/[0.06] bg-white";
const label = "font-mono text-[10px] uppercase tracking-[0.08em] text-gray-400";

const STEPS = [
  { t: "First email", sent: 12, open: 8, reply: 2 },
  { t: "Follow-up", sent: 9, open: 5, reply: 1 },
  { t: "Last nudge", sent: 6, open: 3, reply: 1 },
];

/** What's working: the sequence's headline numbers, then sent, opened and replied for each step. */
export function OutreachStatsKit({ className }: { className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cn(card, "p-4", className)}>
      <div className="flex items-center justify-between">
        <span className={label}>Product designer outreach</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700"><span className="size-1.5 rounded-full bg-brand-500" />Active</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[["Sent", "84", Send], ["Open rate", "61%", Mail], ["Reply rate", "18%", MessageSquareReply]].map(([t, v, I]) => {
          const Icon = I as typeof Send;
          return (
            <div key={t as string} className="rounded-2xl bg-gray-25 p-3">
              <span className="flex items-center gap-1.5 text-[11px] text-gray-500"><Icon className="size-3" />{t as string}</span>
              <span className="mt-1.5 block text-[22px] leading-none tabular-nums">{v as string}</span>
            </div>
          );
        })}
      </div>
      <div className={cn(label, "mt-5 grid grid-cols-[minmax(0,1fr)_88px_88px] gap-3 px-1")}><span>Step</span><span>Opened</span><span>Replied</span></div>
      <ul className="mt-1">
        {STEPS.map((s, i) => (
          <li key={s.t} className="grid grid-cols-[minmax(0,1fr)_88px_88px] items-center gap-3 border-t border-black/[0.04] px-1 py-2.5 first:border-t-0">
            <span className="flex min-w-0 items-center gap-2">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink-900 text-[10px] text-white">{i + 1}</span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium">{s.t}</span>
                <span className="block text-[11px] text-gray-400">{s.sent} sent</span>
              </span>
            </span>
            <span className="flex items-center gap-1.5"><DotBar pct={inView ? Math.round((s.open / s.sent) * 100) : 0} className="flex-1" /><span className="text-[11px] tabular-nums text-gray-600">{s.open}</span></span>
            <span className="flex items-center gap-1.5"><DotBar pct={inView ? Math.round((s.reply / s.sent) * 100) : 0} className="flex-1" /><span className="text-[11px] tabular-nums text-gray-600">{s.reply}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Step 1: a first email with the variables that make it personal. */
export function WriteMini() {
  return (
    <div className={cn(card, "w-full p-4")}>
      <div className={label}>First email</div>
      <div className="mt-3 rounded-xl bg-gray-25 px-3 py-2 text-[12px] text-gray-700">Product design at <span className="rounded bg-brand-50 px-1 text-brand-700">{"{Company}"}</span>? A quick idea</div>
      <p className="mt-3 px-1 text-[12px] leading-relaxed text-gray-600">
        Hi <span className="rounded bg-brand-50 px-1 text-brand-700">{"{First name}"}</span>, I came across your work at <span className="rounded bg-brand-50 px-1 text-brand-700">{"{Company}"}</span> and really liked how you approached billing flows…
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5 px-1">
        {["First name", "Company", "Role"].map((x) => <span key={x} className="rounded-full border border-black/[0.06] px-2.5 py-1 text-[11px] text-gray-600">{x}</span>)}
      </div>
    </div>
  );
}

/** Step 2: the wait and the send window. */
export function ScheduleMini() {
  return (
    <div className={cn(card, "w-full p-4")}>
      <div className={label}>Delivery</div>
      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/[0.06] px-3 py-1.5 text-[12px] text-gray-700"><Clock className="size-3.5 text-gray-400" />Wait 3 days, then send if no reply</div>
      <dl className="mt-3 divide-y divide-black/[0.04] text-[12px]">
        <div className="flex items-center justify-between py-2"><dt className="text-gray-500">Send between</dt><dd className="flex items-center gap-1.5"><span className="rounded-full bg-gray-25 px-2 py-0.5">09:00</span>–<span className="rounded-full bg-gray-25 px-2 py-0.5">17:00</span></dd></div>
        <div className="flex items-center justify-between py-2"><dt className="text-gray-500">Business days only</dt><dd><span className="flex h-4 w-7 items-center justify-end rounded-full bg-ink-900 p-0.5"><span className="size-3 rounded-full bg-white" /></span></dd></div>
        <div className="flex items-center justify-between py-2"><dt className="text-gray-500">Daily limit</dt><dd>50 emails a day</dd></div>
      </dl>
    </div>
  );
}

/** Step 3: a reply arrives and the sequence stops for that person. */
export function ReplyMini() {
  return (
    <div className={cn(card, "w-full p-4")}>
      <div className="flex items-center gap-2.5">
        <img src="/avatars/a5.jpg" alt="" className="size-8 rounded-full object-cover" />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-medium">Maya Chen</span>
          <span className="block truncate text-[11px] text-gray-500">Re: Product design at Loom? A quick idea</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700"><Check className="size-3" />Replied</span>
      </div>
      <p className="mt-3 rounded-xl bg-gray-25 px-3 py-2 text-[12px] leading-relaxed text-gray-700">&ldquo;Happy to chat on Thursday. Does 2pm work?&rdquo;</p>
      <div className="mt-3 flex items-center gap-2 px-1 text-[11px] text-gray-500"><Square className="size-3 fill-gray-300 text-gray-300" />Follow-ups stopped for Maya</div>
    </div>
  );
}
