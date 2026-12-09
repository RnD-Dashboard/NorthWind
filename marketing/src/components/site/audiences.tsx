/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useInView } from "@/components/site/motion";
import {
  ArrowRight, BadgeDollarSign, Briefcase, Clock, FolderKanban, Gauge, Layers, MailCheck, Repeat, Search, Share2, Sparkles, Users,
} from "lucide-react";
import { CollectionKit, OpenRolesKit, ProfileKit, ShareKit } from "@/components/site/kits2";
import { cn } from "@/lib/utils";

const TABS = [
  {
    key: "Startups", href: "/startups", title: "Startups & founders", img: "/images/home-aud-startups.jpg", kit: OpenRolesKit,
    d: "Run your own searches instead of paying agency fees. Describe the role and start reviewing people today.",
    points: [[BadgeDollarSign, "No agency fees"], [Sparkles, "Brief to shortlist in minutes"], [Search, "Every match explained"], [MailCheck, "Outreach from your own Gmail"]],
  },
  {
    key: "In-house teams", href: "/startups", title: "In-house talent teams", img: "/images/home-aud-inhouse.jpg", kit: CollectionKit,
    d: "One shared place for every open role, so the whole team sees the same pipeline and nobody emails a candidate twice.",
    points: [[FolderKanban, "A collection per role"], [Users, "Shared notes and status"], [Gauge, "Live pipeline view"], [Repeat, "Sequences that stop on reply"]],
  },
  {
    key: "Agencies", href: "/agencies", title: "Recruiting agencies", img: "/images/home-aud-agencies.jpg", kit: ShareKit,
    d: "Work many client mandates at once, reuse talent pools and send shortlists clients can act on.",
    points: [[Layers, "Many roles at once"], [Repeat, "Reusable talent pools"], [Share2, "Shortlists you can share"], [Clock, "More time closing, less searching"]],
  },
  {
    key: "Hiring managers", href: "/sourcing", title: "Hiring managers", img: "/images/home-aud-managers.jpg", kit: ProfileKit,
    d: "Get a scored shortlist for your role without waiting on recruiting, then reach out with a message that sounds like you.",
    points: [[Briefcase, "Hire for your own team"], [Search, "Clear match scores"], [MailCheck, "Personal first messages"], [Clock, "Replies in your inbox"]],
  },
] as const;

/** Use cases: serif tabs; each shows a short pitch with four points and a product window on a painting. */
const DURATION = 8000;

export function Audiences() {
  const [i, setI] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>();
  // Auto-advance once the section is on screen; a click restarts the timer on that tab.
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setI((x) => (x + 1) % TABS.length), DURATION);
    return () => clearTimeout(t);
  }, [i, inView]);
  return (
    <div ref={ref}>
      <div role="tablist" aria-label="Who it's for" className="mx-auto flex w-fit max-w-full overflow-x-auto max-sm:mx-0 max-sm:w-full max-sm:gap-5 shadow-[inset_0_-1px_0_rgb(0_0_0/0.08)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TABS.map((t, k) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={k === i}
            onClick={() => setI(k)}
            className={cn("relative shrink-0 whitespace-nowrap px-4 pb-3 font-display text-[18px] transition-colors max-sm:px-0 max-sm:m-h5 sm:px-7 sm:text-[22px]", k === i ? "text-foreground" : "text-gray-400 hover:text-gray-600")}
          >
            {t.key}
            {k === i && (
              <span key={`${i}-${inView}`} className="absolute bottom-0 left-0 h-px bg-foreground" style={{ width: inView ? undefined : 0, animation: inView ? `fx-progress ${DURATION}ms linear forwards` : "none" }} />
            )}
          </button>
        ))}
      </div>

      <div className="relative mt-12 max-sm:mt-8">
        {TABS.map((t, k) => {
          const Kit = t.kit;
          const on = k === i;
          return (
            <div key={t.key} role="tabpanel" aria-hidden={!on} className={cn("grid items-center gap-10 max-sm:gap-6 transition-[opacity,filter] duration-700 ease-out lg:grid-cols-[1fr_1.1fr] lg:gap-14", on ? "relative opacity-100 blur-0" : "pointer-events-none absolute inset-0 opacity-0 blur-md")}>
              <div>
                <h3 className="font-display text-[28px] leading-tight max-sm:m-h2s">{t.title}</h3>
                <p className="mt-3 max-w-[460px] text-[16px] leading-relaxed text-gray-500 max-sm:m-body-l">{t.d}</p>
                <ul className="mt-10 space-y-5 max-sm:mt-6 max-sm:space-y-[15px]">
                  {t.points.map(([I, label], n) => {
                    const Icon = I as typeof Search;
                    return (
                      <li key={label as string} className={cn("flex items-center gap-3 text-[15px] text-gray-600 transition-all duration-500 max-sm:m-body-l", on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0")} style={{ transitionDelay: on ? `${150 + n * 70}ms` : "0ms" }}>
                        <Icon className="size-[18px] text-brand-500" strokeWidth={1.75} />{label as string}
                      </li>
                    );
                  })}
                </ul>
                <Link href={t.href} tabIndex={on ? 0 : -1} className="mt-10 inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground max-sm:mt-6 max-sm:h-11 max-sm:m-body-s-m hover:underline">Learn more<ArrowRight className="size-4" /></Link>
              </div>
              <div className="relative overflow-hidden rounded-[28px] max-sm:rounded-[20px]">
                <img src={t.img} alt="" className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-white/10" />
                <div className="relative grid min-h-[400px] place-items-center px-5 py-10 max-sm:py-5 sm:px-10">
                  {on && <Kit className="w-full max-w-[440px]" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
