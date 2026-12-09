/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ChatKit, PipelineKit, SequenceKit } from "@/components/site/kit";
import { BlurText, Eyebrow } from "@/components/site/motion";
import { cn } from "@/lib/utils";

const FEATURES = [
  { n: "1.0", t: "AI sourcing", href: "/sourcing", img: "/images/home-tab-sourcing.jpg", kit: ChatKit, title: "Describe the person. Get a scored shortlist.", d: "Write the brief the way you'd say it. Lasso turns it into criteria and explains every match." },
  { n: "1.1", t: "Library & pipeline", img: "/images/home-tab-library.jpg", kit: PipelineKit, title: "Every shortlisted candidate in one view.", d: "Collections per role, status at a glance and a live pipeline your whole team works from." },
  { n: "1.2", t: "Outreach", img: "/images/home-tab-outreach.jpg", kit: SequenceKit, title: "Follow-ups that send themselves.", d: "Sequences from your own Gmail that stop the moment someone replies." },
];

/**
 * Sticky-scroll features: the heading and numbered index stay pinned on the left while
 * feature cards stack up on the right. The index highlights the card that has reached the middle of the screen. All cards share one
 * height, so the last card covers the others, holds briefly, then the section scrolls up as one block.
 */
export function FeatureStack() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  // Every pinned card (and the left column) gets the height of the tallest card, so they all
  // release on the same scroll position and the whole section leaves as one block.
  const [cardH, setCardH] = useState<number>();
  useEffect(() => {
    // Measure each card's natural size (widget + caption), not the stretched painting, so this never feeds back on itself.
    const parts = refs.current.map((el) => [el?.querySelector<HTMLElement>("[data-kit]"), el?.querySelector<HTMLElement>("[data-caption]")] as const);
    const measure = () => setCardH(Math.max(...parts.map(([k, c]) => (k?.offsetHeight ?? 0) + (c ? c.offsetHeight + 20 : 0))));
    const ro = new ResizeObserver(measure);
    parts.flat().forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, []);
  // Highlight the last card that has slid up past the middle of the screen (works in both scroll directions).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let a = 0;
      refs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= mid) a = i; });
      setActive(a);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  const go = (i: number) => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="grid gap-10 max-sm:gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16" style={{
        ["--card-h" as string]: cardH ? `${cardH}px` : "auto",
        // Pin where the content already sits when the dark section meets the nav (64px nav + 140px section padding),
        // so nothing slides up under the nav first. Short screens pin higher so the whole card still fits.
        ["--pin" as string]: cardH ? `max(96px, min(204px, calc(100vh - ${cardH}px - 32px)))` : "96px",
      }}>
      <div className="min-w-0 lg:sticky lg:top-[var(--pin)] lg:flex lg:min-h-[var(--card-h)] lg:flex-col lg:self-start">
        <Eyebrow light>Features</Eyebrow>
        <BlurText text="Everything a search needs, in one place" className="mt-4 max-w-[440px] text-[32px] leading-[1.1] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
        <ol className="mt-10 hidden space-y-3 lg:mt-auto lg:block lg:pt-10">
          {FEATURES.map((f, i) => (
            <li key={f.n}>
              <button onClick={() => go(i)} className={cn("flex items-baseline gap-4 text-[15px] transition-colors duration-300", i === active ? "text-white" : "text-white/35 hover:text-white/60")}>
                <span className="w-7 font-mono text-[12px] tabular-nums">{f.n}</span>{f.t}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex min-w-0 flex-col gap-16 max-sm:gap-8 lg:gap-0">
        {FEATURES.map((f, i) => {
          const Kit = f.kit;
          return (
            <Fragment key={f.n}>
            {/* Plain gap between cards while they scroll in; not sticky, so it never holds a card back. */}
            {i > 0 && <div aria-hidden className="hidden h-24 lg:block" />}
            <div ref={(el) => { refs.current[i] = el; }} data-i={i} className="bg-ink-900 lg:sticky lg:top-[var(--pin)] lg:min-h-[var(--card-h)]" style={{ zIndex: i + 1 }}>
              <div className="lg:flex lg:min-h-[var(--card-h)] lg:flex-col">
              <div className="relative overflow-hidden rounded-2xl lg:flex lg:flex-1 lg:items-center">
                <img src={f.img} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-ink-900/10" />
                <div data-kit className="relative w-full px-5 py-10 sm:px-10 sm:py-12"><Kit className="mx-auto max-w-[460px]" /></div>
              </div>
              <div data-caption className="mt-5 grid gap-3 max-sm:mt-6 sm:grid-cols-[1.1fr_1fr] sm:gap-8">
                <h3 className="font-display text-[24px] leading-[1.15] text-white max-sm:m-h3">{f.title}</h3>
                <div>
                  <p className="text-[14px] leading-relaxed text-white/50 max-sm:m-body-s">{f.d}</p>
                  {"href" in f && f.href && <Link href={f.href} className="mt-3 inline-flex items-center gap-1 text-[13px] text-white/85 max-sm:mt-2 max-sm:h-11 max-sm:m-label hover:text-white">Learn more<ArrowRight className="size-3.5" /></Link>}
                </div>
              </div>
              </div>
            </div>
            </Fragment>
          );
        })}
        {/* Hold the last card in place for a moment before the whole section scrolls away. */}
        <div aria-hidden className="hidden h-[200px] lg:block" />
      </div>
    </div>
  );
}
