"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Plus, Search, Settings, SquarePen, UserPlus, Users } from "lucide-react";
import { CommandPalette, NewCollectionDialog } from "@/components/popups/shell-popups";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { collections, workspace } from "@/lib/mock";
import { toneClasses } from "@/lib/tone";
import { cn } from "@/lib/utils";

/*
 * v2 desktop navigation rail (FinManage style): a slim column of rounded icon tiles.
 * The four main sections moved to the tabs in the top bar; everything else from the old sidebar lives here
 * (new search, search, collections, trial, invite, knowledge hub, settings), with a label on hover.
 */
const tile = "grid size-9 place-items-center rounded-xl border border-black/[0.06] bg-white text-gray-600 shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-colors hover:text-foreground hover:border-black/[0.12]";
const activeTile = "border-transparent bg-ink-900 text-white shadow-[0_4px_10px_-4px_rgba(0,0,0,0.45)] hover:text-white";

function Tip({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" className="max-w-[220px]">{label}</TooltipContent>
    </Tooltip>
  );
}

function RailLink({ href, label, icon: Icon, active }: { href: string; label: string; icon: React.ElementType; active?: boolean }) {
  return (
    <Tip label={label}>
      <Link href={href} aria-label={label} aria-current={active ? "page" : undefined} className={cn(tile, active && activeTile)}>
        <Icon className="size-4" strokeWidth={1.75} />
      </Link>
    </Tip>
  );
}

/** Trial progress as a small ring with the days left in the middle. */
function TrialRing() {
  const left = workspace.trialDaysLeft, pct = (14 - left) / 14, r = 14, c = 2 * Math.PI * r;
  return (
    <Tip label={<><span className="font-medium text-white">Your Lasso trial is active</span><br />Enjoy {left} more days of access to Starter benefits with your free trial.</>}>
      <Link href="/settings/plan" aria-label={`Trial: ${left} days left`} className="relative grid size-9 place-items-center">
        <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
          <circle cx="18" cy="18" r={r} fill="white" stroke="var(--color-gray-100, #f0f0f0)" strokeWidth="3" />
          <circle cx="18" cy="18" r={r} fill="none" stroke="var(--brand-500)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${pct * c} ${c}`} />
        </svg>
        <span className="relative text-[11px] font-medium tabular">{left}</span>
      </Link>
    </Tip>
  );
}

export function AppRail() {
  const pathname = usePathname();
  return (
    <nav aria-label="Workspace" className="flex h-full flex-col items-center gap-2 py-3">
      <Tip label="New search  ⌘K">
        <Link href="/search/new" aria-label="New search" className={cn(tile, activeTile)}><SquarePen className="size-4" strokeWidth={1.75} /></Link>
      </Tip>
      <CommandPalette triggerClassName={tile} trigger={<Search className="size-4" strokeWidth={1.75} />} />

      <span className="my-1 h-px w-6 bg-black/[0.08]" />

      {/* Collections */}
      {collections.map((c) => (
        <Tip key={c.id} label={c.name}>
          <Link href={`/collections/${c.id}`} aria-label={c.name} className={cn(tile, pathname === `/collections/${c.id}` && "ring-2 ring-ink-900/80")}>
            <span className={cn("grid size-5 place-items-center rounded-md", toneClasses[c.tone])}><Users className="size-3" strokeWidth={2.5} /></span>
          </Link>
        </Tip>
      ))}
      <NewCollectionDialog triggerClassName="grid size-9 place-items-center rounded-xl border border-dashed border-black/[0.12] text-gray-400 hover:text-foreground" trigger={<Plus className="size-4" />} />

      <div className="mt-auto flex flex-col items-center gap-2">
        <TrialRing />
        <RailLink href="/settings/members" label="Invite team" icon={UserPlus} active={pathname.startsWith("/settings/members")} />
        <RailLink href="/help" label="Knowledge hub" icon={BookOpen} active={pathname.startsWith("/help")} />
        <RailLink href="/settings" label="Account settings" icon={Settings} active={pathname.startsWith("/settings") && !pathname.startsWith("/settings/members") && !pathname.startsWith("/settings/plan")} />
      </div>
    </nav>
  );
}
