import { ArrowUpRight, MailOpen } from "lucide-react";
import { replyBreakdown } from "@/lib/mock";

/* Reply rate (v2): same content as the v1 metric card, on a blue mesh-gradient image. */
/* eslint-disable @next/next/no-img-element */
const SHADE = ["bg-white", "bg-white/60", "bg-white/25"];

export function ReplyRateCard() {
  return (
    <section className="relative isolate flex flex-col overflow-hidden rounded-2xl bg-brand-500 p-4 text-white">
      {/* blue mesh image fills the card */}
      <img src="/images/v2/reply-mesh.webp" alt="" aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full select-none object-cover" />
      {/* a light blue wash on the pale left corners keeps the white text readable */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_80%_at_0%_0%,rgba(30,110,240,0.45),transparent_70%),radial-gradient(80%_70%_at_0%_100%,rgba(30,110,240,0.4),transparent_70%)]" />

      <div className="relative flex items-center gap-2 text-[13px] font-medium">
        <span className="grid size-7 place-items-center rounded-full bg-white/15"><MailOpen className="size-3.5" strokeWidth={1.75} /></span>
        Reply rate
      </div>
      <div className="relative mt-3 text-[24px] font-medium leading-none tracking-[-0.02em] tabular">18%</div>
      <span className="relative mt-2 inline-flex flex-wrap items-center gap-1.5 text-xs">
        <span className="grid size-4 place-items-center rounded-full bg-white text-brand-600"><ArrowUpRight className="size-2.5" strokeWidth={3} /></span>
        <span className="font-medium tabular">+12.2%</span>
        <span className="text-white/70">vs last month</span>
      </span>

      <div className="relative mt-auto pt-4">
        <div className="flex gap-1">
          {replyBreakdown.map((s, i) => (
            <div key={s.key} style={{ width: `${s.pct}%` }}>
              <div className="mb-1.5 text-[10px] tabular">
                {i === 0
                  ? <span className="inline-flex h-4 items-center rounded-full bg-white px-1.5 font-medium text-brand-600">{s.pct}%</span>
                  : <span className="inline-block h-4 leading-4 text-white/75">{s.pct}%</span>}
              </div>
              <div className={`h-1.5 rounded-full ${SHADE[i]}`} />
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
          {replyBreakdown.map((s, i) => (
            <span key={s.key} className="inline-flex items-center gap-1.5 text-[11px] text-white/80">
              <span className={`size-1.5 rounded-full ${SHADE[i]}`} />
              {s.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
