export const requestCategories = [
  "Home services",
  "Events",
  "Design & creative",
  "Moving",
  "Technology",
] as const;

export type RequestCategory = (typeof requestCategories)[number];
