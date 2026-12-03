import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* Dashboard v2 colours (from the reference): #f2f2f2 page, #f8f8f8 cards, blue #1852e2 accent,
   green for gains and pink for drops. */

export function Delta({ value, suffix = "vs last week", className }: { value: number; suffix?: string; className?: string }) {
  const up = value >= 0;
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs", className)}>
      <span className={cn("grid size-4 place-items-center rounded-full text-white", up ? "bg-[#1e8f41]" : "bg-[#d6336c]")}>
        {up ? <ArrowUpRight className="size-2.5" strokeWidth={3} /> : <ArrowDownRight className="size-2.5" strokeWidth={3} />}
      </span>
      <span className={cn("font-medium tabular", up ? "text-[#1e8f41]" : "text-[#d6336c]")}>
        {up ? "+" : ""}
        {value}%
      </span>
      <span className="text-muted-foreground">{suffix}</span>
    </span>
  );
}

export function Card({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("rounded-2xl border border-[#e8e8e8] bg-[#f8f8f8] p-4", className)} {...props} />;
}

export function CardTitle({ icon: Icon, children, className }: { icon: React.ElementType; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-[13px] font-medium", className)}>
      <span className="grid size-7 place-items-center rounded-full bg-white text-gray-600 ring-1 ring-[#e8e8e8]">
        <Icon className="size-3.5" strokeWidth={1.75} />
      </span>
      {children}
    </div>
  );
}

/** Hatched fills used for secondary data, like the striped bars in the reference. */
export const HATCH_BLUE = "[background-image:repeating-linear-gradient(135deg,#3f6fd6_0_2px,#a9c0f0_2px_5px)]";
export const HATCH_GREY = "[background-image:repeating-linear-gradient(135deg,#c4c4c4_0_1.5px,#ebebeb_1.5px_4px)]";
export const BLUE = "#1852e2";
