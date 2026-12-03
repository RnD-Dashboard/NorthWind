"use client";

import { useState } from "react";
import { Card, Delta } from "@/components/ui/delta";
import { OptionsMenu } from "@/components/ui/pop";
import { pipelineDays } from "@/lib/mock";
import { cn } from "@/lib/utils";

/*
 * Pipeline activity (v2): one stacked column per day — shortlisted at the bottom, contacted in the
 * middle, replied on top. Other days are pale; the hovered day (today by default) is full colour
 * with diagonal stripes and a tooltip. Style taken from the cash-flow chart reference.
 */
const SEG = [
  { key: "replied", label: "Replied", on: "bg-brand-500", off: "bg-[#fbe2d3]", dot: "bg-brand-500" },
  { key: "contacted", label: "Contacted", on: "bg-ink-900", off: "bg-[#e2e2e2]", dot: "bg-ink-900" },
  { key: "shortlisted", label: "Shortlisted", on: "bg-gray-300", off: "bg-[#f0f0f0]", dot: "bg-gray-300" },
] as const;
const STRIPES = "[background-image:repeating-linear-gradient(135deg,rgba(255,255,255,0.32)_0_2px,transparent_2px_7px)]";

const totalOf = (d: (typeof pipelineDays)[number]) => d.shortlisted + d.contacted + d.replied;
const MAX = Math.ceil(Math.max(...pipelineDays.map(totalOf)) / 2) * 2; // round up to an even number
const TICKS = Array.from({ length: MAX / 2 + 1 }, (_, i) => MAX - i * 2);

export function ActivityChart() {
  const today = pipelineDays.length - 1;
  const [active, setActive] = useState(today);
  const sum = pipelineDays.reduce((a, d) => ({ s: a.s + d.shortlisted, c: a.c + d.contacted, r: a.r + d.replied }), { s: 0, c: 0, r: 0 });
  const d = pipelineDays[active];

  return (
    <Card className="flex w-full flex-1 flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[13px] font-medium">Pipeline activity</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="text-[24px] font-medium leading-none tracking-[-0.02em] tabular">{sum.c + sum.r}</span>
            <span className="text-xs text-muted-foreground">contacted</span>
            <Delta value={8.6} suffix="vs last 14 days" className="rounded-full bg-gray-50 py-0.5 pl-0.5 pr-2" />
          </div>
        </div>
        <OptionsMenu align="end" width={160} value="14 days" options={["7 days", "14 days", "30 days"]} triggerClassName="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border bg-white px-2.5 text-xs text-gray-600 hover:bg-gray-25" />
      </div>

      {/* legend */}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
        {SEG.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5"><span className={cn("size-2 rounded-full", s.dot)} />{s.label}</span>
        ))}
      </div>

      {/* chart */}
      <div className="relative mt-4 flex min-h-[280px] flex-1 gap-3" onMouseLeave={() => setActive(today)}>
        <div className="relative flex-1">
          {/* dashed guides */}
          <div className="absolute inset-x-0 bottom-6 top-2 flex flex-col justify-between">
            {TICKS.map((t) => <span key={t} className="border-t border-dashed border-black/[0.07]" />)}
          </div>
          {/* columns */}
          <div className="absolute inset-x-0 bottom-6 top-2 flex items-end justify-between gap-1.5">
            {pipelineDays.map((day, i) => {
              const on = i === active;
              const parts = [
                { s: SEG[2], v: day.shortlisted },
                { s: SEG[1], v: day.contacted },
                { s: SEG[0], v: day.replied },
              ];
              return (
                <button
                  key={day.day}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-label={`${day.day}: ${day.shortlisted} shortlisted, ${day.contacted} contacted, ${day.replied} replied`}
                  className="relative flex h-full min-w-0 flex-1 flex-col-reverse gap-[3px]"
                >
                  {parts.filter((p) => p.v > 0).map((p) => (
                    <span key={p.s.key} className={cn("w-full rounded-[7px] transition-colors duration-200", on ? cn(p.s.on, STRIPES) : p.s.off)} style={{ height: `calc(${(p.v / MAX) * 100}% - 3px)` }} />
                  ))}
                  {on && <span className="absolute left-1/2 size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-ink-900 ring-2 ring-white" style={{ bottom: `${(totalOf(day) / MAX) * 100}%` }} />}
                </button>
              );
            })}
            {/* tooltip */}
            <div
              className="pointer-events-none absolute z-10 w-[150px] -translate-x-1/2 rounded-xl bg-white p-2.5 text-[11.5px] shadow-[0_10px_30px_-10px_rgba(16,24,40,0.3)] ring-1 ring-black/[0.05] transition-[left,bottom] duration-200"
              style={{ left: `clamp(75px, ${((active + 0.5) / pipelineDays.length) * 100}%, calc(100% - 75px))`, bottom: `calc(${(totalOf(d) / MAX) * 100}% + 14px)` }}
            >
              <div className="mb-1 text-[10.5px] text-gray-400">{d.day}</div>
              {SEG.map((s) => (
                <div key={s.key} className="flex items-center justify-between py-0.5">
                  <span className="inline-flex items-center gap-1.5 text-gray-600"><span className={cn("size-1.5 rounded-full", s.dot)} />{s.label}</span>
                  <span className="font-medium tabular">{d[s.key]}</span>
                </div>
              ))}
            </div>
          </div>
          {/* day labels */}
          <div className="absolute inset-x-0 bottom-0 flex justify-between gap-1.5">
            {pipelineDays.map((day, i) => (
              <span key={day.day} className={cn("flex-1 text-center text-[10px] tabular", i === active ? "font-medium text-foreground" : "text-gray-400", i % 2 === 1 && i !== active && "max-sm:invisible")}>{day.day.split(" ")[1]}</span>
            ))}
          </div>
        </div>
        {/* value axis */}
        <div className="flex flex-col justify-between pb-6 pt-2 text-right text-[10px] text-gray-400 tabular">
          {TICKS.map((t) => <span key={t} className="-translate-y-1/2 leading-none first:translate-y-0 last:translate-y-0">{t}</span>)}
        </div>
      </div>
    </Card>
  );
}
