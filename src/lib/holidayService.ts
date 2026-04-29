import Holidays from "date-holidays";
import { CELEBRATION_CATEGORIES } from "@/lib/celebrations";
import { SUPPORTED_COUNTRIES } from "@/lib/countries";
import { isoDateOnly, yearsBetween } from "@/lib/dateUtils";
import { getSupplementalCelebrationEvents } from "@/lib/supplementalCelebrations";
import type {
  CalendarEventPreview,
  CelebrationCategory,
  CelebrationCategoryId,
  CountryCode,
  HolidayKind,
  HolidaySourceRecord
} from "@/types/calendar";

const categoryById = new Map(CELEBRATION_CATEGORIES.map((category) => [category.id, category]));
const countryByCode = new Map(SUPPORTED_COUNTRIES.map((country) => [country.code, country]));

function normalizeText(value?: string): string {
  return (value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function normalizeHolidayType(type?: string): HolidayKind {
  if (!type) return "unknown";
  if (type.includes("public")) return "public";
  if (type.includes("observance")) return "observance";
  if (type.includes("bank")) return "bank";
  if (type.includes("school")) return "school";
  if (type.includes("optional")) return "optional";
  return "unknown";
}

function isCategoryMatch(holiday: HolidaySourceRecord, category: CelebrationCategory): boolean {
  const searchable = normalizeText([holiday.name, holiday.type, holiday.rule].filter(Boolean).join(" "));

  if (category.knownIdentifiers?.some((identifier) => searchable.includes(normalizeText(identifier)))) {
    return true;
  }

  return category.fallbackNamePatterns.some(
    (pattern) =>
      pattern.test(holiday.name) ||
      pattern.test(holiday.rule ?? "") ||
      pattern.test(normalizeText(holiday.name)) ||
      pattern.test(normalizeText(holiday.rule))
  );
}

function createHolidayClient(countryCode: CountryCode) {
  try {
    return new Holidays(countryCode);
  } catch {
    return null;
  }
}

export function getCelebrationEvents(
  countryCodes: CountryCode[],
  categoryIds: CelebrationCategoryId[],
  startYear: number,
  endYear: number
): CalendarEventPreview[] {
  const categories = categoryIds
    .map((id) => categoryById.get(id))
    .filter((category): category is CelebrationCategory => Boolean(category));

  if (!countryCodes.length || !categories.length) return [];

  const events: CalendarEventPreview[] = [];

  const years = yearsBetween(startYear, endYear);

  for (const countryCode of countryCodes) {
    const country = countryByCode.get(countryCode);
    const holidayClient = createHolidayClient(countryCode);
    if (!country || !holidayClient) continue;

    for (const year of years) {
      const holidays = holidayClient.getHolidays(year) as HolidaySourceRecord[];

      for (const holiday of holidays) {
        const matchedCategory = categories.find((category) => isCategoryMatch(holiday, category));
        if (!matchedCategory) continue;

        const date = isoDateOnly(holiday.date || holiday.start || `${year}-01-01`);

        events.push({
          id: `${countryCode}-${matchedCategory.id}-${date}-${normalizeText(holiday.name).replace(/\s+/g, "-")}`,
          date,
          year,
          title: `${matchedCategory.shortLabel} — ${country.name}`,
          categoryId: matchedCategory.id,
          countryCode,
          countryName: country.name,
          countryFlag: country.flag,
          holidayName: holiday.name,
          holidayType: normalizeHolidayType(holiday.type),
          sourceType: holiday.type
        });
      }
    }
  }

  events.push(...getSupplementalCelebrationEvents(countryCodes, categoryIds, years));

  return dedupeEvents(events).sort((a, b) => a.date.localeCompare(b.date) || a.countryName.localeCompare(b.countryName));
}

function dedupeEvents(events: CalendarEventPreview[]): CalendarEventPreview[] {
  const seen = new Set<string>();

  return events.filter((event) => {
    const key = `${event.countryCode}-${event.categoryId}-${event.date}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function groupEventsByYear(events: CalendarEventPreview[]) {
  return events.reduce<Record<number, CalendarEventPreview[]>>((groups, event) => {
    groups[event.year] = groups[event.year] ?? [];
    groups[event.year].push(event);
    return groups;
  }, {});
}
