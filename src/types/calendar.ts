export type CountryCode =
  | "ES"
  | "PE"
  | "SE"
  | "FR"
  | "IT"
  | "DE"
  | "US"
  | "GB"
  | "MX"
  | "BR"
  | "KR"
  | "JP"
  | "CA";

export type CelebrationCategoryId =
  | "mothersDay"
  | "fathersDay"
  | "nationalDay"
  | "independenceDay";

export type HolidayKind = "public" | "observance" | "bank" | "school" | "optional" | "unknown";

export interface SupportedCountry {
  code: CountryCode;
  name: string;
  flag: string;
  region: string;
  tint: string;
  initiallySelected?: boolean;
}

export interface CelebrationCategory {
  id: CelebrationCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  icon: "heart" | "gift" | "flag" | "family";
  preferredHolidayTypes?: string[];
  knownIdentifiers?: string[];
  fallbackNamePatterns: RegExp[];
}

export interface HolidaySourceRecord {
  date: string;
  start?: Date;
  end?: Date;
  name: string;
  type?: string;
  rule?: string;
}

export interface CalendarEventPreview {
  id: string;
  date: string;
  year: number;
  title: string;
  categoryId: CelebrationCategoryId;
  countryCode: CountryCode;
  countryName: string;
  countryFlag: string;
  holidayName: string;
  holidayType: HolidayKind;
  sourceType?: string;
}

export interface YearRange {
  startYear: number;
  endYear: number;
}

export interface ReminderOptions {
  sevenDaysBefore: boolean;
  oneDayBefore: boolean;
}
