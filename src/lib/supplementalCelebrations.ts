import { SUPPORTED_COUNTRIES } from "@/lib/countries";
import type { CalendarEventPreview, CelebrationCategoryId, CountryCode, HolidayKind } from "@/types/calendar";

interface SupplementalRule {
  countryCode: CountryCode;
  categoryId: CelebrationCategoryId;
  holidayName: string;
  holidayType: HolidayKind;
  getDate: (year: number) => string;
}

const countryByCode = new Map(SUPPORTED_COUNTRIES.map((country) => [country.code, country]));

function iso(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function nthWeekdayOfMonth(year: number, month: number, weekday: number, occurrence: number): string {
  const firstOfMonth = new Date(Date.UTC(year, month - 1, 1));
  const offset = (weekday - firstOfMonth.getUTCDay() + 7) % 7;
  const day = 1 + offset + (occurrence - 1) * 7;
  return iso(year, month, day);
}

function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

function westernEaster(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function easterOffset(year: number, days: number): string {
  const date = addDays(westernEaster(year), days);
  return iso(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

function titleFor(categoryId: CelebrationCategoryId, countryName: string): string {
  const label = categoryId === "mothersDay" ? "Mother's Day" : "Father's Day";
  return `${label} — ${countryName}`;
}

/*
 * Some family observances are not included in date-holidays for every country.
 * These supplemental rules are recurring formulas, not hardcoded yearly dates.
 * Keep them centralized so coverage can be reviewed country by country.
 */
const SUPPLEMENTAL_RULES: SupplementalRule[] = [
  { countryCode: "PE", categoryId: "mothersDay", holidayName: "Día de la Madre", holidayType: "observance", getDate: (year) => nthWeekdayOfMonth(year, 5, 0, 2) },
  { countryCode: "KR", categoryId: "mothersDay", holidayName: "Parents' Day", holidayType: "observance", getDate: (year) => iso(year, 5, 8) },
  { countryCode: "JP", categoryId: "mothersDay", holidayName: "母の日", holidayType: "observance", getDate: (year) => nthWeekdayOfMonth(year, 5, 0, 2) },

  { countryCode: "ES", categoryId: "fathersDay", holidayName: "Día del Padre", holidayType: "observance", getDate: (year) => iso(year, 3, 19) },
  { countryCode: "PE", categoryId: "fathersDay", holidayName: "Día del Padre", holidayType: "observance", getDate: (year) => nthWeekdayOfMonth(year, 6, 0, 3) },
  { countryCode: "SE", categoryId: "fathersDay", holidayName: "Fars dag", holidayType: "observance", getDate: (year) => nthWeekdayOfMonth(year, 11, 0, 2) },
  { countryCode: "FR", categoryId: "fathersDay", holidayName: "Fête des Pères", holidayType: "observance", getDate: (year) => nthWeekdayOfMonth(year, 6, 0, 3) },
  { countryCode: "IT", categoryId: "fathersDay", holidayName: "Festa del papà", holidayType: "observance", getDate: (year) => iso(year, 3, 19) },
  { countryCode: "DE", categoryId: "fathersDay", holidayName: "Vatertag", holidayType: "observance", getDate: (year) => easterOffset(year, 39) },
  { countryCode: "MX", categoryId: "fathersDay", holidayName: "Día del Padre", holidayType: "observance", getDate: (year) => nthWeekdayOfMonth(year, 6, 0, 3) },
  { countryCode: "JP", categoryId: "fathersDay", holidayName: "父の日", holidayType: "observance", getDate: (year) => nthWeekdayOfMonth(year, 6, 0, 3) },
  { countryCode: "KR", categoryId: "fathersDay", holidayName: "Parents' Day", holidayType: "observance", getDate: (year) => iso(year, 5, 8) }
];

export function getSupplementalCelebrationEvents(
  countryCodes: CountryCode[],
  categoryIds: CelebrationCategoryId[],
  years: number[]
): CalendarEventPreview[] {
  const wantedCountries = new Set(countryCodes);
  const wantedCategories = new Set(categoryIds);

  return SUPPLEMENTAL_RULES.flatMap((rule) => {
    const country = countryByCode.get(rule.countryCode);
    if (!country || !wantedCountries.has(rule.countryCode) || !wantedCategories.has(rule.categoryId)) return [];

    return years.map((year) => {
      const date = rule.getDate(year);
      return {
        id: `${rule.countryCode}-${rule.categoryId}-${date}-supplemental`,
        date,
        year,
        title: titleFor(rule.categoryId, country.name),
        categoryId: rule.categoryId,
        countryCode: rule.countryCode,
        countryName: country.name,
        countryFlag: country.flag,
        holidayName: rule.holidayName,
        holidayType: rule.holidayType,
        sourceType: "supplemental"
      };
    });
  });
}
