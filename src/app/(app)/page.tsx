import { TopBar } from "@/components/shell/page-header";
import { OverviewV2 } from "@/components/home-v2/overview-v2";

/* Dashboard v2 (reference-style overview). The original dashboard is kept on the
   `dashboard-v1-backup` branch. */
export default function HomePage() {
  return (
    <>
      <TopBar crumbs={["Dashboard"]} />
      <OverviewV2 />
    </>
  );
}
