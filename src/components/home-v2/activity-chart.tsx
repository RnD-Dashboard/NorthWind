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
  { key: "contacted", label: "Contacted", dot: "bg-[#22c3c9]" },
  { key: "shortlisted", label: "Shortlisted", dot: "bg-ink-700" },
] as const;

/* Bars: 4 per day, heights on a smooth (cosine) curve through the daily values, normalised to 0–1. */
const PER_DAY = 4;
const ups = pipelineDays.map((d) => d.contacted + d.replied);
const downs = pipelineDays.map((d) => d.shortlisted);
const smooth = (arr: number[], x: number) => {
  const i = Math.min(Math.floor(x), arr.length - 1), j = Math.min(i + 1, arr.length - 1), f = x - i;
  const c = (1 - Math.cos(f * Math.PI)) / 2;
  return arr[i] * (1 - c) + arr[j] * c;
};
const UP_MAX = Math.max(...ups), DOWN_MAX = Math.max(...downs);
const BARS = Array.from({ length: pipelineDays.length * PER_DAY }, (_, k) => {
  const x = (k + 0.5) / PER_DAY - 0.5; // position in days, centred on each day
  const cx = Math.max(0, x);
  return { x, up: Math.max(0.08, smooth(ups, cx) / UP_MAX), down: Math.max(0.08, smooth(downs, cx) / DOWN_MAX) };
});

/* Multi-tone outreach bars: teal on the left, through the accent blue, to violet on the right. */
const STOPS = [[0x22, 0xc3, 0xc9], [0x3b, 0x7b, 0xf6], [0x8b, 0x5c, 0xf6]];
const hue = (t: number) => {
  const s = t * (STOPS.length - 1), i = Math.min(Math.floor(s), STOPS.length - 2), f = s - i;
  return `rgb(${STOPS[i].map((c, n) => Math.round(c + (STOPS[i + 1][n] - c) * f)).join(",")})`;
};
const HUES = BARS.map((_, k) => hue(k / (BARS.length - 1)));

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
        <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-gradient-to-r from-[#22c3c9] via-brand-500 to-[#8b5cf6]" />Outreach (contacted + replied)</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-ink-700" />Shortlisted</span>
      </div>

      {/* waveform: one continuous row of thin, evenly spaced bars. Outreach (contacted + replied) rises
          above the centre line, shortlisted hangs below it. Heights follow a smooth curve through the
          daily values; the colour fades in around the hovered day. */}
      <div className="relative mt-5 flex min-h-[220px] flex-1 flex-col" onMouseLeave={() => setActive(today)}>
        <div className="relative flex flex-1">
          <div className="absolute inset-0 flex items-stretch justify-between">
            {BARS.map((b, k) => {
              const w = Math.max(0, 1 - Math.abs(b.x - active) / 1.6); // 1 at the hovered day, fading to 0
              return (
                <span key={k} className="flex w-[3px] flex-col sm:w-1">
                  <span className="flex flex-1 items-end pb-[3px]">
                    <span className="w-full rounded-full transition-[background-color,opacity] duration-300" style={{ height: `${b.up * 96}%`, backgroundColor: `color-mix(in srgb, ${HUES[k]} ${Math.round(28 + w * 72)}%, #f3f3f3)` }} />
                  </span>
                  <span className="flex flex-1 items-start pt-[3px]">
                    <span className="w-full rounded-full transition-[background-color] duration-300" style={{ height: `${b.down * 80}%`, backgroundColor: w > 0 ? `color-mix(in srgb, #3a3a3a ${Math.round(25 + w * 65)}%, #f3f3f3)` : "#efefef" }} />
                  </span>
                </span>
              );
            })}
          </div>
          {/* invisible day columns for hover */}
          <div className="absolute inset-0 flex">
            {pipelineDays.map((day, i) => (
              <button key={day.day} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} aria-label={`${day.day}: ${day.contacted + day.replied} contacted or replied, ${day.shortlisted} shortlisted`} className="h-full flex-1" />
            ))}
          </div>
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
