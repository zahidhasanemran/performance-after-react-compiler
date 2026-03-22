import type { KpiCardProps } from "../types";
import { useRenderCount } from "../use-render-count";

export default function KpiCard({ label, value, hint }: KpiCardProps) {
  const renderCount = useRenderCount(`kpi-${label}`);

  // TODO: Practice React.memo here after stabilizing props where needed.
  return (
    <article className="rounded-[24px] border border-amber-950/10 bg-white/80 p-5 shadow-sm">
      <p className="text-sm uppercase tracking-[0.18em] text-stone-500">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-stone-950">
        {value}
      </p>
      <p className="mt-2 text-sm leading-6 text-stone-600">{hint}</p>
      <p className="mt-4 text-xs uppercase tracking-[0.16em] text-stone-400">
        Card renders: {renderCount}
      </p>
    </article>
  );
}
