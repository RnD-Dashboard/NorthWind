import type { Metadata } from "next";
import { Header } from "@/components/site/chrome";
import { Band, Shell, SiteFooter } from "@/components/site/layout";
import { ProductFaq } from "@/components/site/product-page";
import { PlatformColumns, SegmentRows, SolutionHero, type Segment } from "@/components/site/solutions-blocks";

export const metadata: Metadata = {
  title: "Startups & in-house teams · Lasso",
  description: "Hire without an agency. Describe the role, review a scored shortlist and reach out from your own inbox.",
};

const SEGMENTS: Segment[] = [
  {
    eyebrow: "Founders", img: "/images/home-strip.jpg",
    title: "Make your first hires without a recruiter.",
    text: "Describe the person you need the way you'd tell a friend. Lasso finds them, scores them and explains every match, without a 20% agency fee.",
    points: ["No recruiting experience needed", "A shortlist in about four minutes", "Messages that come from you"],
    prompt: "A founding engineer who has taken a product from zero to launch",
    people: [["Jonah Park", "Founding Engineer · ex-Linear", 8, 96], ["Marcus Lee", "Staff Engineer · Notion", 4, 94], ["Daniel Reyes", "Full-stack Engineer · Intercom", 2, 91]],
  },
  {
    eyebrow: "Engineering leads", img: "/images/home-problem.jpg",
    title: "Find engineers who've shipped what you're building.",
    text: "Search by the stack, the scale and the kind of product, then see exactly which of your criteria each engineer meets.",
    points: ["Criteria for stack, seniority and location", "Every match explained", "Shared with your hiring team"],
    prompt: "Senior backend engineers in Berlin who know Go and Postgres",
    people: [["Marcus Lee", "Senior Backend Engineer · Stripe", 4, 97], ["Tomas Novak", "Backend Engineer · Contentful", 6, 93], ["Kwame Mensah", "Platform Engineer · N26", 12, 90]],
  },
  {
    eyebrow: "Design teams", img: "/images/home-tab-outreach.jpg",
    title: "Hire designers with the work to prove it.",
    text: "Lasso looks at what people have shipped, from design systems to dashboards, so your shortlist is people who've done the job.",
    points: ["Looks at what they've shipped", "Portfolio and profile in one place", "Reach out from your own Gmail"],
    prompt: "Senior product designers in SF who have shipped a design system",
    people: [["Maya Chen", "Senior Product Designer · Loom", 5, 97], ["Emma Larsen", "Design Lead · Mixpanel", 11, 93], ["Sofia Alvarez", "Senior Designer · Figma", 3, 88]],
  },
  {
    eyebrow: "Go-to-market", img: "/images/home-ai-sourcer.jpg",
    title: "Fill sales and marketing roles in days.",
    text: "From your first account executive to a growth lead, get a scored shortlist and a follow-up sequence that runs itself.",
    points: ["Shortlists for every open role", "Follow-ups that stop on reply", "Every role tracked in one view"],
    prompt: "A growth marketing lead who has scaled a B2B SaaS product",
    people: [["Amara Okafor", "Growth Lead · Pitch", 9, 95], ["Leila Haddad", "Head of Demand Gen · Airtable", 7, 92], ["Peter Walsh", "Marketing Director · Hotjar", 10, 89]],
  },
];

/** Draft answers; check before launch. */
const FAQ: [string, string][] = [
  ["Do I need recruiting experience?", "No. Describe the role the way you'd explain it to a friend. Lasso builds the criteria and explains every match."],
  ["How quickly can we start?", "Right away. Sign up, connect Gmail and run your first search in a few minutes. There's nothing to install."],
  ["Can several people on the team use it?", "Yes. The Growth plan includes 10 seats, with shared collections and notes."],
  ["What if we only hire a few times a year?", "Start on the free trial for your next role and upgrade only when you're hiring more."],
];

export default function StartupsPage() {
  return (
    <>
      <Header />
      <main>
        <SolutionHero
          eyebrow="Startups & in-house teams"
          title="Hire without an agency"
          sub="Run your own searches, review scored candidates and reach out from your own inbox. No recruiter needed."
          img="/images/home-aud-startups.jpg"
          flow={{ role: "Senior Product Designer", steps: [["Describe the role", "Senior product designer, SF, B2B SaaS"], ["Score every profile", "260 reviewed against 6 criteria"], ["Reach out from Gmail", "First emails going out to 12 people"], ["Get replies", "Follow-ups stop when someone replies"]] }}
        />
        <Band />

        <Shell><PlatformColumns eyebrow="Built for every team" title="Whatever the role, the hard parts are the same" /></Shell>
        <Band />

        <Shell><SegmentRows items={SEGMENTS} /></Shell>
        <Band />

        <Shell><ProductFaq items={FAQ} /></Shell>
      </main>
      <SiteFooter />
    </>
  );
}
