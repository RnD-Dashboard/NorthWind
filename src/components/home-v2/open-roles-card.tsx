import Link from "next/link";
import { BarChart3, BriefcaseBusiness, ChevronRight, Code, PenTool, Plus, TrendingUp } from "lucide-react";
import { roles as baseRoles } from "@/lib/mock";
import { AddRoleDialog } from "@/components/popups/page-popups";
import { Roll } from "@/components/ui/fx";

const icons = { pen: PenTool, code: Code, trend: TrendingUp, chart: BarChart3 } as const;

/* v2 shows a fourth role (the Data Scientist search) so the four rows fill the card evenly. */
const roles = [...baseRoles, { id: "s3", title: "Data Scientist", icon: "chart", shortlisted: 0, target: 12 }];

/** Dark card: each open role and how close its shortlist is to the target. */
export function OpenRolesCard() {
  const totalShort = roles.reduce((n, r) => n + r.shortlisted, 0);
  const totalTarget = roles.reduce((n, r) => n + r.target, 0);
  return (
    <section className="@container relative isolate flex h-full w-full flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-4 text-foreground shadow-[0_1px_2px_rgba(16,24,40,0.05),0_4px_12px_-6px_rgba(16,24,40,0.08)]">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5 text-[13px] font-medium text-foreground">
          <span className="grid size-7 place-items-center rounded-full bg-gray-50 text-gray-600">
            <BriefcaseBusiness className="size-3.5" strokeWidth={2} />
          </span>
          Open roles
        </div>
        <AddRoleDialog
          triggerClassName="fx-btn inline-flex h-7 items-center gap-1.5 rounded-full bg-ink-900 pl-1.5 pr-3 text-xs font-medium text-white hover:bg-ink-800"
          trigger={<><span className="grid size-4 place-items-center rounded-full bg-white text-ink-900"><Plus className="size-3" strokeWidth={2.5} /></span><Roll>Add role</Roll></>}
        />
      </div>

      <ul className="mt-3 flex flex-1 flex-col gap-1">
        {roles.map((r) => {
          const Icon = icons[r.icon as keyof typeof icons];
          const pct = Math.round((r.shortlisted / r.target) * 100);
          return (
            <li key={r.id} className="flex flex-1">
              <Link href={`/search/${r.id}`} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-gray-25 px-3 py-2 transition-colors hover:bg-gray-50 @md:grid-cols-[auto_minmax(0,1fr)_minmax(0,150px)_auto_auto]">
                <Icon className="size-4 text-gray-500" strokeWidth={1.75} />
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-medium text-foreground">{r.title}</span>
                  <span className="mt-2 block h-1 rounded-full bg-gray-100 @md:hidden">
                    <span className="block h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-500" style={{ width: `${pct}%` }} />
                  </span>
                </span>
                <span className="hidden items-center gap-2 @md:flex">
                  <span className="w-8 text-right text-xs text-gray-500 tabular">{pct}%</span>
                  <span className="h-1.5 flex-1 rounded-full bg-gray-100">
                    <span className="block h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-500" style={{ width: `${pct}%` }} />
                  </span>
                </span>
                <span className="text-xs text-gray-500 tabular">
                  <span className="font-medium text-foreground">{r.shortlisted}</span> / {r.target}
                </span>
                <span className="hidden size-6 place-items-center rounded-full bg-gray-100 text-gray-500 group-hover:text-foreground @md:grid">
                  <ChevronRight className="size-3.5" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-3 px-1 pt-3 text-xs text-gray-500">
        <span>
          <span className="font-medium text-foreground tabular">{totalShort}</span> of {totalTarget} shortlisted across {roles.length} roles
        </span>
        <span className="h-1 flex-1 rounded-full bg-gray-100">
          <span className="block h-full rounded-full bg-ink-900" style={{ width: `${Math.round((totalShort / totalTarget) * 100)}%` }} />
        </span>
        <span className="tabular">{Math.round((totalShort / totalTarget) * 100)}%</span>
      </div>
    </section>
  );
}
