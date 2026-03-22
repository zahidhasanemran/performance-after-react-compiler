import type { CustomerRowProps } from "../types";
import { useRenderCount } from "../use-render-count";
import { formatCurrency, formatDate, statusBadgeClassName } from "../utils";

export default function CustomerRow({
  customer,
  isSelected,
  compactMode,
  onSelect,
  onToggleFavorite,
  onArchive,
}: CustomerRowProps) {
  const renderCount = useRenderCount(`customer-row-${customer.id}`);

  // TODO: Practice React.memo here.
  // This row is a strong candidate once callback props stop changing.
  return (
    <article
      className={`rounded-[24px] border px-4 py-4 transition ${
        isSelected
          ? "border-amber-700 bg-amber-50 shadow-[0_16px_40px_rgba(146,64,14,0.16)]"
          : "border-stone-200 bg-white shadow-sm"
      }`}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <button type="button" onClick={onSelect} className="text-left">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-stone-950">
              {customer.name}
            </h3>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadgeClassName(
                customer.status,
              )}`}
            >
              {customer.status}
            </span>
            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600">
              {customer.team}
            </span>
          </div>
          <p className="mt-2 text-sm text-stone-600">
            {customer.company} - {customer.orderCount} orders - Last active{" "}
            {formatDate(customer.lastActiveAt)}
          </p>
          {!compactMode ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {customer.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </button>

        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <div className="rounded-2xl bg-stone-100 px-3 py-2 text-right">
            <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
              Revenue
            </p>
            <p className="mt-1 text-lg font-semibold text-stone-950">
              {formatCurrency(customer.revenue)}
            </p>
          </div>
          <div className="rounded-2xl bg-stone-100 px-3 py-2 text-right">
            <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
              Row renders
            </p>
            <p className="mt-1 text-lg font-semibold text-stone-950">
              {renderCount}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleFavorite}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              customer.isFavorite
                ? "bg-amber-800 text-amber-50"
                : "bg-stone-900 text-stone-50"
            }`}
          >
            {customer.isFavorite ? "Favorited" : "Favorite"}
          </button>
          <button
            type="button"
            onClick={onArchive}
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm ring-1 ring-stone-200 transition hover:bg-stone-100"
          >
            Archive
          </button>
        </div>
      </div>
    </article>
  );
}
