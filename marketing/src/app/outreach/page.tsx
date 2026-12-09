import type { Metadata } from "next";
import { Header } from "@/components/site/chrome";
import { ComposerKit, SequenceKit } from "@/components/site/kit";
import { ReplyKit } from "@/components/site/kits2";
import { OutreachStatsKit, ReplyMini, ScheduleMini, WriteMini } from "@/components/site/outreach-kits";
import { Band, Shell, SiteFooter } from "@/components/site/layout";
import { FeatureTabs, LogoStrip, ProductFaq, ProductHero, StepsAccordion, type ProductFeature, type ProductStep } from "@/components/site/product-page";
import { Testimonials } from "@/components/site/testimonials";
import { BlurText, Eyebrow } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Outreach · Lasso",
  description: "Personal first messages and follow-ups that send themselves from your own Gmail, and stop the moment someone replies.",
};

const FEATURES: ProductFeature[] = [
  {
    tab: "Personal first messages", img: "/images/home-tab-outreach.jpg", kit: <ComposerKit className="w-full max-w-[440px]" />,
    title: "Emails that read like you wrote each one",
    text: "Start from a template and Lasso fills in what it found on each profile, so every first message feels personal without the busywork.",
    points: ["First name, company and role variables", "Drafts from what Lasso found", "Edit any email before it sends"],
  },
  {
    tab: "Follow-ups on autopilot", img: "/images/home-outreach.jpg", kit: <SequenceKit className="w-full max-w-[440px]" />,
    title: "Follow-ups that send themselves",
    text: "Set up an email, a wait and a follow-up once. Lasso sends each step on time and stops the moment someone replies.",
    points: ["Email, wait, follow up", "Stops automatically on reply", "Sends only in your send window"],
  },
  {
    tab: "Sent from your Gmail", img: "/images/home-aud-startups.jpg", kit: <ReplyKit className="w-full max-w-[440px]" />,
    title: "Replies land in your own inbox",
    text: "Emails go out from your Gmail or Google Workspace, so they come from you, and replies come straight back to you.",
    points: ["Sent from your own address", "Replies in your normal inbox", "Follow-ups in the same thread"],
  },
  {
    tab: "See what's working", img: "/images/home-tab-library.jpg", kit: <OutreachStatsKit className="w-full max-w-[440px]" />,
    title: "Know which emails get replies",
    text: "Sent, opened and replied for every sequence and every step, so you can see what's landing and fix what isn't.",
    points: ["Open and reply rate per sequence", "Numbers for every step", "Paused and draft sequences at a glance"],
  },
];

const STEPS: ProductStep[] = [
  { title: "Write the first email", text: "Start from a template or a blank email. Add variables like first name and company so each one reads as personal.", visual: <WriteMini /> },
  { title: "Add follow-ups and a schedule", text: "Choose how long to wait before each follow-up, your send window and a daily limit. Lasso only sends on business days.", visual: <ScheduleMini /> },
  { title: "Get replies, not busywork", text: "Replies arrive in your Gmail and that person's follow-ups stop by themselves, so nobody gets chased after saying yes.", visual: <ReplyMini /> },
];

/** Draft answers; check before launch. */
const FAQ: [string, string][] = [
  ["Which email accounts can I send from?", "Lasso sends from the Gmail or Google Workspace account you connect, so emails come from you, not from a tool."],
  ["What happens when a candidate replies?", "Their sequence stops automatically and the reply lands in your normal inbox."],
  ["Can I personalise each email?", "Yes. Use variables like first name and company, start from a template and edit any email before it sends."],
  ["When do emails go out?", "Inside the send window you choose, on business days only, so messages arrive at sensible times."],
  ["Is there a limit on how many emails I can send?", "You set a daily limit for each sequence. Lasso pauses when it's reached and carries on the next business day."],
];

export default function OutreachPage() {
  return (
    <>
      <Header />
      <main>
        <ProductHero
          eyebrow="Outreach"
          title="Outreach that sounds like you"
          sub="Write a personal first message, add follow-ups and let Lasso send them from your own Gmail."
          shot="/images/app-outreach.webp"
          alt="Lasso outreach: a three-step email sequence with sent, opened and replied counts, an email preview and delivery settings"
          bg="/images/home-hero.jpg"
        />
        <LogoStrip />
        <Band />

        <Shell>
          <FeatureTabs eyebrow="Why Lasso" title="Personal outreach at scale, without the copy and paste." items={FEATURES} />
        </Shell>
        <Band />

        <Shell>
          <StepsAccordion eyebrow="How it works" title="From first email to first reply in three steps" img="/images/home-strip.jpg" steps={STEPS} />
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
