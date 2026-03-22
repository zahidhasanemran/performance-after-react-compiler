import { useRenderCount } from "../use-render-count";

export default function DashboardHero() {
  const renderCount = useRenderCount("dashboard");

  return (
    <div className="border-b border-amber-950/10 bg-[linear-gradient(135deg,_rgba(146,64,14,0.98),_rgba(120,53,15,0.86))] px-6 py-8 text-amber-50 sm:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-amber-200/80">
            React Performance Lab
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Customer operations dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-amber-50/85 sm:text-base">
            This page is intentionally a little inefficient. Use it to practice
            spotting wasted rerenders and expensive calculations, then improve
            it with <code>useMemo</code>, <code>React.memo</code>, and{" "}
            <code>useCallback</code>.
          </p>
        </div>
        <div className="rounded-3xl border border-white/15 bg-white/10 px-4 py-4 text-sm text-amber-50/90 shadow-inner shadow-black/10">
          <p className="font-semibold">Practice mission</p>
          <p className="mt-2 max-w-md leading-6">
            Type in search, toggle compact mode, open and close details, and
            watch the render counters. Then optimize only where it matters.
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-amber-100/70">
            Dashboard renders: {renderCount}
          </p>
        </div>
      </div>
    </div>
  );
}
