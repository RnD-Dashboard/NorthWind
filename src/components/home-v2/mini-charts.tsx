import { cn } from "@/lib/utils";

/* Small charts for the v2 metric cards (styles from the reference: smooth line with dots, dot matrix). */

type Point = { label: string; value: number };

function Axis({ data }: { data: Point[] }) {
  return (
    <div className="mt-2 flex justify-between text-[10px] text-gray-400 tabular">
      <span>{data[0].label}</span>
      <span>{data[Math.floor(data.length / 2)].label}</span>
      <span>Today</span>
    </div>
  );
}

/** Smooth line with dots on a few days and faint vertical guides. */
export function LineChart({ data }: { data: Point[] }) {
  const W = 300, H = 72, max = Math.max(...data.map((d) => d.value)), min = Math.min(...data.map((d) => d.value));
  const pts = data.map((d, i) => [(i / (data.length - 1)) * W, H - 8 - ((d.value - min) / (max - min || 1)) * (H - 18)] as const);
  const path = pts.map(([x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    return `C${cx},${py} ${cx},${y} ${x},${y}`;
  }).join(" ");
  const marks = [1, 4, 7, 10, data.length - 1];
  return (
    <div className="mt-auto pt-4">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-[72px] w-full overflow-visible">
        {Array.from({ length: 7 }).map((_, i) => {
          const x = (i / 6) * W;
          return <line key={i} x1={x} x2={x} y1="0" y2={H} stroke="#000" strokeOpacity="0.06" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />;
        })}
        <defs>
          {/* multi-tone stroke: soft sky blue into the bright accent blue */}
          <linearGradient id="v2-line-stroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#8ec5ff" />
            <stop offset="55%" stopColor="#3b7bf6" />
            <stop offset="100%" stopColor="#1d4fc4" />
          </linearGradient>
          <linearGradient id="v2-line-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3b7bf6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#3b7bf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${path} L${W},${H} L0,${H} Z`} fill="url(#v2-line-fill)" />
        <path d={path} fill="none" stroke="url(#v2-line-stroke)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* dots are HTML so they stay round when the chart stretches */}
      <div className="relative -mt-[72px] h-[72px]">
        {marks.map((i) => {
          const [x, y] = pts[i];
          const last = i === data.length - 1;
          return (
            <span key={i} title={`${data[i].label}: ${data[i].value}`} className={cn("absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white", last ? "bg-ink-900" : "bg-brand-500")} style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }} />
          );
        })}
      </div>
      <Axis data={data} />
    </div>
  );
}

/* Teal tones for the dot matrix, darkest at the bottom of each column. */
const TEAL = ["#0f9f9a", "#14b8b0", "#2cc9c0", "#5ad8cf", "#8ae5dd", "#b4efe9"];

/** One column of dots per day; filled dots are the day's count (in teal tones), the rest stay faint. */
export function DotMatrix({ data, rows = 6 }: { data: Point[]; rows?: number }) {
  return (
    <div className="mt-auto pt-4">
      <div className="flex h-[72px] items-end justify-between">
        {data.map((d, i) => (
          <span key={d.label} className="flex flex-col-reverse gap-[5px]" title={`${d.label}: ${d.value}`}>
            {Array.from({ length: rows }).map((_, k) => (
              <span key={k} className={cn("size-[6px] rounded-full", k >= d.value && "bg-gray-100")} style={k < d.value ? { backgroundColor: i === data.length - 1 ? "var(--brand-500)" : TEAL[k % TEAL.length] } : undefined} />
            ))}
          </span>
        ))}
      </div>
      <Axis data={data} />
    </div>
  );
}
