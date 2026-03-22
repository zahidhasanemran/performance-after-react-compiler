import type { CustomerRecord } from "../types";
import { useRenderCount } from "../use-render-count";
import { formatCurrency, formatDate } from "../utils";

type CustomerDetailsProps = {
  customer: CustomerRecord | null;
};

export default function CustomerDetails({ customer }: CustomerDetailsProps) {
  const renderCount = useRenderCount("customer-details");

  if (!customer) {
    return (
      <section className="rounded-[28px] border border-stone-200 bg-white/80 p-6 shadow-sm">
        <p className="text-sm text-stone-600">Select a customer to inspect.</p>
      </section>
    );
  }

  return (
    <section className="rounded-[28px] border border-amber-950/10 bg-white/85 p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-stone-500">
            Customer details
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-950">
            {customer.name}
          </h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            {customer.company} is currently managed by the {customer.team} team
            with a {customer.priority} priority watch level.
          </p>
        </div>
        <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
          Details renders: {renderCount}
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <DetailStat label="Revenue" value={formatCurrency(customer.revenue)} />
        <DetailStat label="Health score" value={String(customer.healthScore)} />
        <DetailStat label="Orders" value={String(customer.orderCount)} />
        <DetailStat
          label="Last active"
          value={formatDate(customer.lastActiveAt)}
        />
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold text-stone-800">Tags</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {customer.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-950"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl bg-stone-50 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-stone-500">
        {label}
      </p>
      <p className="mt-2 text-lg font-semibold text-stone-950">{value}</p>
    </div>
  );
}
