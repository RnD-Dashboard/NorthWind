import { Mail, UserCheck } from "lucide-react";
import { TopBar } from "@/components/shell/page-header";
import { OverviewHeader } from "@/components/home/overview-header";
import { SourcedCard } from "@/components/home-v2/sourced-card";
import { ActivityChart } from "@/components/home-v2/activity-chart";
import { MetricCard } from "@/components/home/metric-card";
import { ReplyRateCard } from "@/components/home-v2/reply-rate-card";
import { TopMatchesCardV2 } from "@/components/home-v2/top-matches-card";
import { OpenRolesCard } from "@/components/home-v2/open-roles-card";
import { ShortlistList } from "@/components/home-v2/shortlist-list";
import { DotMatrix, LineChart } from "@/components/home-v2/mini-charts";
import { pipelineDays, shortlistDaily } from "@/lib/mock";
import { v2Blue } from "@/lib/v2-theme";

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
      {/* v2 background: flat cool light grey (Orbix reference), no texture or glow.
          Cards on this page get rounder corners (24px instead of 16px) and no shadow. */}
      {/* v2 colour scheme (Taski reference): bright blue accent instead of orange, cool light background. */}
      <div
        className="relative isolate flex flex-1 flex-col bg-[#eceef3] [&_.rounded-2xl]:rounded-[24px] [&_.rounded-2xl]:shadow-none"
        style={v2Blue}
      >
      <TopBar crumbs={["Dashboard"]} flat />
      <div className="mx-auto w-full max-w-[1684px] px-4 pb-8 pt-4 lg:px-8">
        <OverviewHeader />

        <div className="mt-5">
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
                <ReplyRateCard />
              </div>
              <div className="col-span-2 grid md:col-span-1">
                <TopMatchesCardV2 />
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
