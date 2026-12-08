/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
 * feature cards stack up on the right. The index highlights the card in the middle of the screen.
 */
export function FeatureStack() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  // The pinned left column matches the height of a feature card, so the index and the card text end on the same line.
  const [colH, setColH] = useState<number>();
  useEffect(() => {
    const last = refs.current[refs.current.length - 1];
    if (!last) return;
    const ro = new ResizeObserver(() => setColH(last.offsetHeight));
    ro.observe(last);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const go = (i: number) => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <div className="min-w-0 lg:sticky lg:top-24 lg:flex lg:min-h-[var(--col-h)] lg:flex-col lg:self-start" style={{ ["--col-h" as string]: colH ? `${colH}px` : "auto" }}>
        <Eyebrow light>Features</Eyebrow>
        <BlurText text="Everything a search needs, in one place" className="mt-4 max-w-[440px] text-[32px] leading-[1.1] sm:text-[40px]" />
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

      <div className="min-w-0 space-y-16 lg:space-y-0">
        {FEATURES.map((f, i) => {
          const Kit = f.kit;
          return (
            <div key={f.n} ref={(el) => { refs.current[i] = el; }} data-i={i} className="bg-ink-900 lg:sticky lg:top-24 lg:pb-24 lg:last:pb-0" style={{ zIndex: i + 1 }}>
              <div className="relative overflow-hidden rounded-2xl">
                <img src={f.img} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-ink-900/10" />
                <div className="relative px-5 py-10 sm:px-10 sm:py-12"><Kit className="mx-auto max-w-[460px]" /></div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-[1.1fr_1fr] sm:gap-8">
                <h3 className="font-display text-[24px] leading-[1.15] text-white">{f.title}</h3>
                <div>
                  <p className="text-[14px] leading-relaxed text-white/50">{f.d}</p>
                  {"href" in f && f.href && <Link href={f.href} className="mt-3 inline-flex items-center gap-1 text-[13px] text-white/85 hover:text-white">Learn more<ArrowRight className="size-3.5" /></Link>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
