/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { PrimaryCta } from "@/components/site/chrome";
import { BlurText, Eyebrow, FadeIn } from "@/components/site/motion";
import { cn } from "@/lib/utils";

/*
 * Second set of product page blocks (Library first): a stacked hero over a painting with
 * floating product cards, a two-tone value statement, alternating capability rows and
 * three how-it-works columns. Same column, spacing and type as the home page.
 */

const pad = "px-6 max-sm:px-5 sm:px-10";
const sec = "p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14";

/** Painting with a white veil, the frame every product window sits in. */
function Painting({ img, className, children }: { img: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[28px] max-sm:rounded-[20px]", className)}>
      <img src={img} alt="" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-white/10" />
      <div className="relative size-full">{children}</div>
    </div>
  );
}

/** Stacked hero: eyebrow, title, one line and two buttons, then a wide painting holding floating cards. */
export function CollageHero({ eyebrow, title, sub, img, children }: { eyebrow: string; title: string; sub: string; img: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-[1360px] border-x border-black/[0.06] bg-white">
      <div className={cn(pad, "pb-12 pt-[141px] max-sm:pt-24 lg:pb-14")}>
        <FadeIn><Eyebrow>{eyebrow}</Eyebrow></FadeIn>
        <BlurText as="h1" text={title} className="mt-5 max-w-[760px] text-[40px] leading-[1.04] max-sm:mt-4 max-sm:m-display sm:text-[56px] lg:text-[64px] [text-wrap:balance]" step={20} />
        <BlurText as="p" by="word" delay={500} step={24} text={sub} className="mt-5 max-w-[540px] text-[16px] leading-relaxed text-gray-600 max-sm:mt-4 max-sm:m-body-l sm:text-[17px]" />
        <FadeIn delay={800} className="mt-8 flex flex-wrap gap-2 max-sm:mt-6">
          <PrimaryCta>Start free trial</PrimaryCta>
          <Link href="/contact" className="fx-btn inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium ring-1 ring-black/[0.08] hover:bg-gray-25">Book a demo</Link>
        </FadeIn>
      </div>
      <div className={cn(pad, "pb-6 max-sm:pb-10 sm:pb-10")}>
        <FadeIn delay={300}><Painting img={img} className="lg:h-[560px]">{children}</Painting></FadeIn>
      </div>
    </section>
  );
}

/** `icon` is an element (e.g. <Layers />): components can't be passed from a server page to this client block. */
export type Benefit = { icon: ReactNode; title: string; text: string };

/** "What you get": a two-tone statement on the left, three benefits with icons on the right. */
export function ValueSplit({ eyebrow, lead, tail, items }: { eyebrow: string; lead: string; tail: string; items: Benefit[] }) {
  return (
    <div className={cn(sec, "grid gap-10 max-sm:gap-8 lg:grid-cols-2 lg:gap-14")}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <p className="mt-4 max-sm:mt-3 max-w-[560px] font-display text-[32px] leading-[1.1] max-sm:m-h2 sm:text-[40px]">
          {lead} <span className="text-gray-400">{tail}</span>
        </p>
      </div>
      <ul className="space-y-8 max-sm:space-y-6 lg:pt-10">
        {items.map((b, i) => (
          <FadeIn key={b.title} delay={i * 100}>
            <li className="flex gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gray-25 ring-1 ring-black/[0.06] text-gray-700 [&_svg]:size-[18px]">{b.icon}</span>
              <span>
                <span className="block text-[16px] font-medium max-sm:m-label-l">{b.title}</span>
                <span className="mt-1 block max-w-[440px] text-[14px] leading-relaxed text-gray-500 max-sm:m-body-s">{b.text}</span>
              </span>
            </li>
          </FadeIn>
        ))}
      </ul>
    </div>
  );
}

export type Capability = { title: string; text: string; points?: string[]; img: string; kit: ReactNode };

/** Centered heading, then rows that alternate: title at the top and copy at the bottom of the text side, the product window on a painting on the other. */
export function CapabilityRows({ eyebrow, title, items }: { eyebrow: string; title: string; items: Capability[] }) {
  return (
    <div className={sec}>
      <div className="text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <BlurText text={title} className="mx-auto mt-4 max-sm:mt-3 max-w-[640px] text-[32px] leading-[1.1] max-sm:m-h2 sm:text-[40px] [text-wrap:balance]" />
      </div>
      <div className="mt-10 divide-y divide-black/[0.06] max-sm:mt-8 lg:mt-14">
        {items.map((c, i) => (
          <div key={c.title} className="grid gap-8 py-10 first:pt-0 last:pb-0 max-sm:gap-6 lg:grid-cols-2 lg:gap-14 lg:py-14">
            <div className={cn("flex flex-col justify-between gap-6 max-sm:gap-0", i % 2 && "lg:order-2")}>
              <BlurText text={c.title} className="max-w-[440px] text-[26px] leading-[1.15] max-sm:m-h2s sm:text-[30px]" />
              <div>
                <p className="max-w-[420px] text-[15px] leading-relaxed text-gray-500 max-sm:mt-3 max-sm:m-body-l">{c.text}</p>
                {c.points && (
                  <ul className="mt-6 space-y-2.5 max-sm:space-y-[15px]">
                    {c.points.map((x, k) => (
                      <FadeIn key={x} delay={k * 80}><li className="flex items-center gap-3 text-[14px] text-gray-700 max-sm:m-body-l"><span className="size-1.5 rounded-[2px] bg-brand-500" />{x}</li></FadeIn>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <FadeIn>
              <Painting img={c.img}>
                <div className="grid min-h-[440px] grid-cols-[minmax(0,1fr)] place-items-center px-4 py-10 max-sm:px-5 sm:px-10">{c.kit}</div>
              </Painting>
            </FadeIn>
          </div>
        ))}
      </div>
    </div>
  );
}

export type HowStep = { title: string; text: string; img: string; visual: ReactNode };

/** How it works: a heading on the left, then three columns, each a small visual over its title and line. */
export function HowColumns({ eyebrow, title, steps }: { eyebrow: string; title: string; steps: HowStep[] }) {
  return (
    <div className={sec}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <BlurText text={title} className="mt-4 max-sm:mt-3 max-w-[640px] text-[32px] leading-[1.1] max-sm:m-h2 sm:text-[40px] [text-wrap:balance]" />
      <div className="mt-10 grid gap-10 max-sm:mt-8 max-sm:gap-8 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {steps.map((s, i) => (
          <FadeIn key={s.title} delay={i * 120}>
            <Painting img={s.img} className="rounded-[24px] max-sm:rounded-2xl">
              <div className="grid h-[280px] grid-cols-[minmax(0,1fr)] place-items-center px-5">{s.visual}</div>
            </Painting>
            <div className="mt-5 flex items-baseline gap-3 max-sm:mt-6">
              <span className="font-mono text-[11px] text-gray-400 max-sm:m-mono">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block text-[16px] font-medium max-sm:m-h3">{s.title}</span>
                <span className="mt-1 block max-w-[360px] text-[14px] leading-relaxed text-gray-500 max-sm:mt-3 max-sm:m-body-s">{s.text}</span>
              </span>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
