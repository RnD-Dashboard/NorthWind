/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUp, Check, ListChecks, MessageSquareReply, Send, Sparkles, WandSparkles } from "lucide-react";
import { PrimaryCta } from "@/components/site/chrome";
import { BlurText, Eyebrow, FadeIn } from "@/components/site/motion";
import { cn } from "@/lib/utils";

/*
 * Blocks for the solution pages (Startups, Agencies): a split hero with the workflow on a tall painting,
 * three "the hard parts are the same" columns, then one row per kind of team, each with the brief
 * they'd type and the shortlist it returns. Same column, spacing and type as the home page.
 */

const pad = "px-6 sm:px-10";
const sec = "p-6 sm:p-10 lg:px-10 lg:py-14";
const card = "rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_24px_48px_-28px_rgba(16,24,40,0.45)]";
const label = "font-mono text-[10px] uppercase tracking-[0.08em] text-gray-400";

function Painting({ img, className, children }: { img: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[28px]", className)}>
      <img src={img} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-white/10" />
      <div className="relative size-full">{children}</div>
    </div>
  );
}

const FLOW_ICONS = [WandSparkles, ListChecks, Send, MessageSquareReply];

/** Split hero: title at the top and the pitch at the bottom on the left; the four-step workflow on a tall painting on the right. */
export function SolutionHero({ eyebrow, title, sub, img, steps }: { eyebrow: string; title: string; sub: string; img: string; steps: string[] }) {
  return (
    <section className="mx-auto max-w-[1360px] border-x border-black/[0.06] bg-white">
      <div className={cn(pad, "grid grid-cols-[minmax(0,1fr)] gap-10 pb-6 pt-36 sm:pb-10 sm:pt-40 lg:grid-cols-2 lg:gap-14")}>
        <div className="flex flex-col justify-between gap-10 lg:py-2">
          <div>
            <FadeIn><Eyebrow>{eyebrow}</Eyebrow></FadeIn>
            <BlurText as="h1" text={title} className="mt-5 max-w-[560px] text-[40px] leading-[1.04] sm:text-[56px] lg:text-[64px] [text-wrap:balance]" step={20} />
          </div>
          <div>
            <BlurText as="p" by="word" delay={500} step={24} text={sub} className="max-w-[460px] text-[16px] leading-relaxed text-gray-600 sm:text-[17px]" />
            <FadeIn delay={800} className="mt-7 flex flex-wrap gap-2">
              <PrimaryCta>Start free trial</PrimaryCta>
              <Link href="/contact" className="fx-btn inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium ring-1 ring-black/[0.08] hover:bg-gray-25">Book a demo</Link>
            </FadeIn>
          </div>
        </div>
        <FadeIn delay={300}>
          <Painting img={img}>
            <div className="grid min-h-[420px] place-items-center p-6 lg:min-h-[560px]">
              <ol className="relative w-full max-w-[320px] space-y-3">
                <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-white/80" />
                {steps.map((s, i) => {
                  const I = FLOW_ICONS[i % FLOW_ICONS.length];
                  return (
                    <FadeIn key={s} delay={700 + i * 160}>
                      <li className={cn(card, "relative flex items-center gap-3 rounded-full py-2.5 pl-3 pr-5")}>
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-900 text-white"><I className="size-3.5" strokeWidth={1.75} /></span>
                        <span className="text-[14px] font-medium">{s}</span>
                        <span className="ml-auto font-mono text-[10px] text-gray-400">{String(i + 1).padStart(2, "0")}</span>
                      </li>
                    </FadeIn>
                  );
                })}
              </ol>
            </div>
          </Painting>
        </FadeIn>
      </div>
    </section>
  );
}

/** "The hard parts are the same": three paintings, each with one small piece of the product, over a title and a line. */
export function PlatformColumns({ eyebrow, title }: { eyebrow: string; title: string }) {
  const cols = [
    {
      img: "/images/valley.jpg", t: "Finds people job posts miss", d: "Lasso searches public profiles, not just the people applying, so you see the whole market.",
      ui: (
        <div className="grid w-full max-w-[280px] grid-cols-2 gap-2">
          {[["Profiles", 260], ["GitHub", 84], ["Portfolios", 41], ["Imported", 32]].map(([t, n]) => (
            <div key={t} className={cn(card, "flex items-center justify-between rounded-xl px-3 py-2 text-[12px]")}><span>{t}</span><span className="text-gray-400 tabular-nums">{n}</span></div>
          ))}
        </div>
      ),
    },
    {
      img: "/images/lake.jpg", t: "Every match explained", d: "Each person shows the criteria they meet and what Lasso found, so you can decide in seconds.",
      ui: (
        <div className={cn(card, "w-full max-w-[280px] p-3")}>
          <div className="flex items-center gap-2.5">
            <img src="/avatars/a5.jpg" alt="" className="size-8 rounded-full object-cover" />
            <span className="flex-1"><span className="block text-[13px] font-medium">Maya Chen</span><span className="block text-[11px] text-gray-500">Meets 5 of 6 criteria</span></span>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700">97%</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["5+ yrs design", "B2B SaaS", "Figma"].map((x) => <span key={x} className="inline-flex items-center gap-1 rounded-full bg-gray-25 px-2 py-0.5 text-[11px]"><Check className="size-3" />{x}</span>)}
          </div>
        </div>
      ),
    },
    {
      img: "/images/forest.jpg", t: "Sent from your own inbox", d: "Outreach goes out from your Gmail and stops when someone replies, so it always comes from you.",
      ui: (
        <div className={cn(card, "flex w-full max-w-[280px] items-center gap-2.5 rounded-xl px-3 py-2.5")}>
          <span className="grid size-7 place-items-center rounded-full bg-green-50 text-green-600"><MessageSquareReply className="size-3.5" /></span>
          <span className="flex-1 text-[12px]"><span className="font-medium">Maya replied</span> <span className="text-gray-500">· follow-ups stopped</span></span>
          <span className="text-[11px] text-gray-400">9:41</span>
        </div>
      ),
    },
  ];
  return (
    <div className={sec}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <BlurText text={title} className="mt-4 max-w-[600px] text-[32px] leading-[1.1] sm:text-[40px] [text-wrap:balance]" />
      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {cols.map((c, i) => (
          <FadeIn key={c.t} delay={i * 120}>
            <Painting img={c.img} className="rounded-[24px]">
              <div className="grid h-[300px] grid-cols-[minmax(0,1fr)] place-items-end justify-items-center px-5 pb-5">{c.ui}</div>
            </Painting>
            <div className="mt-5">
              <span className="block text-[16px] font-medium">{c.t}</span>
              <span className="mt-1 block max-w-[360px] text-[14px] leading-relaxed text-gray-500">{c.d}</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

export type Segment = {
  eyebrow: string; title: string; text: string; points: string[]; img: string;
  /** The brief this team would type. */
  prompt: string;
  /** The shortlist it returns: name, role, avatar number, match score. */
  people: [string, string, number, number][];
};

/** One row per kind of team: copy and checks on one side; on the other, their shortlist on a painting with the brief typed underneath. */
export function SegmentRows({ items }: { items: Segment[] }) {
  return (
    <div className="divide-y divide-black/[0.06]">
      {items.map((s, i) => (
        <div key={s.eyebrow} className={cn(sec, "grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-14")}>
          <div className={cn("flex flex-col justify-between gap-8", i % 2 && "lg:order-2")}>
            <div>
              <Eyebrow>{s.eyebrow}</Eyebrow>
              <BlurText text={s.title} className="mt-4 max-w-[480px] text-[32px] leading-[1.1] sm:text-[40px] [text-wrap:balance]" />
              <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed text-gray-500">{s.text}</p>
            </div>
            <ul className="space-y-3">
              {s.points.map((x, k) => (
                <FadeIn key={x} delay={k * 80}>
                  <li className="flex items-center gap-3 text-[14px] text-gray-700"><span className="grid size-5 place-items-center rounded-full bg-ink-900 text-white"><Check className="size-3" strokeWidth={3} /></span>{x}</li>
                </FadeIn>
              ))}
            </ul>
          </div>
          <FadeIn>
            <Painting img={s.img}>
              <div className="flex min-h-[460px] flex-col items-center justify-between gap-6 p-4 sm:p-6">
                <div className={cn(card, "mt-4 w-full max-w-[380px] p-3 sm:mt-8")}>
                  <div className={cn(label, "flex items-center justify-between px-2 pb-2 pt-1")}><span>Shortlist</span><span className="text-brand-600">Scored</span></div>
                  <ul>
                    {s.people.map(([n, r, a, m], k) => (
                      <li key={n} className="fx-pop flex items-center gap-2.5 rounded-xl px-2 py-2 [&+&]:border-t [&+&]:border-black/[0.04]" style={{ animationDelay: `${k * 90}ms` }}>
                        <img src={`/avatars/a${a}.jpg`} alt="" className="size-8 shrink-0 rounded-full object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-medium">{n}</span>
                          <span className="block truncate text-[11px] text-gray-500">{r}</span>
                        </span>
                        <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium tabular-nums text-brand-700">{m}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={cn(card, "flex w-full items-center gap-3 rounded-full py-2 pl-4 pr-2")}>
                  <Sparkles className="size-4 shrink-0 text-brand-500" />
                  <span className="min-w-0 flex-1 truncate text-[13px] text-gray-600">{s.prompt}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-900 text-white"><ArrowUp className="size-3.5" /></span>
                </div>
              </div>
            </Painting>
          </FadeIn>
        </div>
      ))}
    </div>
  );
}
