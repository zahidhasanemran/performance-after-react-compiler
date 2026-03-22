import type { FiltersState, SortKey } from "./types";

export const statusOptions: Array<FiltersState["status"]> = [
  "all",
  "active",
  "paused",
  "churn-risk",
  "archived",
];

export const teamOptions: Array<FiltersState["team"]> = [
  "all",
  "Sales",
  "Support",
  "Success",
  "Growth",
];

export const sortOptions: Array<{ value: SortKey; label: string }> = [
  { value: "revenue-desc", label: "Revenue: High to low" },
  { value: "revenue-asc", label: "Revenue: Low to high" },
  { value: "last-active-desc", label: "Last active: Recent first" },
  { value: "name-asc", label: "Name: A to Z" },
];

export const initialFilters: FiltersState = {
  search: "",
  status: "all",
  team: "all",
  sortBy: "revenue-desc",
  highValueOnly: false,
};
