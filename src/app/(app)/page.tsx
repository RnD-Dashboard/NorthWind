import { Mail, MailOpen, UserCheck } from "lucide-react";
import { TopBar } from "@/components/shell/page-header";
import { OverviewHeader } from "@/components/home/overview-header";
import { SourcedCard } from "@/components/home-v2/sourced-card";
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
      {/* v2 colour scheme (Taski reference): bright blue accent instead of orange, cool light background. */}
      <div
        className="relative isolate flex flex-1 flex-col bg-[#f3f5f9]"
        style={{
          ["--brand-50" as string]: "#eef4ff",
          ["--brand-100" as string]: "#dce8ff",
          ["--brand-200" as string]: "#bcd2ff",
          ["--brand-400" as string]: "#6a9cff",
          ["--brand-500" as string]: "#3b7bf6",
          ["--brand-600" as string]: "#2a66e8",
          ["--brand-700" as string]: "#1d4fc4",
          ["--primary" as string]: "#2a66e8",
          ["--accent" as string]: "#eef4ff",
          ["--accent-foreground" as string]: "#2a66e8",
          ["--ring" as string]: "#2a66e8",
        }}
      >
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
                  background: "linear-gradient(180deg, #d6e4ff 0%, #e1ebff 30%, #dff0f4 55%, #e3e6fb 80%, #d9e5ff 100%)",
                }}
              />
            </div>
          </div>
        </div>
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
