/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { PrimaryCta } from "@/components/site/chrome";
import { HeroProduct } from "@/components/site/hero";
import { BlurText, Eyebrow, FadeIn } from "@/components/site/motion";
import { cn } from "@/lib/utils";

/*
 * Building blocks for the product pages (AI Sourcing first).
 * Layout follows a split-hero product page: title left / pitch right, a big product shot,
 * a logo strip, a sticky tab list beside feature rows, a steps accordion and the FAQ.
 * The product shot uses the same tilting window as the home page, set on a painting.
 */

const pad = "px-6 max-sm:px-5 sm:px-10";
/** Section padding, same as the home page's white sections. */
const sec = "p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14";

/** Split hero: eyebrow + serif title on the left, one line and two buttons on the right, product shot on a painting below. */
export function ProductHero({ eyebrow, title, sub, shot, alt, bg = "/images/home-aud-inhouse.jpg" }: { eyebrow: string; title: string; sub: string; shot: string; alt: string; bg?: string }) {
  return (
    <section className="mx-auto max-w-[1360px] border-x border-black/[0.06] bg-white">
      <div className={cn(pad, "grid gap-8 pb-14 pt-[141px] max-sm:gap-4 max-sm:pb-12 max-sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16 lg:pb-16")}>
        <div>
          <FadeIn><Eyebrow>{eyebrow}</Eyebrow></FadeIn>
          <BlurText as="h1" text={title} className="mt-5 max-w-[640px] text-[40px] leading-[1.04] max-sm:mt-4 max-sm:m-display sm:text-[56px] lg:text-[64px] [text-wrap:balance]" step={20} />
        </div>
        <div className="lg:pb-2">
          <BlurText as="p" by="word" delay={500} step={24} text={sub} className="max-w-[440px] text-[16px] leading-relaxed text-gray-600 max-sm:m-body-l sm:text-[17px]" />
          <FadeIn delay={800} className="mt-7 flex flex-wrap gap-2 max-sm:mt-6">
            <PrimaryCta>Start free trial</PrimaryCta>
            <Link href="/contact" className="fx-btn inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium ring-1 ring-black/[0.08] hover:bg-gray-25">Book a demo</Link>
          </FadeIn>
        </div>
      </div>
      {/* The product window sits on a painting, its bottom running off the frame. */}
      <div className={cn(pad, "pb-6 max-sm:pb-10 sm:pb-10")}>
        <FadeIn className="relative overflow-hidden rounded-[28px] max-sm:rounded-[20px]">
          <img src={bg} alt="" className="absolute inset-0 size-full object-cover object-[50%_60%]" />
          <div className="absolute inset-0 bg-white/10" />
          <div className="relative -mb-16 pt-10 max-sm:-mb-4 sm:-mb-28 sm:pt-16 lg:pt-20">
            <HeroProduct src={shot} alt={alt} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

const LOGOS = ["boltshift", "capsule", "catalog", "cloudwatch", "codecraft", "coreos", "cubekit", "featherdev", "galileo", "hexsmith", "interlock", "layers", "lightbox", "quotient"];

/** Customer logos drifting sideways. */
export function LogoStrip() {
  return (
    <div className="mx-auto max-w-[1360px] border-x border-black/[0.06] bg-white pb-14 pt-12 max-sm:pb-10 max-sm:pt-2">
      <p className="text-center text-[13px] text-gray-500 max-sm:leading-[18px]">Trusted by talent teams that hire every week</p>
      <div className="relative mt-7 overflow-hidden max-sm:mt-4 [-webkit-mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="fx-marquee items-center gap-12">
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <img key={i} src={`/logos/${l}.svg`} alt={i < LOGOS.length ? l : ""} aria-hidden={i >= LOGOS.length} className="h-8 w-auto shrink-0 opacity-40 grayscale" />
          ))}
        </div>
      </div>
    </div>
  );
}

export type ProductFeature = { tab: string; title: string; text: string; points: string[]; img: string; kit: ReactNode };

/**
 * Section heading, then a sticky tab list on the left and one row per feature:
 * the product window on a painting in the middle, the title and copy on the right.
 * The tab of the row in the middle of the screen is highlighted; clicking a tab scrolls to it.
 */
export function FeatureTabs({ eyebrow, title, items }: { eyebrow: string; title: string; items: ProductFeature[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    // Active row: the last one whose top has passed the middle of the screen.
    let raf = 0;
    const pick = () => {
      raf = 0;
      const mid = innerHeight / 2;
      let i = 0;
      refs.current.forEach((el, k) => { if (el && el.getBoundingClientRect().top < mid) i = k; });
      setActive(i);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const go = (i: number) => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className={sec}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <BlurText text={title} className="mt-4 max-w-[680px] text-[32px] leading-[1.1] max-sm:mt-3 max-sm:m-h2 sm:text-[40px] [text-wrap:balance]" />

      <div className="mt-10 grid gap-12 max-sm:mt-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
        <ol className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          {items.map((f, i) => (
            <li key={f.tab}>
              <button onClick={() => go(i)} className={cn("relative flex w-full items-center gap-2.5 border-b border-black/[0.06] py-3 text-left text-[14px] font-medium transition-colors duration-300", i === active ? "text-foreground" : "text-gray-400 hover:text-gray-600")}>
                <span className={cn("size-1.5 rounded-[2px] transition-colors duration-300", i === active ? "bg-brand-500" : "bg-gray-200")} />
                {f.tab}
                <span className={cn("absolute -bottom-px left-0 h-px bg-ink-900 transition-[width] duration-500", i === active ? "w-full" : "w-0")} />
              </button>
            </li>
          ))}
        </ol>

        <div className="space-y-14 max-sm:space-y-8">
          {items.map((f, i) => (
            <div key={f.tab} ref={(el) => { refs.current[i] = el; }} data-i={i} className="grid gap-8 max-sm:gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
              <FadeIn className="relative overflow-hidden rounded-[28px] max-sm:rounded-[20px]">
                <img src={f.img} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-white/10" />
                <div className="relative grid min-h-[420px] grid-cols-[minmax(0,1fr)] place-items-center px-4 py-10 max-sm:px-5 sm:px-10">{f.kit}</div>
              </FadeIn>
              <div className="lg:pt-2">
                <span className="font-mono text-[11px] text-gray-400 max-sm:block max-sm:font-sans max-sm:text-foreground max-sm:m-body-s-sb lg:hidden">{String(i + 1).padStart(2, "0")} · {f.tab}</span>
                <BlurText text={f.title} className="mt-2 max-w-[400px] text-[26px] leading-[1.15] max-sm:mt-4 max-sm:m-h2s sm:text-[30px] lg:mt-0" />
                <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-gray-500 max-sm:mt-3 max-sm:m-body-l">{f.text}</p>
                <ul className="mt-6 space-y-2.5 max-sm:space-y-[15px]">
                  {f.points.map((x, k) => (
                    <FadeIn key={x} delay={k * 80}><li className="flex items-center gap-3 text-[14px] text-gray-700 max-sm:m-body-l"><span className="size-1.5 rounded-[2px] bg-brand-500" />{x}</li></FadeIn>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export type ProductStep = { title: string; text: string; visual: ReactNode };

/**
 * How it works: a painting with the live step on the left, the numbered steps on the right.
 * One step is open at a time; it moves on by itself every few seconds until someone picks one.
 */
export function StepsAccordion({ eyebrow, title, img, steps }: { eyebrow: string; title: string; img: string; steps: ProductStep[] }) {
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setOpen((o) => (o + 1) % steps.length), 6000);
    return () => clearTimeout(t);
  }, [open, auto, steps.length]);

  return (
    <div className={cn(sec, "grid gap-10 max-sm:gap-8 lg:grid-cols-2 lg:gap-14")}>
      <FadeIn className="relative order-2 min-h-[420px] overflow-hidden rounded-[28px] max-sm:rounded-[20px] lg:order-1 lg:min-h-[460px]">
        <img src={img} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-white/10" />
        <div className="relative grid size-full min-h-[inherit] grid-cols-[minmax(0,1fr)] place-items-center p-4 sm:p-10">
          <div key={open} className="fx-pop w-full max-w-[420px]">{steps[open].visual}</div>
        </div>
      </FadeIn>
      <div className="order-1 flex flex-col lg:order-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <BlurText text={title} className="mt-4 max-w-[460px] text-[32px] leading-[1.1] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
        <ol className="mt-10 max-sm:mt-8 border-t border-black/[0.08] lg:mt-auto">
          {steps.map((s, i) => (
            <li key={s.title} className="border-b border-black/[0.08]">
              <button onClick={() => { setOpen(i); setAuto(false); }} className="flex w-full items-center justify-between gap-4 py-5 text-left max-sm:pt-[18px]">
                <span className={cn("font-display text-[20px] leading-tight transition-colors max-sm:m-h4 sm:text-[22px]", i === open ? "text-foreground" : "text-gray-400")}>{s.title}</span>
                <span className="font-mono text-[11px] text-gray-400 max-sm:m-mono">{String(i + 1).padStart(2, "0")}</span>
              </button>
              <div className={cn("grid transition-[grid-template-rows] duration-500", i === open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="overflow-hidden">
                  <p className="max-w-[440px] pb-5 text-[14px] leading-relaxed text-gray-500 max-sm:-mt-1 max-sm:m-body-s">{s.text}</p>
                  <div className="mb-5 h-px w-full bg-black/[0.06]">
                    {i === open && auto && <div key={open} className="fx-progress h-px bg-ink-900" />}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** FAQ: heading and a contact button on the left, questions that open and close on the right. */
export function ProductFaq({ items }: { items: [string, string][] }) {
  return (
    <div className={cn(sec, "grid gap-10 max-sm:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14")}>
      <div>
        <Eyebrow>FAQ</Eyebrow>
        <BlurText text={"Have questions? \n Find answers."} className="mt-4 text-[32px] leading-[1.1] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
        <p className="mt-8 text-[14px] font-medium max-sm:m-body-s-m">Have more questions?</p>
        <p className="mt-1 text-[14px] text-gray-500 max-sm:mt-0.5 max-sm:m-body-s">Our team usually replies within a day.</p>
        <Link href="/contact" className="fx-btn mt-5 inline-flex h-10 items-center rounded-full bg-ink-900 px-4 text-[13px] font-medium max-sm:mt-[18px] max-sm:m-label-m text-white hover:bg-ink-800">Contact us</Link>
      </div>
      <div className="border-t border-black/[0.08]">
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0} className="group border-b border-black/[0.08]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] max-sm:pb-[19px] max-sm:pt-[17px] max-sm:m-body-l [&::-webkit-details-marker]:hidden">
              {q}
              <Plus className="size-4 shrink-0 text-gray-500 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="-mt-1 pb-5 pr-8 text-[15px] leading-relaxed text-gray-500 max-sm:-mt-[7px] max-sm:pb-[21px] max-sm:m-body-s">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
