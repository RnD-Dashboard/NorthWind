import type { Metadata } from "next";
import { Header } from "@/components/site/chrome";
import { Band, Shell, SiteFooter } from "@/components/site/layout";
import { ProductFaq } from "@/components/site/product-page";
import { PlatformColumns, SegmentRows, SolutionHero, type Segment } from "@/components/site/solutions-blocks";

export const metadata: Metadata = {
  title: "Recruiting agencies · Lasso",
  description: "Source faster and place more. Work many client roles at once, reuse talent pools and send shortlists clients can act on.",
};

const SEGMENTS: Segment[] = [
  {
    eyebrow: "Tech recruiting", img: "/images/home-ai-sourcer.jpg",
    title: "Fill hard engineering briefs faster.",
    text: "Paste the client's brief and get engineers ranked against it in minutes, with a clear reason for every match you put forward.",
    points: ["Brief to shortlist in minutes", "Criteria for stack, level and location", "More time for calls, less searching"],
    prompt: "Staff engineers in London with Kubernetes and fintech experience",
    people: [["Marcus Lee", "Staff Engineer · Monzo", 4, 96], ["Tomas Novak", "Platform Lead · Wise", 6, 93], ["Kwame Mensah", "SRE Lead · Revolut", 12, 90]],
  },
  {
    eyebrow: "Executive search", img: "/images/home-tab-outreach.jpg",
    title: "Map the whole market, not just who's looking.",
    text: "Lasso searches everyone who fits, not only active candidates, so your longlist covers the people a client would expect to see.",
    points: ["Passive candidates included", "Every match explained for the client", "Notes shared across your team"],
    prompt: "VP Engineering candidates who have scaled a team past 100",
    people: [["Peter Walsh", "VP Engineering · Personio", 10, 95], ["Amara Okafor", "Head of Engineering · Pitch", 9, 92], ["Richard Hale", "CTO · Paddle", 1, 89]],
  },
  {
    eyebrow: "Contract & staffing", img: "/images/home-strip.jpg",
    title: "Shortlists for high-volume roles in minutes.",
    text: "Run a search for every open requisition, reuse past talent pools and send follow-ups that run themselves while you place.",
    points: ["A search for every requisition", "Reuse past shortlists", "Follow-ups that stop on reply"],
    prompt: "Contract product designers available in the next two weeks",
    people: [["Sofia Alvarez", "Contract Designer · Freelance", 3, 94], ["Emma Larsen", "Senior Designer · Contract", 11, 91], ["Jonah Park", "Product Designer · Freelance", 8, 88]],
  },
  {
    eyebrow: "Multi-client desks", img: "/images/home-aud-startups.jpg",
    title: "Every client in its own collection.",
    text: "Keep each client and role separate, see who your team has already contacted and share a shortlist the client can open in one click.",
    points: ["A collection per client or role", "View-only links for clients", "See when a client opens it"],
    prompt: "Senior product designers for Acme, remote in Europe",
    people: [["Maya Chen", "Senior Product Designer · Loom", 5, 97], ["Leila Haddad", "UX Lead · Airtable", 7, 92], ["Daniel Reyes", "Senior UX Designer · Intercom", 2, 90]],
  },
];

/** Draft answers; check before launch. */
const FAQ: [string, string][] = [
  ["Can we keep each client separate?", "Yes. Create a collection per client or role. Everyone on your team sees the same collections, statuses and notes."],
  ["How do clients see a shortlist?", "Share a collection as a view-only link. Clients see the candidates and match details without needing an account."],
  ["Can we reuse candidates for new roles?", "Yes. Past collections stay in your Library, so you can search them again when a similar role comes in."],
  ["Do you offer plans for larger agencies?", "Yes. Enterprise includes custom search volume, unlimited seats and dedicated onboarding. Talk to us to set it up."],
];

export default function AgenciesPage() {
  return (
    <>
      <Header />
      <main>
        <SolutionHero
          eyebrow="Recruiting agencies"
          title="Source faster. Place more."
          sub="Work many client roles at once, reuse your talent pools and send shortlists clients can act on."
          img="/images/home-tab-sourcing.jpg"
          flow={{ role: "Acme · Senior Product Designer", steps: [["Paste the client brief", "Acme: senior product designer, remote EU"], ["Score every profile", "260 reviewed against 6 criteria"], ["Share the shortlist", "View-only link sent to Acme"], ["Hear back from candidates", "Replies land in your own inbox"]] }}
        />
        <Band />

        <Shell><PlatformColumns eyebrow="Built for every desk" title="Whatever the client, the hard parts are the same" /></Shell>
        <Band />

        <Shell><SegmentRows items={SEGMENTS} /></Shell>
        <Band />

        <Shell><ProductFaq items={FAQ} /></Shell>
      </main>
      <SiteFooter />
    </>
  );
}
