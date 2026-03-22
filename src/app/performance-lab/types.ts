export type CustomerStatus = "active" | "paused" | "churn-risk" | "archived";
export type TeamName = "Sales" | "Support" | "Success" | "Growth";
export type PriorityLevel = "low" | "medium" | "high";
export type SortKey =
  | "revenue-desc"
  | "revenue-asc"
  | "last-active-desc"
  | "name-asc";

export type CustomerRecord = {
  id: number;
  name: string;
  company: string;
  status: CustomerStatus;
  team: TeamName;
  lastActiveAt: string;
  revenue: number;
  priority: PriorityLevel;
  tags: string[];
  isFavorite: boolean;
  orderCount: number;
  healthScore: number;
};

export type FiltersState = {
  search: string;
  status: CustomerStatus | "all";
  team: TeamName | "all";
  sortBy: SortKey;
  highValueOnly: boolean;
};

export type KpiSummary = {
  totalCustomers: number;
  activeCustomers: number;
  highRiskCustomers: number;
  totalRevenue: number;
  load: number;
};

export type FilterBarProps = {
  filters: FiltersState;
  onChange: <K extends keyof FiltersState>(
    key: K,
    value: FiltersState[K],
  ) => void;
  compactMode: boolean;
  onToggleCompact: () => void;
  detailsOpen: boolean;
  onToggleDetails: () => void;
};

export type KpiCardProps = {
  label: string;
  value: string;
  hint: string;
};

export type CustomerRowProps = {
  customer: CustomerRecord;
  isSelected: boolean;
  compactMode: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
  onArchive: () => void;
};

export type CustomerListProps = {
  customers: CustomerRecord[];
  selectedCustomerId: number | null;
  compactMode: boolean;
  onSelectCustomer: (customerId: number) => void;
  onToggleFavorite: (customerId: number) => void;
  onArchiveCustomer: (customerId: number) => void;
};

export type DebugPanelProps = {
  totalCustomers: number;
  filteredCustomers: number;
  selectedCustomer: CustomerRecord | null;
  compactMode: boolean;
  detailsOpen: boolean;
  search: string;
};
