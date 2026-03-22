import type { CustomerListProps } from "../types";
import CustomerRow from "./customer-row";

export default function CustomerList({
  customers,
  selectedCustomerId,
  compactMode,
  onSelectCustomer,
  onToggleFavorite,
  onArchiveCustomer,
}: CustomerListProps) {
  return (
    <div className="space-y-3">
      {customers.map((customer) => (
        <CustomerRow
          key={customer.id}
          customer={customer}
          isSelected={customer.id === selectedCustomerId}
          compactMode={compactMode}
          // TODO: Practice useCallback here.
          // These inline handlers change identity on every render.
          onSelect={() => onSelectCustomer(customer.id)}
          onToggleFavorite={() => onToggleFavorite(customer.id)}
          onArchive={() => onArchiveCustomer(customer.id)}
        />
      ))}
    </div>
  );
}
