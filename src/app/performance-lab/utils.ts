import type { CustomerRecord, CustomerStatus } from "./types";

export function statusBadgeClassName(status: CustomerStatus) {
  switch (status) {
    case "active":
      return "bg-emerald-100 text-emerald-800";
    case "paused":
      return "bg-sky-100 text-sky-800";
    case "churn-risk":
      return "bg-rose-100 text-rose-800";
    case "archived":
      return "bg-stone-200 text-stone-700";
    default:
      return "bg-stone-200 text-stone-700";
  }
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export function getSelectedCustomer(
  customers: CustomerRecord[],
  selectedCustomerId: number | null,
) {
  return customers.find((customer) => customer.id === selectedCustomerId) ?? null;
}
