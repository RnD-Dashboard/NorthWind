import type { Metadata } from "next";
import { Header } from "@/components/site/chrome";
import { ChatKit, CriteriaCard, MatchKit, StepMini } from "@/components/site/kit";
import { ProfileKit } from "@/components/site/kits2";
import { Band, Shell, SiteFooter } from "@/components/site/layout";
import { FeatureTabs, LogoStrip, ProductFaq, ProductHero, StepsAccordion, type ProductFeature, type ProductStep } from "@/components/site/product-page";
import { Testimonials } from "@/components/site/testimonials";
import { BlurText, Eyebrow } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "AI Sourcing · Lasso",
  description: "Describe the person you want to hire. Lasso turns it into criteria, searches and scores every profile, and explains each match.",
};

const FEATURES: ProductFeature[] = [
  {
    tab: "Describe the hire", img: "/images/home-tab-sourcing.jpg", kit: <ChatKit className="w-full max-w-[440px]" />,
    title: "Write the brief like you'd say it",
    text: "Type what you need, attach a job description or start from a role. No boolean strings, no filters to learn.",
    points: ["Plain-language briefs", "Attach a job description", "Ready-made role starters"],
  },
  {
    tab: "Criteria you control", img: "/images/home-ai-sourcer.jpg", kit: <CriteriaCard className="w-full max-w-[420px]" />,
    title: "Your brief becomes clear criteria",
    text: "Lasso splits it into must-haves and nice-to-haves. Switch any of them on or off, or just tell Lasso what to change.",
    points: ["Must have, high or nice to have", "Refine by chatting", "One quick follow-up question"],
  },
  {
    tab: "Scored shortlist", img: "/images/home-problem.jpg", kit: <MatchKit className="w-full max-w-[440px]" />,
    title: "Every profile gets a match score",
    text: "Lasso searches and scores every profile against your criteria, so the strongest people are at the top of the list.",
    points: ["Match score for every profile", "About four minutes per search", "Shortlist in one click"],
  },
  {
    tab: "Every match explained", img: "/images/home-strip.jpg", kit: <ProfileKit className="w-full max-w-[460px]" />,
    title: "See exactly why someone is on the list",
    text: "Each person shows which criteria they meet and what Lasso found, so you can decide in seconds and explain it to your team.",
    points: ["A check for every criterion", "What Lasso found on their profile", "Shared with your hiring team"],
  },
];

/** The small step illustrations from the home page, shown larger on a card. */
const stepCard = (label: string, step: 0 | 1 | 2 | 3) => (
  <div className="rounded-[24px] border border-black/[0.06] bg-white p-4">
    <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.08em] text-gray-400">{label}</div>
    <div className="[zoom:1.25]"><StepMini step={step} /></div>
  </div>
);

const STEPS: ProductStep[] = [
  { title: "Describe the hire", text: "Type the brief or attach a job description. Lasso turns it into criteria and asks one question if something is unclear.", visual: stepCard("New search", 0) },
  { title: "Review the shortlist", text: "In about four minutes you get a scored shortlist. Every match shows which of your criteria they meet.", visual: stepCard("Scoring profiles", 1) },
  { title: "Save and reach out", text: "Save the best people to a collection your team shares, then send a personal sequence from your own Gmail.", visual: stepCard("Outreach", 3) },
];

/** Draft answers; check before launch. */
const FAQ: [string, string][] = [
  ["Where do the candidates come from?", "Lasso searches public professional profiles and any lists you import, then scores each person against your criteria."],
  ["How long does a search take?", "Most searches return a scored shortlist in about four minutes. You can keep working while it runs."],
  ["How is the match score worked out?", "Each criterion gets a weight (must have, high or nice to have). The score shows how many of them a person meets, and you can see which ones."],
  ["Can I change the criteria after a search?", "Yes. Chat with Lasso or switch criteria on and off, and the results update without starting a new search."],
  ["Does Lasso contact candidates for me?", "Only when you say so. Outreach goes from your own Gmail, and every message is yours to edit before it's sent."],
];

export default function SourcingPage() {
  return (
    <>
      <Header />
      <main>
        <ProductHero
          eyebrow="AI Sourcing"
          title="Find candidates by describing them"
          sub="Write the brief the way you'd say it. Lasso searches, scores every profile and explains each match."
          shot="/images/app-sourcing.webp"
          alt="Lasso AI sourcing: a scored shortlist of senior product designers with the criteria each one meets"
        />
        <LogoStrip />
        <Band />

        <Shell>
          <FeatureTabs eyebrow="Why Lasso" title="Skip the boolean strings. Get a shortlist you can trust in minutes." items={FEATURES} />
        </Shell>
        <Band />

        <Shell>
          <StepsAccordion eyebrow="How it works" title="From brief to shortlist in three steps" img="/images/home-tab-library.jpg" steps={STEPS} />
        </Shell>
        <Band />

        <Shell>
          <div className="p-6 max-sm:px-5 max-sm:py-10 sm:p-10 lg:px-10 lg:py-14">
            <div className="text-center">
              <Eyebrow>Customer stories</Eyebrow>
              <BlurText text="What teams are saying" className="mx-auto mt-4 max-sm:mt-3 max-w-[520px] text-[32px] leading-[1.1] max-sm:m-h2 sm:text-[40px]" />
            </div>
            <div className="mt-10 max-sm:mt-8"><Testimonials /></div>
          </div>
        </Shell>
        <Band />

        <Shell><ProductFaq items={FAQ} /></Shell>
      </main>
      <SiteFooter />
    </>
  );
}
