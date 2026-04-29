import type { SupportedCountry } from "@/types/calendar";

export const SUPPORTED_COUNTRIES: SupportedCountry[] = [
  { code: "ES", name: "Spain", flag: "🇪🇸", region: "Europe", tint: "bg-rose-50", initiallySelected: true },
  { code: "PE", name: "Peru", flag: "🇵🇪", region: "South America", tint: "bg-red-50", initiallySelected: true },
  { code: "SE", name: "Sweden", flag: "🇸🇪", region: "Europe", tint: "bg-sky-50", initiallySelected: true },
  { code: "FR", name: "France", flag: "🇫🇷", region: "Europe", tint: "bg-indigo-50" },
  { code: "IT", name: "Italy", flag: "🇮🇹", region: "Europe", tint: "bg-emerald-50" },
  { code: "DE", name: "Germany", flag: "🇩🇪", region: "Europe", tint: "bg-amber-50" },
  { code: "US", name: "United States", flag: "🇺🇸", region: "North America", tint: "bg-blue-50" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", region: "Europe", tint: "bg-violet-50" },
  { code: "MX", name: "Mexico", flag: "🇲🇽", region: "North America", tint: "bg-green-50" },
  { code: "BR", name: "Brazil", flag: "🇧🇷", region: "South America", tint: "bg-lime-50" },
  { code: "KR", name: "South Korea", flag: "🇰🇷", region: "Asia", tint: "bg-slate-50" },
  { code: "JP", name: "Japan", flag: "🇯🇵", region: "Asia", tint: "bg-pink-50" },
  { code: "CA", name: "Canada", flag: "🇨🇦", region: "North America", tint: "bg-red-50" }
];

export const DEFAULT_COUNTRY_CODES = SUPPORTED_COUNTRIES
  .filter((country) => country.initiallySelected)
  .map((country) => country.code);
