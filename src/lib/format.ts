export function formatYearRange(
  startYear: number,
  endYear: number | null,
): string {
  return `${startYear} – ${endYear ?? "Present"}`;
}