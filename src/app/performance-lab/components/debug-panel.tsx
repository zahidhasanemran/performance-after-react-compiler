import type { DebugPanelProps } from "../types";
import { useRenderCount } from "../use-render-count";

export default function DebugPanel({
  totalCustomers,
  filteredCustomers,
  selectedCustomer,
  compactMode,
  detailsOpen,
  search,
}: DebugPanelProps) {
  const renderCount = useRenderCount("debug-panel");

  return (
    <section className="rounded-[28px] border border-stone-900/10 bg-stone-950 p-5 text-stone-100 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Debug panel</h2>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-stone-200">
          Debug renders: {renderCount}
        </span>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-stone-300">
        <DebugRow label="Total dataset size" value={String(totalCustomers)} />
        <DebugRow label="Filtered customers" value={String(filteredCustomers)} />
        <DebugRow
          label="Selected customer"
          value={selectedCustomer?.name ?? "None"}
        />
        <DebugRow label="Compact mode" value={compactMode ? "On" : "Off"} />
        <DebugRow
          label="Details drawer"
          value={detailsOpen ? "Open" : "Closed"}
        />
        <DebugRow label="Search text" value={search || "Empty"} />
      </div>
      <div className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-stone-300">
        <p className="font-semibold text-stone-100">Suggested practice order</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Memoize filtered/sorted customers and KPI calculations.</li>
          <li>Wrap row and card components with <code>React.memo</code>.</li>
          <li>Stabilize row callbacks with <code>useCallback</code>.</li>
        </ol>
      </div>
    </section>
  );
}

function DebugRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-4 py-3">
      <span className="text-stone-400">{label}</span>
      <span className="font-medium text-stone-100">{value}</span>
    </div>
  );
}
