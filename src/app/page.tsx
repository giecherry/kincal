"use client";

import { useMemo, useState } from "react";
import { CalendarPreview } from "@/components/CalendarPreview";
import { CelebrationSelector } from "@/components/CelebrationSelector";
import { CountrySelector } from "@/components/CountrySelector";
import { ExportButton } from "@/components/ExportButton";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { YearRangeSelector } from "@/components/YearRangeSelector";
import { DEFAULT_CATEGORY_IDS } from "@/lib/celebrations";
import { DEFAULT_COUNTRY_CODES } from "@/lib/countries";
import { clampYearRange, getCurrentYear } from "@/lib/dateUtils";
import { getCelebrationEvents } from "@/lib/holidayService";
import type { CelebrationCategoryId, CountryCode, ReminderOptions, YearRange } from "@/types/calendar";

export default function Home() {
  const currentYear = getCurrentYear();
  const [selectedCountries, setSelectedCountries] = useState<CountryCode[]>(DEFAULT_COUNTRY_CODES);
  const [selectedCategories, setSelectedCategories] = useState<CelebrationCategoryId[]>([...DEFAULT_CATEGORY_IDS]);
  const [yearRange, setYearRange] = useState<YearRange>(clampYearRange(currentYear, currentYear + 10));
  const [reminders, setReminders] = useState<ReminderOptions>({
    sevenDaysBefore: true,
    oneDayBefore: true
  });

  const events = useMemo(
    () =>
      getCelebrationEvents(
        selectedCountries,
        selectedCategories,
        yearRange.startYear,
        yearRange.endYear
      ),
    [selectedCategories, selectedCountries, yearRange.endYear, yearRange.startYear]
  );

  return (
    <main>
      <Hero />
      <HowItWorks />

      <section id="generator" className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid w-full gap-5 lg:h-[calc(100svh-3rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(380px,0.92fr)] lg:items-stretch">
          <div className="space-y-3 rounded-[2rem] border border-white/80 bg-white/55 p-4 shadow-soft backdrop-blur sm:p-5 lg:h-full lg:overflow-visible">
            <CountrySelector selectedCountries={selectedCountries} onChange={setSelectedCountries} />
            <CelebrationSelector selectedCategories={selectedCategories} onChange={setSelectedCategories} />
            <div className="grid gap-3 xl:grid-cols-[0.78fr_1.22fr] xl:items-stretch">
              <YearRangeSelector range={yearRange} onChange={setYearRange} />
              <ExportButton events={events} reminders={reminders} onReminderChange={setReminders} />
            </div>
          </div>

          <div className="lg:h-full lg:min-h-0">
            <CalendarPreview events={events} />
          </div>
        </div>
      </section>

      <FAQ />

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 pb-10 pt-4 text-sm text-stone-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="font-semibold text-ink">KinCal by giecherry</p>
        <p>Free local holiday data. No account. No saved personal data.</p>
      </footer>
    </main>
  );
}
