/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  ArrowRight, FolderKanban, Gauge, Inbox, Lock, MailSearch, MessageSquareText, ShieldCheck, Sparkles, Target, UserCheck,
} from "lucide-react";
import { Header } from "@/components/site/chrome";
import { HeroBackdrop, HeroEmail, HeroProduct, TourLink } from "@/components/site/hero";
import { Pricing } from "@/components/site/interactive";
import { FeatureStack } from "@/components/site/features";
import { Testimonials } from "@/components/site/testimonials";
import { Audiences } from "@/components/site/audiences";
import { ComposerKit, CriteriaCard, MatchKit, NotifyCard, OrbitKit, StepMini } from "@/components/site/kit";
import { BlurText, Eyebrow, FadeIn } from "@/components/site/motion";
import { Band, Shell, SiteFooter } from "@/components/site/layout";
import { PostCard } from "@/components/site/post-card";
import { POSTS } from "@/lib/posts";

const LOGOS = ["boltshift", "capsule", "catalog", "cloudwatch", "codecraft", "coreos", "cubekit", "featherdev", "galileo", "hexsmith", "interlock", "layers", "lightbox", "quotient"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* ---------------------------------------------------------- Hero */}
        <section className="relative isolate overflow-hidden pb-14 max-sm:pb-10">
          <HeroBackdrop />
          <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center px-5 pt-[141px] text-center max-sm:pt-24">
            <FadeIn><Eyebrow>AI sourcing for talent teams</Eyebrow></FadeIn>
            <BlurText as="h1" text="Describe the hire. Lasso finds the people worth talking to." className="mt-5 text-[44px] leading-[1.02] max-sm:mt-4 max-sm:m-display sm:text-[68px] lg:text-[80px] [text-wrap:balance]" step={24} />
            <BlurText as="p" by="word" delay={900} step={28} text="Write the brief the way you'd say it. Lasso searches, scores every profile against your criteria and helps you reach out from your own inbox." className="mt-6 max-w-[600px] text-[16px] leading-relaxed text-gray-700 max-sm:mt-4 max-sm:m-body-l sm:text-[18px]" />
            <FadeIn delay={1400} className="mt-9 flex w-full justify-center max-sm:mt-6"><HeroEmail /></FadeIn>
            <FadeIn delay={1600} className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 max-sm:mt-2">
              <TourLink />
              <span className="text-[12px] text-gray-600 max-sm:m-label">14-day free trial · no card needed</span>
            </FadeIn>
          </div>
          <div className="mt-14 max-sm:mt-12"><HeroProduct /></div>
          <div className="mx-auto mt-20 w-full max-w-[1360px] px-5 max-sm:mt-12 lg:px-10">
            <p className="text-center text-[13px] text-gray-500 max-sm:leading-[18px]">Trusted by talent teams that hire every week</p>
            <div className="relative mt-7 overflow-hidden max-sm:mt-4 [-webkit-mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
              <div className="fx-marquee items-center gap-12">
                {[...LOGOS, ...LOGOS].map((l, i) => (
                  <img key={i} src={`/logos/${l}.svg`} alt={i < LOGOS.length ? l : ""} aria-hidden={i >= LOGOS.length} className="h-8 w-auto shrink-0 opacity-40 grayscale" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- Problem */}
        <Shell id="product">
          <div className="grid gap-10 p-6 max-sm:gap-8 max-sm:px-5 max-sm:py-10 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-14 lg:pb-24">
            <div className="flex flex-col">
              <Eyebrow>Sourcing is slow by default</Eyebrow>
              <BlurText text="The right people are out there. Finding them takes all week." className="mt-4 max-w-[480px] text-[32px] font-medium leading-[1.1] tracking-[-0.03em] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" muted={["Finding", "them", "takes", "all", "week"]} />
              <ul className="mt-10 divide-y divide-black/[0.06] border-y border-black/[0.06] text-[14px] text-gray-600 max-sm:mt-8 max-sm:leading-5">
                {["Keyword filters miss people who'd be perfect.", "A job description turns into forty boolean strings.", "Shortlists live in spreadsheets nobody updates.", "Follow-ups slip, and good candidates go quiet."].map((t, i) => (
                  <FadeIn key={t} delay={i * 90}><li className="py-4">{t}</li></FadeIn>
                ))}
              </ul>
              <FadeIn className="mt-6"><p className="font-display text-[28px] leading-tight max-sm:m-h2s">The candidates are there.<br /><span className="text-gray-400">The time isn&apos;t.</span></p></FadeIn>
            </div>
            <FadeIn className="relative min-h-[460px] overflow-hidden rounded-3xl max-sm:rounded-[20px]">
              <img src="/images/home-problem.jpg" alt="" className="absolute inset-0 size-full object-cover object-[50%_40%]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/15 to-transparent" />
              <div className="absolute inset-0 grid place-items-center p-5"><NotifyCard /></div>
            </FadeIn>
          </div>
        </Shell>

        {/* --------------------------------------------- Wide product band */}
        <Shell>
          <div className="px-6 pb-6 max-sm:px-5 max-sm:pb-10 sm:px-10 sm:pb-10 lg:px-10 lg:pb-14">
            <FadeIn className="relative overflow-hidden rounded-3xl max-sm:rounded-[20px]">
              <img src="/images/home-strip.jpg" alt="" className="absolute inset-0 size-full object-cover object-[50%_42%]" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-900/15" />
              <div className="relative grid items-stretch gap-6 p-5 sm:p-10 md:grid-cols-2 lg:px-10 lg:py-14">
                <CriteriaCard className="h-full" />
                <MatchKit className="h-full" />
              </div>
            </FadeIn>
          </div>
        </Shell>
        <Band />

        {/* --------------------------------------------- Meet your sourcer */}
        <Shell>
          <div className="grid gap-10 p-6 max-sm:gap-8 max-sm:px-5 max-sm:py-10 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-14">
            <div>
              <Eyebrow>Meet your AI sourcer</Eyebrow>
              <BlurText text="One brief in. A shortlist you can act on, out." className="mt-4 max-w-[480px] text-[32px] font-medium leading-[1.1] tracking-[-0.03em] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
              <p className="mt-4 max-w-[460px] text-[14px] leading-relaxed text-gray-600 max-sm:m-body-l max-sm:text-gray-700">Lasso reads your brief like a recruiter would, then does the slow parts for you. It keeps track of:</p>
              <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[24px] max-sm:rounded-xl ring-1 ring-black/[0.06] sm:grid-cols-2">
                {[
                  [Target, "Criteria", "Must-haves and nice-to-haves from your brief."],
                  [Gauge, "Match scores", "Every profile scored, with the reasons shown."],
                  [MessageSquareText, "Refinements", "Narrow it down by chatting: “only US”."],
                  [MailSearch, "Work emails", "Found for you before outreach starts."],
                  [FolderKanban, "Collections", "One shared list per role, with status."],
                  [Inbox, "Replies", "Sequences stop the moment someone answers."],
                ].map(([I, t, d], k) => {
                  const Icon = I as typeof Target;
                  return (
                    <FadeIn key={t as string} delay={k * 70} className="border-b border-black/[0.06] p-5 sm:[&:nth-child(odd)]:border-r">
                      <Icon className="size-4 text-gray-500 max-sm:size-6" />
                      <div className="mt-3 text-[14px] font-medium max-sm:m-title">{t as string}</div>
                      <div className="mt-1 text-[12px] text-gray-500 max-sm:m-body-s">{d as string}</div>
                    </FadeIn>
                  );
                })}
              </div>
            </div>
            <FadeIn className="relative grid min-h-[480px] place-items-center overflow-hidden rounded-3xl p-6 max-sm:min-h-[360px] max-sm:rounded-[20px]">
              <img src="/images/home-ai-sourcer.jpg" alt="" className="absolute inset-0 size-full object-cover object-[50%_50%]" />
              <OrbitKit className="relative" />
            </FadeIn>
          </div>
        </Shell>
        <Band />

        {/* --------------------------------------------------- How it works */}
        <Shell id="how">
          <div className="p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:pb-[120px] lg:pt-14">
            <Eyebrow>How it works</Eyebrow>
            <BlurText text="From brief to booked call in four steps" className="mt-4 max-w-[560px] text-[32px] font-medium leading-[1.1] tracking-[-0.03em] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
            <div className="mt-10 grid overflow-hidden rounded-[24px] max-sm:mt-8 max-sm:rounded-[20px] ring-1 ring-black/[0.06] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["01", "Describe", "Type the brief or attach a job description. Lasso turns it into criteria."],
                ["02", "Review", "Get a scored shortlist in minutes, each match explained."],
                ["03", "Shortlist", "Save the best people to a collection your team shares."],
                ["04", "Reach out", "Send a personal sequence from Gmail. Replies come to you."],
              ].map(([n, t, d], k) => (
                <FadeIn key={n} delay={k * 90} className="flex flex-col gap-3 border-b border-black/[0.06] p-5 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <span className="font-mono text-[11px] text-gray-400 max-sm:m-mono">{n}</span>
                  <span className="text-[16px] font-medium max-sm:-mt-1 max-sm:m-label-l">{t}</span>
                  <span className="min-h-[54px] text-[13px] leading-relaxed text-gray-500 max-sm:mb-2 max-sm:mt-px max-sm:min-h-0 max-sm:m-label">{d}</span>
                  <StepMini step={k as 0 | 1 | 2 | 3} />
                </FadeIn>
              ))}
            </div>
          </div>
        </Shell>

        {/* ------------------------------------------- Features (dark) */}
        <section className="bg-ink-900 text-white">
          <div className="mx-auto max-w-[1360px] border-x border-white/[0.08] p-6 py-20 max-sm:px-5 max-sm:py-10 sm:p-10 sm:py-24 lg:px-10 lg:pb-[140px] lg:pt-[141px]">
            <FeatureStack />
          </div>
        </section>

        {/* ----------------------------------------------------- Pricing */}
        <Shell id="pricing">
          <div className="p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:pb-14 lg:pt-[120px]">
            <div className="text-center"><Eyebrow>Pricing</Eyebrow></div>
            <BlurText text="Start free. Upgrade when you're hiring more." className="mx-auto mb-8 mt-4 max-w-[560px] text-center max-sm:mt-3 max-sm:m-h2 text-[32px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[40px] [text-wrap:balance]" />
            <Pricing compact />
            <div className="mt-8 text-center max-sm:mt-6"><Link href="/pricing" className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.06em] max-sm:h-11 max-sm:m-mono text-gray-700 hover:text-foreground">Compare all plans<ArrowRight className="size-3.5" /></Link></div>
          </div>
        </Shell>
        <Band />

        {/* ---------------------------------------- Outreach with context */}
        <Shell>
          <div className="grid gap-10 p-6 max-sm:gap-8 max-sm:px-5 max-sm:py-10 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:px-10 lg:py-14">
            <div>
              <Eyebrow>Outreach with context</Eyebrow>
              <BlurText text="Write to every candidate like you read their whole profile" className="mt-4 max-w-[500px] text-[32px] font-medium leading-[1.1] tracking-[-0.03em] max-sm:m-h2 sm:text-[40px]" />
              <p className="mt-4 max-w-[460px] text-[14px] leading-relaxed text-gray-600 max-sm:leading-5">Lasso drafts the first line from what the person has actually done. You edit it, and decide when it goes. Each draft knows:</p>
              <ul className="mt-8 divide-y divide-black/[0.06] border-y border-black/[0.06] text-[14px] max-sm:mt-6 max-sm:leading-5">
                {[["What they've built", "12 signals"], ["Which criteria they meet", "4 of 4"], ["Where they work now", "Loom"], ["Your past messages", "None yet"], ["Your template and tone", "Intro v2"]].map(([k, v], i) => (
                  <FadeIn key={k} delay={i * 70}><li className="flex items-center justify-between py-3.5"><span>{k}</span><span className="text-[12px] text-gray-400 max-sm:m-label">{v}</span></li></FadeIn>
                ))}
              </ul>
            </div>
            <FadeIn className="relative grid min-h-[460px] place-items-center overflow-hidden rounded-3xl p-5 max-sm:rounded-[20px] max-sm:py-16 sm:p-10">
              <img src="/images/home-outreach.jpg" alt="" className="absolute inset-0 size-full object-cover object-[50%_45%]" />
              <div className="absolute inset-0 bg-ink-900/[0.06]" />
              <ComposerKit className="relative w-full max-w-[440px]" />
            </FadeIn>
          </div>
        </Shell>
        <Band />

        {/* -------------------------------------------------- Who it's for */}
        <Shell id="solutions">
          <div className="p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14">
            <div className="mx-auto max-w-[640px] text-center">
              <span className="inline-flex rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.08em] text-gray-500 max-sm:px-[13px] max-sm:m-label ring-1 ring-black/[0.08]">Who it&apos;s for</span>
              <BlurText text="Built for every team that hires" className="mt-4 text-[32px] leading-[1.1] max-sm:m-h2 sm:text-[44px]" />
              <p className="mt-3 text-[16px] leading-relaxed text-gray-500 max-sm:m-body-l sm:text-[17px]">Lasso adapts to how you hire, whether you&apos;re a founder, a talent team, an agency or a hiring manager.</p>
            </div>
            <div className="mt-12 max-sm:mt-8"><Audiences /></div>
          </div>
        </Shell>
        <Band />

        {/* ------------------------------------------------- Testimonials */}
        <Shell id="stories">
          <div className="p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14">
            <div className="text-center">
              <Eyebrow>Customer stories</Eyebrow>
              <BlurText text="Trusted by teams that hire every week" className="mx-auto mt-4 max-w-[520px] text-[32px] leading-[1.1] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
            </div>
            <div className="mt-10 max-sm:mt-8"><Testimonials /></div>
          </div>
        </Shell>
        <Band />

        {/* ---------------------------------------------------------- Blog */}
        <Shell id="blog">
          <div className="p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14">
            <div className="flex flex-wrap items-end justify-between gap-4 max-sm:gap-y-3">
              <div>
                <Eyebrow>From the blog</Eyebrow>
                <BlurText text="Guides for teams that hire on their own" className="mt-4 max-w-[520px] text-[32px] leading-[1.1] max-sm:m-h2 sm:text-[40px]" />
              </div>
              <Link href="/blog" className="fx-btn inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-gray-700 hover:text-foreground max-sm:h-11 max-sm:m-mono">View all articles<ArrowRight className="size-3.5" /></Link>
            </div>
            <div className="mt-10 grid gap-4 max-sm:mt-8 md:grid-cols-3">
              {POSTS.slice(0, 3).map((p, k) => <FadeIn key={p.slug} delay={k * 90}><PostCard p={p} /></FadeIn>)}
            </div>
          </div>
        </Shell>
        <Band />

        {/* ------------------------------------------------------- Trust */}
        <Shell>
          <div className="grid gap-10 p-6 max-sm:gap-8 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14 xl:grid-cols-[0.85fr_1.15fr] xl:gap-14">
            <div className="flex min-w-0 flex-col">
              <Eyebrow>You stay in control</Eyebrow>
              <BlurText text="AI that does the legwork. You make the calls." className="mt-4 max-w-[440px] text-[32px] leading-[1.1] max-sm:mt-3 max-sm:m-h2 sm:text-[40px]" />
              <div className="mt-10 flex flex-wrap items-center gap-6 max-sm:mt-8 xl:mt-auto xl:pt-16">
                {[["/badges/soc-2.png", "AICPA SOC 2"], ["/badges/iso-27001.png", "ISO 27001 certified"], ["/badges/gdpr.png", "GDPR"]].map(([src, alt], k) => (
                  <FadeIn key={src} delay={k * 90}>
                    <img src={src} alt={alt} width={84} height={84} className="size-[84px] object-contain" />
                  </FadeIn>
                ))}
              </div>
            </div>
            <div className="grid min-w-0 overflow-hidden rounded-[24px] border border-black/[0.08] max-sm:rounded-2xl md:grid-cols-3">
              {[
                [UserCheck, "You approve every message", "Nothing goes out until you've read it. Edit any draft before it sends."],
                [Sparkles, "Every score is explained", "See which criteria each person meets, so you can trust the shortlist."],
                [ShieldCheck, "Your data stays yours", "Emails send from your own Gmail. Candidate data is never sold or shared."],
              ].map(([I, t, d], k) => {
                const Icon = I as typeof Lock;
                return (
                  <FadeIn key={t as string} delay={k * 90} className="flex flex-col border-b border-black/[0.08] p-6 last:border-b-0 md:min-h-[320px] md:border-b-0 md:border-r md:last:border-r-0">
                    <Icon className="size-7 text-foreground" strokeWidth={1.5} />
                    <div className="mt-10 max-sm:mt-6 md:mt-auto">
                      <h3 className="font-display text-[24px] leading-[1.15] max-sm:m-h3 md:min-h-[2.3em]">{t as string}</h3>
                      <p className="mt-3 text-[14px] leading-relaxed text-gray-500 max-sm:m-body-s md:min-h-[6.5em]">{d as string}</p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </Shell>
      </main>

      <SiteFooter />
    </>
  );
}
