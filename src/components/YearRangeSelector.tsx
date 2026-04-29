"use client";

import { CalendarRange } from "lucide-react";
import { MAX_YEAR_SPAN, clampYearRange } from "@/lib/dateUtils";
import type { YearRange } from "@/types/calendar";

interface YearRangeSelectorProps {
  range: YearRange;
  onChange: (range: YearRange) => void;
}

export function YearRangeSelector({ range, onChange }: YearRangeSelectorProps) {
  const hasMaxedRange = range.endYear - range.startYear >= MAX_YEAR_SPAN;

  function updateRange(nextRange: YearRange) {
    onChange(clampYearRange(nextRange.startYear, nextRange.endYear));
  }

  return (
    <section>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">Years</p>
        <h2 className="mt-2 text-xl font-bold text-ink sm:text-2xl lg:text-lg">Set your date range</h2>
      </div>
      <div className="mt-3 rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-3">
          <span className="rounded-2xl bg-sage/50 p-2 text-ink">
            <CalendarRange className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-sm font-semibold text-stone-700">
            {range.startYear} to {range.endYear}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 xl:gap-2">
          <label className="text-sm font-bold text-ink">
            Start year
            <input
              className="focus-ring mt-2 w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-base shadow-sm"
              type="number"
              min={1900}
              max={2100}
              value={range.startYear}
              onChange={(event) => updateRange({ startYear: Number(event.target.value), endYear: range.endYear })}
            />
          </label>
          <label className="text-sm font-bold text-ink">
            End year
            <input
              className="focus-ring mt-2 w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-base shadow-sm"
              type="number"
              min={range.startYear}
              max={range.startYear + MAX_YEAR_SPAN}
              value={range.endYear}
              onChange={(event) => updateRange({ startYear: range.startYear, endYear: Number(event.target.value) })}
            />
          </label>
        </div>
        {hasMaxedRange ? (
          <p className="mt-3 text-sm text-amber-800">Range capped to keep the preview and calendar file manageable.</p>
        ) : null}
      </div>
    </section>
  );
}
