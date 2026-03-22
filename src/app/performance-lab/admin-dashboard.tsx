"use client";

import { useState } from "react";
import { initialFilters } from "./constants";
import { createMockCustomers } from "./data";
import CustomerDetails from "./components/customer-details";
import CustomerList from "./components/customer-list";
import DashboardHero from "./components/dashboard-hero";
import DebugPanel from "./components/debug-panel";
import FilterBar from "./components/filter-bar";
import KpiCard from "./components/kpi-card";
import TopTagsCard from "./components/top-tags-card";
import type { FiltersState, KpiSummary } from "./types";
import { formatCurrency, formatNumber, getSelectedCustomer } from "./utils";

const initialCustomers = createMockCustomers(800);

export default function AdminDashboard() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [filters, setFilters] = useState<FiltersState>(initialFilters);
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(
    initialCustomers[0]?.id ?? null,
  );
  const [compactMode, setCompactMode] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(true);

  const filteredCustomers = customers
    .filter((customer) => {
      const normalizedSearch = filters.search.trim().toLowerCase();
      const searchMatches =
        normalizedSearch.length === 0 ||
        `${customer.name} ${customer.company} ${customer.tags.join(" ")}`
          .toLowerCase()
          .includes(normalizedSearch);
      const statusMatches =
        filters.status === "all" || customer.status === filters.status;
      const teamMatches =
        filters.team === "all" || customer.team === filters.team;
      const highValueMatches =
        !filters.highValueOnly || customer.revenue >= 12000;

      // TODO: Practice useMemo here.
      // This intentionally expensive loop makes search/filter changes feel heavier.
      let frictionScore = 0;
      for (let index = 0; index < 2500; index += 1) {
        frictionScore +=
          Math.sqrt((customer.healthScore + index) % 97) +
          Math.sin(customer.orderCount + index);
      }

      return (
        searchMatches &&
        statusMatches &&
        teamMatches &&
        highValueMatches &&
        frictionScore > -1
      );
    })
    .sort((left, right) => {
      switch (filters.sortBy) {
        case "revenue-asc":
          return left.revenue - right.revenue;
        case "last-active-desc":
          return (
            new Date(right.lastActiveAt).getTime() -
            new Date(left.lastActiveAt).getTime()
          );
        case "name-asc":
          return left.name.localeCompare(right.name);
        case "revenue-desc":
        default:
          return right.revenue - left.revenue;
      }
    });

  const visibleCustomers = filteredCustomers.slice(0, compactMode ? 12 : 24);

  const kpis = filteredCustomers.reduce<KpiSummary>(
    (summary, customer) => {
      summary.totalCustomers += 1;
      summary.totalRevenue += customer.revenue;

      if (customer.status === "active") {
        summary.activeCustomers += 1;
      }

      if (customer.priority === "high" || customer.status === "churn-risk") {
        summary.highRiskCustomers += 1;
      }

      for (let index = 0; index < 1800; index += 1) {
        summary.load += Math.cos(customer.healthScore + index) * 0.000001;
      }

      return summary;
    },
    {
      totalCustomers: 0,
      activeCustomers: 0,
      highRiskCustomers: 0,
      totalRevenue: 0,
      load: 0,
    },
  );

  const selectedCustomer = getSelectedCustomer(customers, selectedCustomerId);

  const tagBreakdown = filteredCustomers.reduce<Record<string, number>>(
    (summary, customer) => {
      customer.tags.forEach((tag) => {
        summary[tag] = (summary[tag] ?? 0) + 1;
      });

      return summary;
    },
    {},
  );

  const topTags = Object.entries(tagBreakdown)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 4);

  function updateFilter<K extends keyof FiltersState>(
    key: K,
    value: FiltersState[K],
  ) {
    setFilters((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function toggleFavorite(customerId: number) {
    setCustomers((current) =>
      current.map((customer) =>
        customer.id === customerId
          ? { ...customer, isFavorite: !customer.isFavorite }
          : customer,
      ),
    );
  }

  function archiveCustomer(customerId: number) {
    setCustomers((current) =>
      current.map((customer) =>
        customer.id === customerId
          ? { ...customer, status: "archived", priority: "low" }
          : customer,
      ),
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#fef3c7,_transparent_22%),linear-gradient(180deg,_#fffdf8_0%,_#f5efe4_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[32px] border border-amber-950/10 bg-white/90 shadow-[0_24px_70px_rgba(84,54,24,0.12)] backdrop-blur">
          <DashboardHero />

          <div className="flex flex-col gap-6 p-4 sm:p-6">
            <FilterBar
              filters={filters}
              onChange={updateFilter}
              compactMode={compactMode}
              onToggleCompact={() => setCompactMode((current) => !current)}
              detailsOpen={detailsOpen}
              onToggleDetails={() => setDetailsOpen((current) => !current)}
            />

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <KpiCard
                label="Visible customers"
                value={formatNumber(kpis.totalCustomers)}
                hint="Changes as you filter the list"
              />
              <KpiCard
                label="Active accounts"
                value={formatNumber(kpis.activeCustomers)}
                hint="Good candidate for memoized summary work"
              />
              <KpiCard
                label="High-risk accounts"
                value={formatNumber(kpis.highRiskCustomers)}
                hint="Notice this recomputes on unrelated state changes"
              />
              <KpiCard
                label="Visible revenue"
                value={formatCurrency(kpis.totalRevenue)}
                hint="Expensive summary on purpose"
              />
            </section>

            <section className="grid gap-6 xl:grid-cols-[minmax(0,1.75fr)_minmax(320px,0.9fr)]">
              <div className="overflow-hidden rounded-[28px] border border-amber-950/10 bg-stone-50/70 shadow-sm">
                <div className="flex items-center justify-between border-b border-amber-950/10 px-4 py-4 sm:px-5">
                  <div>
                    <h2 className="text-lg font-semibold text-stone-900">
                      Customer queue
                    </h2>
                    <p className="text-sm text-stone-600">
                      {filteredCustomers.length} matches, showing{" "}
                      {visibleCustomers.length}
                    </p>
                  </div>
                  <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 shadow-sm">
                    {compactMode ? "Compact view" : "Expanded view"}
                  </div>
                </div>

                <div className="max-h-[820px] overflow-y-auto px-3 py-3 sm:px-4">
                  <CustomerList
                    customers={visibleCustomers}
                    selectedCustomerId={selectedCustomerId}
                    compactMode={compactMode}
                    onSelectCustomer={setSelectedCustomerId}
                    onToggleFavorite={toggleFavorite}
                    onArchiveCustomer={archiveCustomer}
                  />
                </div>
              </div>

              <div className="space-y-6">
                {detailsOpen ? (
                  <CustomerDetails customer={selectedCustomer} />
                ) : (
                  <section className="rounded-[28px] border border-dashed border-stone-300 bg-stone-50/70 p-6 text-sm leading-7 text-stone-600">
                    The details drawer is closed. Opening and closing this panel
                    is a great way to check whether the list rerenders more than
                    it needs to.
                  </section>
                )}

                <DebugPanel
                  totalCustomers={customers.length}
                  filteredCustomers={filteredCustomers.length}
                  selectedCustomer={selectedCustomer}
                  compactMode={compactMode}
                  detailsOpen={detailsOpen}
                  search={filters.search}
                />

                <TopTagsCard topTags={topTags} />
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}
