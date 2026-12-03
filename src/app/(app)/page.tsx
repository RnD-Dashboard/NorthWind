import { Mail, MailOpen, UserCheck } from "lucide-react";
import { TopBar } from "@/components/shell/page-header";
import { HeroBanner } from "@/components/home-v2/hero-banner";
import { SourcedCard } from "@/components/home/sourced-card";
import { ActivityChart } from "@/components/home-v2/activity-chart";
import { MetricCard } from "@/components/home/metric-card";
import { ReplyBreakdown } from "@/components/home/reply-breakdown";
import { TopMatchesCard } from "@/components/home/top-matches-card";
import { OpenRolesCard } from "@/components/home-v2/open-roles-card";
import { ShortlistList } from "@/components/home/shortlist-list";
import { DotMatrix, LineChart } from "@/components/home-v2/mini-charts";
import { pipelineDays, shortlistDaily } from "@/lib/mock";

/*
 * Layout
 *  - phone: one column (the two small metrics share a row)
 *  - md–lg: two columns, cards paired side by side
 *  - xl:    left stack (sourced + chart) beside a 2-col metrics grid, shortlist full width
 * The column wrappers use `contents` below xl so their cards join the outer 2-col grid.
 */
export default function HomePage() {
  return (
    <>
      {/* v2: only the page background changes. A very light glow in an arrow shape: it starts at the
          top middle, sweeps out to the right and comes back down to the bottom middle. */}
      <div className="relative isolate flex flex-1 flex-col bg-[#f5f4f2]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {/* layer 1 (bottom): very light diagonal-line texture */}
          <div className="absolute inset-0 z-0 opacity-[0.02] [background-image:repeating-linear-gradient(135deg,#000_0_1.5px,transparent_1.5px_6px)]" />
          {/* layer 2: the glow, above the texture; the dashboard sits on top of both */}
          <div className="sticky top-0 z-[1] h-dvh overflow-hidden">
            <div className="absolute inset-0 opacity-50 [filter:blur(70px)]">
              <div
                className="absolute inset-[-6%]"
                style={{
                  clipPath: "polygon(38% 0%, 74% 0%, 100% 50%, 74% 100%, 38% 100%, 66% 50%)",
                  background: "linear-gradient(180deg, #f2dccb 0%, #efe3d6 30%, #e4eadb 55%, #ece0e2 80%, #f1dcd4 100%)",
                }}
              />
            </div>
          </div>
        </div>
      <TopBar crumbs={["Dashboard"]} flat />
      <div className="mx-auto w-full max-w-[1684px] px-4 pb-8 pt-4 lg:px-8">
        <HeroBanner />

        {/* the first row of cards rises out of the banner */}
        <div className="relative z-10 -mt-16 px-3 sm:px-5">
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-12">
            <div className="contents xl:col-span-5 xl:flex xl:flex-col xl:gap-3">
              <div className="col-span-2 flex md:col-span-1 xl:block">
                <SourcedCard />
              </div>
              <div className="col-span-2 flex md:col-span-1 xl:flex xl:flex-1">
                <ActivityChart />
              </div>
            </div>

            <div className="contents xl:col-span-7 xl:grid xl:grid-cols-2 xl:grid-rows-[auto_auto_1fr] xl:gap-3">
              <MetricCard icon={UserCheck} label="Shortlisted" value="126" delta={8.2} suffix="vs last month">
                <LineChart data={shortlistDaily} />
              </MetricCard>
              <MetricCard icon={Mail} label="Emails sent" value="84" delta={-5.3} suffix="vs last month">
                <DotMatrix data={pipelineDays.map((d) => ({ label: d.day, value: d.contacted }))} />
              </MetricCard>
              <div className="col-span-2 grid md:col-span-1">
                <MetricCard icon={MailOpen} label="Reply rate" value="18%" delta={12.2} suffix="vs last month">
                  <ReplyBreakdown />
                </MetricCard>
              </div>
              <div className="col-span-2 grid md:col-span-1">
                <TopMatchesCard />
              </div>
              <div className="col-span-2 grid md:col-span-1 xl:col-span-2">
                <OpenRolesCard />
              </div>
            </div>

            <div className="col-span-2 grid md:col-span-1 xl:col-span-12">
              <ShortlistList />
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
