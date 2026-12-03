/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { shortlisted } from "@/lib/mock";

const stack = shortlisted.slice(0, 3).reverse(); // best match ends up in front
const tilt = ["-rotate-[8deg] translate-y-2", "-rotate-2", "rotate-[5deg] translate-y-1"];

/** v2: white card; each fanned profile card has its own colour gradient (Taski scheduler style). */
/* Mesh gradients: a few soft colour blobs layered over a base colour, one palette per card. */
const mesh = (base: string, blobs: [string, string][]) =>
  [...blobs.map(([at, c]) => `radial-gradient(at ${at}, ${c} 0px, transparent 60%)`), base].join(", ");
const GRAD = [
  mesh("#3cc4d8", [["0% 0%", "#7ef0e0"], ["100% 0%", "#6aa8ff"], ["100% 100%", "#8b7bf7"], ["0% 100%", "#22b8cf"]]), // aqua
  mesh("#8b6cf6", [["0% 0%", "#c4a8ff"], ["100% 0%", "#f4a6e6"], ["100% 100%", "#5b6cf6"], ["0% 100%", "#7c4dff"]]), // violet → pink
  mesh("#3b7bf6", [["0% 0%", "#7cc0ff"], ["100% 0%", "#a8b8ff"], ["100% 100%", "#1f4fd8"], ["0% 100%", "#3d8bff"]]), // blue
];

export function TopMatchesCardV2() {
  return (
    <Link
      href="/search/s1"
      className="@container group relative flex min-h-[200px] flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.05),0_4px_12px_-6px_rgba(16,24,40,0.08)]"
    >

      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-[15px] font-medium">Top matches</div>
          <div className="text-xs text-muted-foreground">Best of this week</div>
        </div>
        <span className="grid size-7 place-items-center rounded-full bg-gray-50 text-gray-600 transition-colors group-hover:bg-gray-100">
          <ArrowUpRight className="size-3.5" />
        </span>
      </div>

      {/* fanned profile cards: width, spread and type scale with the card */}
      <div className="relative mt-3 h-[clamp(74px,22cqw,108px)]" style={{ ["--cw" as string]: "clamp(132px, 40cqw, 210px)" }}>
        {stack.map((c, i) => (
          <div
            key={c.id}
            className={`absolute top-1 rounded-xl p-[clamp(8px,2.4cqw,12px)] text-white shadow-[0_10px_20px_-10px_rgba(42,102,232,0.35)] transition-transform duration-300 group-hover:-translate-y-1 ${tilt[i]}`}
            style={{ zIndex: i, width: "var(--cw)", left: `calc((100% - var(--cw)) * ${i / 2})`, background: GRAD[i] }}
          >
            <div className="flex items-center gap-2">
              <img src={c.avatar} alt="" className="size-[clamp(24px,7cqw,34px)] rounded-full object-cover ring-2 ring-white/50" />
              <div className="min-w-0 leading-tight">
                <div className="truncate text-[clamp(11px,3.3cqw,14px)] font-medium">{c.name}</div>
                <div className="truncate text-[clamp(9px,2.7cqw,11px)] text-white/75">{c.company}</div>
              </div>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <div className="h-1 flex-1 rounded-full bg-white/25">
                <div className="h-full rounded-full bg-white" style={{ width: `${c.match}%` }} />
              </div>
              <span className="text-[clamp(9px,2.7cqw,11px)] font-medium tabular">{c.match}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mt-auto grid grid-cols-3 divide-x divide-black/[0.06] pt-3">
        {[["Design", 38], ["Engineering", 21], ["Growth", 17]].map(([k, v]) => (
          <div key={k} className="px-2.5 first:pl-0">
            <div className="text-[11px] text-muted-foreground">{k}</div>
            <div className="text-[15px] font-medium tabular">{v}</div>
          </div>
        ))}
      </div>
    </Link>
  );
}
