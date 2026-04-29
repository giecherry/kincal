export const MAX_YEAR_SPAN = 20;

export function getCurrentYear(): number {
  return new Date().getFullYear();
}

export function clampYearRange(startYear: number, endYear: number) {
  const normalizedStart = Number.isFinite(startYear) ? Math.trunc(startYear) : getCurrentYear();
  const normalizedEnd = Number.isFinite(endYear) ? Math.trunc(endYear) : normalizedStart;
  const safeEnd = Math.max(normalizedStart, Math.min(normalizedEnd, normalizedStart + MAX_YEAR_SPAN));

  return {
    startYear: normalizedStart,
    endYear: safeEnd
  };
}

export function yearsBetween(startYear: number, endYear: number): number[] {
  return Array.from({ length: endYear - startYear + 1 }, (_, index) => startYear + index);
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(`${isoDate}T12:00:00`));
}

export function isoDateOnly(dateValue: string | Date): string {
  if (dateValue instanceof Date) {
    return dateValue.toISOString().slice(0, 10);
  }

  return dateValue.slice(0, 10);
}
