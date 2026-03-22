import { sortOptions, statusOptions, teamOptions } from "../constants";
import type { FilterBarProps, FiltersState } from "../types";
import { useRenderCount } from "../use-render-count";

export default function FilterBar({
  filters,
  onChange,
  compactMode,
  onToggleCompact,
  detailsOpen,
  onToggleDetails,
}: FilterBarProps) {
  const renderCount = useRenderCount("filter-bar");

  return (
    <section className="rounded-[28px] border border-amber-950/10 bg-stone-50/80 p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-stone-900">
            Filter and inspect
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Typing here should make the current bottlenecks easy to notice.
          </p>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 shadow-sm">
          Filter bar renders: {renderCount}
        </span>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
        <label className="space-y-2 text-sm text-stone-700">
          <span className="font-medium">Search customers</span>
          <input
            value={filters.search}
            onChange={(event) => onChange("search", event.target.value)}
            placeholder="Search by name, company, or tag"
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-200"
          />
        </label>

        <label className="space-y-2 text-sm text-stone-700">
          <span className="font-medium">Status</span>
          <select
            value={filters.status}
            onChange={(event) =>
              onChange("status", event.target.value as FiltersState["status"])
            }
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-200"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm text-stone-700">
          <span className="font-medium">Team</span>
          <select
            value={filters.team}
            onChange={(event) =>
              onChange("team", event.target.value as FiltersState["team"])
            }
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-200"
          >
            {teamOptions.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm text-stone-700">
          <span className="font-medium">Sort by</span>
          <select
            value={filters.sortBy}
            onChange={(event) =>
              onChange("sortBy", event.target.value as FiltersState["sortBy"])
            }
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-200"
          >
            {sortOptions.map((sortOption) => (
              <option key={sortOption.value} value={sortOption.value}>
                {sortOption.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onChange("highValueOnly", !filters.highValueOnly)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            filters.highValueOnly
              ? "bg-amber-800 text-amber-50"
              : "bg-white text-stone-700 shadow-sm"
          }`}
        >
          {filters.highValueOnly
            ? "Showing high value only"
            : "Show high value only"}
        </button>

        <button
          type="button"
          onClick={onToggleCompact}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            compactMode
              ? "bg-stone-900 text-stone-50"
              : "bg-white text-stone-700 shadow-sm"
          }`}
        >
          {compactMode ? "Compact mode on" : "Compact mode off"}
        </button>

        <button
          type="button"
          onClick={onToggleDetails}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            detailsOpen
              ? "bg-emerald-800 text-emerald-50"
              : "bg-white text-stone-700 shadow-sm"
          }`}
        >
          {detailsOpen ? "Hide details panel" : "Show details panel"}
        </button>
      </div>
    </section>
  );
}
