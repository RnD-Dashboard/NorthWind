import { cn } from "@/lib/utils";

/** Circular match score. */
export function MatchRing({ value, size = 44, className }: { value: number; size?: number; className?: string }) {
  const stroke = size >= 56 ? 5 : 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className={cn("relative grid shrink-0 place-items-center", className)} style={{ width: size, height: size }} aria-label={`${value}% match`}>
      <svg width={size} height={size} className="-rotate-90">
        {/* v2: strong matches use the same blue gradient as the dashboard line chart */}
        <defs>
          <linearGradient id="match-ring-blue" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#8ec5ff" />
            <stop offset="55%" stopColor="#3b7bf6" />
            <stop offset="100%" stopColor="#1d4fc4" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e3e7ee" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={value >= 80 ? "url(#match-ring-blue)" : "var(--gray-400)"}
          strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)}
        />
      </svg>
      <span className={cn("absolute font-medium tabular", size >= 56 ? "text-[15px]" : "text-[12px]")}>{value}%</span>
    </span>
  );
}
