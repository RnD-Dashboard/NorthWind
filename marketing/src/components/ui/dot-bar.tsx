import { cn } from "@/lib/utils";

/*
 * Dotted progress bar (FinManage "My goal" style). A row of dots that fills any width: faint grey dots
 * for the track, and the filled share drawn as a gradient seen through the same dot pattern.
 * The fill width snaps to whole dots so none is cut in half.
 */
const STEP = 8; // px between dot centres
const dots = (color: string) => `radial-gradient(circle at ${STEP / 2}px 50%, ${color} 2.5px, transparent 3px)`;

export function DotBar({ pct, tone = "blue", className }: { pct: number; tone?: "blue" | "ink"; className?: string }) {
  const fill = tone === "ink" ? "#16181d" : "linear-gradient(90deg, #8ab4ff, #3b7bf6 60%, #2a66e8)";
  const mask = dots("#000");
  return (
    <span
      role="img"
      aria-label={`${pct}%`}
      className={cn("relative block h-[6px]", className)}
      style={{ backgroundImage: dots("#dfe3ea"), backgroundSize: `${STEP}px 6px`, backgroundRepeat: "repeat-x" }}
    >
      <span
        className="absolute inset-y-0 left-0"
        style={{
          width: `round(down, ${pct}%, ${STEP}px)`,
          background: fill,
          maskImage: mask, WebkitMaskImage: mask,
          maskSize: `${STEP}px 6px`, WebkitMaskSize: `${STEP}px 6px`,
          maskRepeat: "repeat-x", WebkitMaskRepeat: "repeat-x",
        }}
      />
    </span>
  );
}
