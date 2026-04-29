"use client";

import { SUPPORTED_COUNTRIES } from "@/lib/countries";
import type { CountryCode } from "@/types/calendar";

interface CountrySelectorProps {
  selectedCountries: CountryCode[];
  onChange: (countries: CountryCode[]) => void;
}

export function CountrySelector({ selectedCountries, onChange }: CountrySelectorProps) {
  function toggleCountry(countryCode: CountryCode) {
    onChange(
      selectedCountries.includes(countryCode)
        ? selectedCountries.filter((code) => code !== countryCode)
        : [...selectedCountries, countryCode]
    );
  }

  return (
    <section>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">Countries</p>
      <h2 className="mt-2 text-xl font-bold text-ink sm:text-2xl lg:text-lg">Choose places</h2>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {SUPPORTED_COUNTRIES.map((country) => {
          const selected = selectedCountries.includes(country.code);

          return (
            <button
              key={country.code}
              type="button"
              onClick={() => toggleCountry(country.code)}
              aria-pressed={selected}
              className={`focus-ring group flex min-h-0 items-center gap-2 rounded-xl border px-3 py-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                selected ? "border-ink bg-white ring-1 ring-ink" : "border-white/80 bg-white/70 hover:bg-white"
              }`}
            >
              <span className="text-xl" aria-hidden="true">
                {country.flag}
              </span>
              <span className="min-w-0 text-sm font-bold leading-tight text-ink lg:text-xs xl:text-sm">{country.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
