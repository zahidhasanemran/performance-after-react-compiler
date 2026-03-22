import type {
  CustomerRecord,
  CustomerStatus,
  PriorityLevel,
  TeamName,
} from "./types";

export function createMockCustomers(count: number): CustomerRecord[] {
  const firstNames = [
    "Ava",
    "Liam",
    "Noah",
    "Emma",
    "Mia",
    "Lucas",
    "Sophia",
    "Ethan",
    "Isla",
    "Mason",
    "Nora",
    "Logan",
  ];
  const lastNames = [
    "Patel",
    "Nguyen",
    "Santos",
    "Brooks",
    "Khan",
    "Turner",
    "Kim",
    "Garcia",
    "Young",
    "Ahmed",
    "Walker",
    "Diaz",
  ];
  const companies = [
    "Northwind Labs",
    "Blue Mesa Health",
    "Orbit Retail",
    "Signal Peak AI",
    "Fieldstone Logistics",
    "Riverline Travel",
    "Copperlane HR",
    "Brightforge Ops",
  ];
  const tags = [
    "renewal",
    "enterprise",
    "expansion",
    "vip",
    "urgent",
    "integration",
    "pilot",
    "international",
  ];
  const statuses: CustomerStatus[] = [
    "active",
    "paused",
    "churn-risk",
    "archived",
  ];
  const teams: TeamName[] = ["Sales", "Support", "Success", "Growth"];
  const priorities: PriorityLevel[] = ["low", "medium", "high"];

  return Array.from({ length: count }, (_, index) => {
    const firstName = firstNames[index % firstNames.length];
    const lastName = lastNames[(index * 3) % lastNames.length];
    const company = companies[(index * 5) % companies.length];
    const status = statuses[index % statuses.length];
    const team = teams[(index * 7) % teams.length];
    const priority = priorities[(index * 11) % priorities.length];
    const revenue = 2200 + ((index * 923) % 47000);
    const orderCount = 12 + ((index * 17) % 140);
    const healthScore = 48 + ((index * 13) % 53);
    const dayOffset = (index * 9) % 120;
    const assignedTags = [
      tags[index % tags.length],
      tags[(index + 2) % tags.length],
      tags[(index + 5) % tags.length],
    ];

    return {
      id: index + 1,
      name: `${firstName} ${lastName}`,
      company,
      status,
      team,
      lastActiveAt: new Date(
        Date.now() - dayOffset * 24 * 60 * 60 * 1000,
      ).toISOString(),
      revenue,
      priority,
      tags: assignedTags,
      isFavorite: index % 6 === 0,
      orderCount,
      healthScore,
    };
  });
}
