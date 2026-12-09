/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { PrimaryCta } from "@/components/site/chrome";
import { BlurText, Eyebrow, FadeIn } from "@/components/site/motion";
import { APP_URL } from "@/lib/site";
import { MENU, PRICING, RESOURCES } from "@/components/site/nav-data";

/* Shared page pieces. The home page is the style guide; every page is built from these. */

/** Centered 1360px page column with the thin vertical rules the layout is built on. */
export function Shell({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return <div id={id} className={`mx-auto max-w-[1360px] scroll-mt-16 border-x border-black/[0.06] bg-white ${className}`}>{children}</div>;
}

/** Hatched separator between sections. */
export const Band = () => <div className="mx-auto max-w-[1360px] border-x border-black/[0.06]"><div className="band" /></div>;

/** Section padding: 40px sides on desktop, so content is 1280px wide. */
export const pad = "p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14";

/**
 * Inner page hero, white like the product and solution pages: eyebrow, serif title and one line,
 * centred, then the hatched band. No painting.
 * `img` is kept so older calls still compile; it is no longer shown.
 */
export function PageHero({ eyebrow, title, sub, children }: { eyebrow: string; title: string; sub: string; img?: string; children?: ReactNode }) {
  return (
    <>
      <section className="mx-auto max-w-[1360px] border-x border-black/[0.06] bg-white">
        <div className="flex flex-col items-center px-6 pb-14 pt-[141px] text-center max-sm:px-5 max-sm:pb-10 max-sm:pt-24 sm:px-10 lg:pb-16">
          <FadeIn><Eyebrow>{eyebrow}</Eyebrow></FadeIn>
          <BlurText as="h1" text={title} className="mt-5 max-w-[760px] text-[40px] leading-[1.04] max-sm:mt-4 max-sm:m-display sm:text-[56px] lg:text-[64px] [text-wrap:balance]" step={20} />
          <BlurText as="p" by="word" delay={500} step={24} text={sub} className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-gray-600 max-sm:mt-4 max-sm:m-body-l sm:text-[17px]" />
          {children}
        </div>
      </section>
      <Band />
    </>
  );
}

/** Text on one side, a product window on a painting on the other. `flip` puts the window on the left. */
export function FeatureRow({ eyebrow, title, text, points, img, flip, children }: { eyebrow: string; title: string; text: string; points?: string[]; img: string; flip?: boolean; children: ReactNode }) {
  return (
    <div className={`${pad} grid items-center gap-10 max-sm:gap-6 lg:grid-cols-2 lg:gap-14`}>
      <div className={flip ? "lg:order-2" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <BlurText text={title} className="mt-4 max-w-[460px] text-[32px] leading-[1.1] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
        <p className="mt-4 max-w-[440px] text-[16px] leading-relaxed text-gray-500 max-sm:m-body-l">{text}</p>
        {points && (
          <ul className="mt-8 space-y-3 max-sm:mt-6 max-sm:space-y-[15px]">
            {points.map((x, k) => (
              <FadeIn key={x} delay={k * 80}><li className="flex items-center gap-3 text-[15px] text-gray-700 max-sm:m-body-l"><span className="size-1.5 rounded-[2px] bg-brand-500" />{x}</li></FadeIn>
            ))}
          </ul>
        )}
      </div>
      <div className="relative overflow-hidden rounded-[28px] max-sm:rounded-[20px]">
        <img src={img} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-white/10" />
        <div className="relative grid min-h-[400px] place-items-center px-5 py-10 sm:px-10">{children}</div>
      </div>
    </div>
  );
}

/** Heading on the left, questions that open and close on the right. */
export function Faq({ items, title = "Questions, answered" }: { items: [string, string][]; title?: string }) {
  return (
    <div className={`${pad} grid gap-10 max-sm:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14`}>
      <div>
        <Eyebrow>FAQ</Eyebrow>
        <BlurText text={title} className="mt-4 text-[32px] leading-[1.1] max-sm:m-h2 sm:text-[40px]" />
        <p className="mt-4 max-w-[340px] text-[15px] leading-relaxed text-gray-500 max-sm:m-body-l">Something else on your mind? Email us at <a href="mailto:hello@lasso.ai" className="text-foreground underline underline-offset-2">hello@lasso.ai</a>.</p>
      </div>
      <div className="border-t border-black/[0.08]">
        {items.map(([q, a]) => (
          <details key={q} className="group border-b border-black/[0.08]">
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

/** Two buttons under a page hero: start a trial, or book a demo. */
export function HeroCtas({ className }: { className?: string }) {
  return (
    <FadeIn delay={900} className={`mt-8 flex flex-wrap justify-center gap-2 max-sm:mt-6 ${className ?? ""}`}>
      <PrimaryCta>Start free trial</PrimaryCta>
      <Link href="/contact" className="fx-btn inline-flex h-11 items-center rounded-full bg-white/70 px-5 text-[14px] font-medium ring-1 ring-black/[0.06] backdrop-blur hover:bg-white">Book a demo</Link>
    </FadeIn>
  );
}

/** Footer columns come from the same list as the header menus. Pages not built yet show "Soon". */
const FOOTER: [string, { label: string; href?: string }[]][] = [
  ["Product", [...MENU[0].items, PRICING]],
  ["Solutions", MENU[1].items],
  ["Resources", RESOURCES],
  ["Get started", [{ label: "Start free trial", href: `${APP_URL}/signup` }, { label: "Sign in", href: `${APP_URL}/login` }, { label: "Book a demo", href: "/contact" }]],
];

/** Final call to action and footer over the meadow painting. */
export function SiteFooter() {
  return (
    <footer id="contact" className="relative isolate overflow-hidden">
      <img src="/images/footer.jpg" alt="" className="absolute inset-0 -z-20 size-full object-cover object-[50%_70%] fade-footer" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[50%] bg-gradient-to-b from-white via-white/60 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[132px] bg-gradient-to-t from-ink-900/80 via-ink-900/42 via-50% to-transparent max-sm:h-[144px] max-sm:via-58%" />
      <div className="mx-auto max-w-[1360px] px-6 pb-10 pt-[151px] max-sm:px-5 max-sm:pb-[41px] max-sm:pt-20 sm:px-10 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
          <div>
            <BlurText text={"Stop searching. \n Start talking."} className="text-[40px] leading-[1.05] tracking-[-0.03em] max-sm:m-display sm:text-[52px]" />
            <FadeIn delay={300} className="mt-8"><PrimaryCta>Start free trial</PrimaryCta></FadeIn>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 text-[13px] max-sm:gap-x-5 max-sm:leading-[18px] sm:grid-cols-4 sm:gap-8">
            {FOOTER.map(([h, links]) => (
              <div key={h}>
                <div className="text-gray-500">{h}</div>
                <ul className="mt-3 space-y-2 max-sm:mt-4 max-sm:space-y-3">
                  {links.map((l) => (
                    <li key={l.label}>
                      {l.href
                        ? <Link href={l.href} className="whitespace-nowrap text-gray-900 hover:underline">{l.label}</Link>
                        : <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-gray-400">{l.label}<span className="rounded-full bg-white/70 px-1.5 text-[9.5px] uppercase tracking-[0.04em]">Soon</span></span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-[22vh] flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[15px] text-white text-shadow-[0_1px_3px_rgb(0_0_0/0.35)] max-sm:mt-[183px] max-sm:flex-col max-sm:gap-y-1.5 max-sm:m-body-l sm:text-[17px]">
          <span>© 2026 Lasso. All rights reserved.</span>
          <span className="flex gap-4 text-[13px] max-sm:leading-[18px] sm:text-[14px]"><Link href="/legal#privacy" className="underline hover:opacity-80">Privacy</Link><Link href="/legal#terms" className="underline hover:opacity-80">Terms</Link></span>
        </div>
      </div>
    </footer>
  );
}
