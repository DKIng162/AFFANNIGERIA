export type MagazinePageSelection =
  | { page: number; action: "use-all" }
  | { page: number; action: "remove-page" }
  | { page: number; action: "remove-pictures"; pictures: number[] };

export const magazinePageSelections: MagazinePageSelection[] = [
  { page: 1, action: "use-all" },
  { page: 2, action: "remove-page" },
  { page: 3, action: "use-all" },
  { page: 4, action: "use-all" },
  { page: 5, action: "remove-pictures", pictures: [12, 13, 14] },
  { page: 6, action: "remove-pictures", pictures: [2, 6, 8, 11, 15] },
  { page: 7, action: "remove-pictures", pictures: [2, 3, 6, 9, 11, 12, 13] },
  { page: 8, action: "remove-pictures", pictures: [1, 2, 3, 4, 5, 6, 8, 10] },
  { page: 9, action: "remove-pictures", pictures: [2, 3, 4] },
  { page: 10, action: "remove-page" },
  ...Array.from({ length: 9 }, (_, index) => ({
    page: index + 11,
    action: "use-all" as const,
  })),
  { page: 20, action: "remove-page" },
  { page: 21, action: "remove-page" },
  ...Array.from({ length: 12 }, (_, index) => ({
    page: index + 22,
    action: "use-all" as const,
  })),
  { page: 34, action: "remove-pictures", pictures: [3, 5, 6, 8] },
  { page: 35, action: "use-all" },
  { page: 36, action: "use-all" },
  { page: 37, action: "remove-page" },
  { page: 38, action: "remove-page" },
  { page: 39, action: "remove-pictures", pictures: [3, 5, 6, 14, 15] },
  ...Array.from({ length: 4 }, (_, index) => ({
    page: index + 40,
    action: "use-all" as const,
  })),
  { page: 44, action: "remove-pictures", pictures: [8, 11, 32] },
  { page: 45, action: "remove-pictures", pictures: [9, 13, 31, 32] },
  { page: 46, action: "remove-pictures", pictures: [2, 6, 8] },
  ...Array.from({ length: 3 }, (_, index) => ({
    page: index + 47,
    action: "use-all" as const,
  })),
  { page: 50, action: "remove-pictures", pictures: [4] },
  { page: 51, action: "remove-pictures", pictures: [2] },
  { page: 52, action: "remove-pictures", pictures: [1, 3, 6, 9] },
  { page: 53, action: "remove-pictures", pictures: [2, 9] },
  ...Array.from({ length: 5 }, (_, index) => ({
    page: index + 54,
    action: "use-all" as const,
  })),
  {
    page: 59,
    action: "remove-pictures",
    pictures: [2, 3, 4, 6, 9, 10, 11, 15, 16],
  },
  { page: 60, action: "remove-page" },
];

export function isMagazinePageIncluded(page: number) {
  return (
    magazinePageSelections.find((selection) => selection.page === page)
      ?.action !== "remove-page"
  );
}
