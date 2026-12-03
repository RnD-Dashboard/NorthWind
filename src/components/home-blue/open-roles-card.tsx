import Link from "next/link";
import { BriefcaseBusiness, ChevronRight, Code, PenTool, Plus, TrendingUp } from "lucide-react";
import { roles } from "@/lib/mock";
import { AddRoleDialog } from "@/components/popups/page-popups";
import { Roll } from "@/components/ui/fx";

const icons = { pen: PenTool, code: Code, trend: TrendingUp } as const;

/** Dark card: each open role and how close its shortlist is to the target. */
export function OpenRolesCard() {
  const totalShort = roles.reduce((n, r) => n + r.shortlisted, 0);
  const totalTarget = roles.reduce((n, r) => n + r.target, 0);
  return (
    <section
      className="@container relative isolate flex h-full w-full flex-col overflow-hidden rounded-2xl p-4 text-white shadow-[0_10px_30px_-14px_rgba(20,40,90,0.55)]"
      style={{
        // Navy top-left, bright blue across the middle, warm peach in the bottom-right (from the reference).
        background:
          "radial-gradient(60% 75% at 100% 100%, #f6a46c 0%, rgba(246,164,108,0.55) 35%, transparent 70%), radial-gradient(55% 70% at 85% 35%, #9ec6f5 0%, transparent 70%), linear-gradient(135deg, #0f2a66 0%, #1d4596 35%, #3f74c8 65%, #8db4e6 100%)",
      }}
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5 text-[13px] font-medium text-white">
          <span className="grid size-7 place-items-center rounded-full bg-white/90 text-[#0f2a66]">
            <BriefcaseBusiness className="size-3.5" strokeWidth={2} />
          </span>
          Open roles
        </div>
        <AddRoleDialog
          triggerClassName="fx-btn inline-flex h-7 items-center gap-1.5 rounded-full bg-white pl-1.5 pr-3 text-xs font-medium text-[#0f2a66] hover:bg-white/90"
          trigger={<><span className="grid size-4 place-items-center rounded-full bg-[#1852e2] text-white"><Plus className="size-3" strokeWidth={2.5} /></span><Roll>Add role</Roll></>}
        />
      </div>

      <ul className="mt-3 flex flex-1 flex-col gap-1">
        {roles.map((r) => {
          const Icon = icons[r.icon as keyof typeof icons];
          const pct = Math.round((r.shortlisted / r.target) * 100);
          return (
            <li key={r.id} className="flex flex-1">
              <Link href={`/search/${r.id}`} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-white/[0.12] px-3 py-2 backdrop-blur-sm transition-colors hover:bg-white/[0.2] @md:grid-cols-[auto_minmax(0,1fr)_minmax(0,150px)_auto_auto]">
                <Icon className="size-4 text-white/75" strokeWidth={1.75} />
                <span className="min-w-0">
                  <span className="block truncate text-[13px] text-white">{r.title}</span>
                  <span className="mt-2 block h-1 rounded-full bg-white/25 @md:hidden">
                    <span className="block h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
                  </span>
                </span>
                <span className="hidden items-center gap-2 @md:flex">
                  <span className="w-8 text-right text-xs text-white/75 tabular">{pct}%</span>
                  <span className="h-1.5 flex-1 rounded-full bg-white/25">
                    <span className="block h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
                  </span>
                </span>
                <span className="text-xs text-white/75 tabular">
                  <span className="text-white">{r.shortlisted}</span> / {r.target}
                </span>
                <span className="hidden size-6 place-items-center rounded-full bg-white/25 text-white/75 group-hover:text-white @md:grid">
                  <ChevronRight className="size-3.5" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-3 px-1 pt-3 text-xs text-white/75">
        <span>
          <span className="font-medium text-white tabular">{totalShort}</span> of {totalTarget} shortlisted across {roles.length} roles
        </span>
        <span className="h-1 flex-1 rounded-full bg-white/25">
          <span className="block h-full rounded-full bg-white/70" style={{ width: `${Math.round((totalShort / totalTarget) * 100)}%` }} />
        </span>
        <span className="tabular">{Math.round((totalShort / totalTarget) * 100)}%</span>
      </div>
    </section>
  );
}
