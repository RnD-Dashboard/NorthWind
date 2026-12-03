"use client";

import { useState } from "react";
import { Card, Delta } from "./ui";
import { OptionsMenu } from "@/components/ui/pop";
import { pipelineDays } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { HATCH_BLUE, HATCH_GREY } from "./ui";

// Rows follow the busiest day so the grid never has a tall empty band.
const legend = [
  { key: "replied", label: "Replied", className: "bg-[#1852e2]" },
  { key: "contacted", label: "Contacted", className: HATCH_BLUE },
  { key: "shortlisted", label: "Shortlisted", className: HATCH_GREY },
] as const;

const totalOf = (d: (typeof pipelineDays)[number]) => d.shortlisted + d.contacted + d.replied;
const ROWS = Math.max(...pipelineDays.map(totalOf));

/**
 * Square-grid chart: one column per day, one square per candidate,
 * stacked replied → contacted → shortlisted from the bottom.
 * Square size follows the card width (container query units), so cells stay square.
 */
export function ActivityChart() {
  const today = pipelineDays.length - 1;
  const [active, setActive] = useState(today);
  const sum = pipelineDays.reduce(
    (a, d) => ({ s: a.s + d.shortlisted, c: a.c + d.contacted, r: a.r + d.replied }),
    { s: 0, c: 0, r: 0 }
  );
  const d = pipelineDays[active];

  return (
    <Card className="flex w-full flex-1 flex-col">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[13px] font-medium">Pipeline activity</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="text-[24px] font-medium leading-none tracking-[-0.02em] tabular">{sum.c + sum.r}</span>
            <span className="text-xs text-muted-foreground">contacted</span>
            <Delta value={8.6} suffix="vs last 14 days" className="rounded-full bg-white py-0.5 pl-0.5 pr-2" />
          </div>
        </div>
        <OptionsMenu
          align="end"
          width={160}
          value="14 days"
          options={["7 days", "14 days", "30 days"]}
          triggerClassName="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border border-[#e8e8e8] bg-white px-2.5 text-xs text-gray-600 hover:bg-[#f2f2f2]"
        />
      </div>

      <div className="@container mt-auto pt-5" title="Each square is one candidate">
        <div
          className="flex justify-center gap-1"
          style={{ ["--cell" as string]: "clamp(12px, calc((100cqw - 13 * 4px) / 14), 38px)" }}
          onMouseLeave={() => setActive(today)}
        >
          {pipelineDays.map((day, i) => {
            const cells = [
              ...Array(day.replied).fill("bg-[#1852e2]"),
              ...Array(day.contacted).fill(HATCH_BLUE),
              ...Array(day.shortlisted).fill(HATCH_GREY),
            ];
            const on = i === active;
            const total = totalOf(day);
            return (
              <button
                key={day.day}
                data-col={i}
                data-day={day.day}
                data-s={day.shortlisted}
                data-c={day.contacted}
                data-r={day.replied}
                aria-label={`${day.day}: ${day.shortlisted} shortlisted, ${day.contacted} contacted, ${day.replied} replied`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="relative flex flex-col items-center"
              >
                <div className="flex flex-col-reverse gap-1">
                  {Array.from({ length: ROWS }).map((_, r) => (
                    <span
                      key={r}
                      className={cn("rounded-[4px]", cells[r] ?? "bg-[#efefef]")}
                      style={{ width: "var(--cell)", height: "var(--cell)" }}
                    />
                  ))}
                </div>
                {on && (
                  <span
                    data-tag
                    className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1852e2] px-1.5 py-0.5 text-[10px] font-medium text-white shadow-sm"
                    style={{ bottom: `calc(${total} * (var(--cell) + 4px) + 28px)` }}
                  >
                    {total}
                  </span>
                )}
                <span data-label className={cn("mt-2 text-[10px] tabular", on ? "font-medium text-foreground" : "text-gray-400", i % 2 === 1 && !on && "max-sm:invisible")}>
                  {day.day.split(" ")[1]}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#e8e8e8] pt-2.5 text-xs">
          <span className="flex flex-wrap gap-x-3 gap-y-1 tabular">
            {legend.map((l) => (
              <span key={l.key} className="inline-flex items-center gap-1.5">
                <span className={cn("size-2 rounded-[2px]", l.className)} />
                <span data-f={l.key} className="font-medium">{d[l.key]}</span>
                <span className="text-muted-foreground">{l.label.toLowerCase()}</span>
              </span>
            ))}
          </span>
          <span data-f="day" className="text-muted-foreground">{d.day}</span>
        </div>
      </div>
    </Card>
  );
}
