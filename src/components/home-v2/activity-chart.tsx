"use client";

import { useState } from "react";
import { Card, Delta } from "@/components/ui/delta";
import { OptionsMenu } from "@/components/ui/pop";
import { pipelineDays } from "@/lib/mock";
import { cn } from "@/lib/utils";

/*
 * Pipeline activity (v2): a mirrored waveform (style from the "My balance" reference).
 * Bars above the line are outreach (contacted + replied), below are shortlisted. The hovered day
 * (today by default) and its neighbours are coloured; the rest stay light grey.
 */
const SEG = [
  { key: "replied", label: "Replied", dot: "bg-brand-500" },
  { key: "contacted", label: "Contacted", dot: "bg-brand-200" },
  { key: "shortlisted", label: "Shortlisted", dot: "bg-ink-700" },
] as const;

const UP_MAX = Math.max(...pipelineDays.map((d) => d.contacted + d.replied));
const DOWN_MAX = Math.max(...pipelineDays.map((d) => d.shortlisted));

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
        <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-brand-500" />Outreach (contacted + replied)</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-ink-700" />Shortlisted</span>
      </div>

      {/* waveform: outreach above the centre line, shortlisted below. Five evenly spaced bars per day,
          stepping smoothly towards the next day so it reads as one continuous wave. */}
      <div className="relative mt-4 flex min-h-[260px] flex-1 flex-col" onMouseLeave={() => setActive(today)}>
        <div className="flex flex-1 items-stretch justify-between gap-[3px]">
          {pipelineDays.map((day, i) => {
            const next = pipelineDays[Math.min(i + 1, pipelineDays.length - 1)];
            const up = day.contacted + day.replied, upN = next.contacted + next.replied;
            const dist = Math.abs(i - active);
            const tone = dist === 0 ? 2 : dist === 1 ? 1 : 0;
            const upC = ["bg-gray-200", "bg-brand-200", "bg-brand-500"][tone];
            const downC = ["bg-gray-100", "bg-gray-300", "bg-ink-700"][tone];
            return (
              <button
                key={day.day}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-label={`${day.day}: ${up} contacted or replied, ${day.shortlisted} shortlisted`}
                className="flex min-w-0 flex-1 justify-between gap-[3px]"
              >
                {[0, 0.2, 0.4, 0.6, 0.8].map((f) => {
                  const u = up + (upN - up) * f, dn = day.shortlisted + (next.shortlisted - day.shortlisted) * f;
                  return (
                    <span key={f} className="flex w-full max-w-[5px] flex-col">
                      <span className="flex flex-1 items-end pb-[2px]"><span className={cn("w-full rounded-full transition-colors duration-200", upC)} style={{ height: `${Math.max(u / UP_MAX, 0.06) * 92}%` }} /></span>
                      <span className="flex flex-1 items-start pt-[2px]"><span className={cn("w-full rounded-full transition-colors duration-200", downC)} style={{ height: `${Math.max(dn / DOWN_MAX, 0.06) * 92}%` }} /></span>
                    </span>
                  );
                })}
              </button>
            );
          })}
        </div>
        {/* day labels */}
        <div className="mt-2 flex justify-between gap-[3px]">
          {pipelineDays.map((day, i) => (
            <span key={day.day} className={cn("flex-1 text-center text-[10px] tabular", i === active ? "font-medium text-foreground" : "text-gray-400", i % 2 === 1 && i !== active && "max-sm:invisible")}>{day.day.split(" ")[1]}</span>
          ))}
        </div>
        {/* the hovered day's numbers */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-2.5 text-xs">
          <span className="flex flex-wrap gap-x-3 gap-y-1 tabular">
            {SEG.map((s) => (
              <span key={s.key} className="inline-flex items-center gap-1.5">
                <span className={cn("size-2 rounded-full", s.dot)} />
                <span className="font-medium">{d[s.key]}</span>
                <span className="text-muted-foreground">{s.label.toLowerCase()}</span>
              </span>
            ))}
          </span>
          <span className="text-muted-foreground">{d.day}</span>
        </div>
      </div>
    </Card>
  );
}
