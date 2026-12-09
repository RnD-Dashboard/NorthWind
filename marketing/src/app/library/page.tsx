import type { Metadata } from "next";
import { Eye, Layers, UsersRound } from "lucide-react";
import { Header } from "@/components/site/chrome";
import { PipelineKit } from "@/components/site/kit";
import { CollectionKit, ProfileKit, ShareKit } from "@/components/site/kits2";
import { EmailMini, LibraryCollage, SaveMini, StatusMini } from "@/components/site/library-kits";
import { Band, Shell, SiteFooter } from "@/components/site/layout";
import { CapabilityRows, CollageHero, HowColumns, ValueSplit, type Benefit, type Capability, type HowStep } from "@/components/site/product-blocks";
import { LogoStrip, ProductFaq } from "@/components/site/product-page";
import { Testimonials } from "@/components/site/testimonials";
import { BlurText, Eyebrow } from "@/components/site/motion";

export const metadata: Metadata = {
  title: "Library · Lasso",
  description: "Keep every shortlisted candidate in one shared place: a collection per role, status at a glance, work emails and team notes.",
};

const BENEFITS: Benefit[] = [
  { icon: <Layers strokeWidth={1.75} />, title: "One place for every shortlist", text: "Every person you save lands in a collection for the role, not in a spreadsheet or someone's inbox." },
  { icon: <Eye strokeWidth={1.75} />, title: "Always know where things stand", text: "See who's been emailed, who opened and who replied, for every role, without asking around." },
  { icon: <UsersRound strokeWidth={1.75} />, title: "Your whole team, in sync", text: "Everyone works from the same collections and notes, so nobody contacts the same person twice." },
];

const CAPABILITIES: Capability[] = [
  {
    title: "A collection for every role", img: "/images/home-aud-startups.jpg", kit: <CollectionKit className="w-full max-w-[460px]" />,
    text: "Save people from any search into a collection. Find their work emails in one click and see who you've already contacted.",
    points: ["One collection per role or client", "Find work emails in one click", "Shared with your whole team"],
  },
  {
    title: "Status at a glance", img: "/images/home-problem.jpg", kit: <PipelineKit className="w-full max-w-[440px]" />,
    text: "Every candidate moves from shortlisted to contacted to replied, so you always know where each role stands.",
    points: ["Not contacted, emailed, opened, replied", "A live pipeline for every role", "Nobody gets emailed twice"],
  },
  {
    title: "Everything about a candidate on one page", img: "/images/home-tab-sourcing.jpg", kit: <ProfileKit className="w-full max-w-[460px]" />,
    text: "Open any profile to see why they match, every email you've sent them and the notes your team has left.",
    points: ["Match score and criteria", "Full activity timeline", "Team notes on every profile"],
  },
  {
    title: "Share a shortlist with one link", img: "/images/home-tab-outreach.jpg", kit: <ShareKit className="w-full max-w-[440px]" />,
    text: "Send a collection to a hiring manager or client. They see the candidates and why they match, without needing an account.",
    points: ["A read-only link per collection", "See when it's been viewed", "Turn the link off any time"],
  },
];

const HOW: HowStep[] = [
  { title: "Save from any search", text: "Pick the people you like from your results and save them to a collection for the role.", img: "/images/home-ai-sourcer.jpg", visual: <SaveMini /> },
  { title: "Find their work emails", text: "Select a few people and click Find emails. Lasso looks up a work address for each one.", img: "/images/home-aud-managers.jpg", visual: <EmailMini /> },
  { title: "Track every reply", text: "Statuses update as you reach out, so the collection always shows who to follow up with.", img: "/images/home-aud-inhouse.jpg", visual: <StatusMini /> },
];

/** Draft answers; check before launch. */
const FAQ: [string, string][] = [
  ["What is a collection?", "A shared list of candidates, usually one per role or client. Save people to it straight from your search results."],
  ["How does finding emails work?", "Select candidates and click Find emails. Lasso looks up their work email and uses one lookup per email found."],
  ["Can my whole team use the same collections?", "Yes. Everyone on your workspace sees the same collections, statuses and notes, so nobody contacts a candidate twice."],
  ["Can I share a collection with someone outside Lasso?", "Yes. Create a read-only link for any collection. You can see when it's viewed and turn it off at any time."],
  ["Can I export my candidates?", "Yes. Export any collection to CSV whenever you need it."],
];

export default function LibraryPage() {
  return (
    <>
      <Header />
      <main>
        <CollageHero
          eyebrow="Library"
          title="Every shortlisted candidate in one shared place"
          sub="A collection for every role, the status of every person and the notes your team adds, all in one view."
          img="/images/home-aud-agencies.jpg"
        >
          <LibraryCollage />
        </CollageHero>
        <LogoStrip />
        <Band />

        <Shell>
          <ValueSplit
            eyebrow="What you get"
            lead="Lasso keeps every shortlist in one place,"
            tail="so your team spends its time on candidates, not spreadsheets."
            items={BENEFITS}
          />
        </Shell>
        <Band />

        <Shell>
          <CapabilityRows eyebrow="Capabilities" title="Everything between the shortlist and the first reply" items={CAPABILITIES} />
        </Shell>
        <Band />

        <Shell>
          <HowColumns eyebrow="How it works" title="Save the people you like, find their emails and follow every reply" steps={HOW} />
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
