import { ChevronRight } from "lucide-react";
import { AccountMenu, NotificationsPopover, WorkspaceMenu } from "@/components/popups/shell-popups";
import { UsagePopover } from "@/components/popups/page-popups";
import { MobileMenuButton } from "./app-shell";
import { MainTabs } from "./main-tabs";
import { cn } from "@/lib/utils";
import { workspace } from "@/lib/mock";

/**
 * Top bar (v2, FinManage style): workspace on the left, the main section tabs in the middle,
 * usage + notifications + account (with name) on the right. The breadcrumb shows where tabs can't
 * (below lg) and on deeper pages at xl.
 */
export function TopBar({ crumbs, flat }: { crumbs: string[]; flat?: boolean }) {
  const deep = crumbs.length > 1;
  return (
    <header className={cn(
      "z-30 flex h-14 shrink-0 items-center gap-2 px-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:px-6",
      // flat: not sticky, no glass, so the page background shows through (dashboard v2)
      flat ? "relative bg-transparent" : "sticky top-0 border-b border-black/[0.05] fx-glass-bar"
    )}>
      <div className="flex min-w-0 items-center gap-2">
        <MobileMenuButton />
        <WorkspaceMenu />
        <nav aria-label="Breadcrumb" className={cn("min-w-0 items-center gap-1.5 text-[13px]", deep ? "flex lg:hidden xl:flex" : "flex lg:hidden")}>
          <span className="mx-1 h-4 w-px bg-black/[0.1]" />
          {crumbs.map((c, i) => (
            <span key={c} className="flex min-w-0 items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3 shrink-0 text-gray-300" />}
              <span className={cn("truncate", i === crumbs.length - 1 ? "font-medium" : "text-muted-foreground")}>{c}</span>
            </span>
          ))}
        </nav>
      </div>
      <MainTabs className="hidden lg:flex" />
      <div className="ml-auto flex items-center gap-2 whitespace-nowrap lg:justify-self-end [&_*]:whitespace-nowrap">
        <UsagePopover left={workspace.searchesLimit - workspace.searchesUsed} />
        <NotificationsPopover />
        <AccountMenu showName />
      </div>
    </header>
  );
}

/** Second bar under the top bar: status on the left, page actions on the right. */
export function Toolbar({ children, status }: { children?: React.ReactNode; status?: React.ReactNode }) {
  return (
    <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b px-4 lg:px-6">
      <div className="min-w-0">{status}</div>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}

export function SectionTitle({ title, meta, action }: { title: string; meta?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="text-md font-medium">
        {title}
        {meta != null && <span className="ml-1.5 font-normal text-gray-400 tabular">{meta}</span>}
      </h2>
      {action}
    </div>
  );
}
