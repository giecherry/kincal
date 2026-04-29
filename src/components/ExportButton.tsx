"use client";

import { Download, Sparkles } from "lucide-react";
import { downloadCalendarFile } from "@/lib/calendarExport";
import type { CalendarEventPreview, ReminderOptions } from "@/types/calendar";

interface ExportButtonProps {
  events: CalendarEventPreview[];
  reminders: ReminderOptions;
  onReminderChange: (value: ReminderOptions) => void;
}

export function ExportButton({ events, reminders, onReminderChange }: ExportButtonProps) {
  const disabled = events.length === 0;

  function handleDownload() {
    if (disabled) return;
    downloadCalendarFile(events, reminders);
  }

  return (
    <section className="rounded-[2rem] border border-white/80 bg-ink p-4 text-white shadow-soft">
      <div className="flex flex-col gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-honey lg:text-xs">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Ready when you are
          </div>
          <h1 className="mt-1 text-xl font-black lg:text-lg">Download calendar file</h1>
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-300">Optional reminders</p>
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold lg:px-3 lg:py-2">
            <input
              type="checkbox"
              checked={reminders.sevenDaysBefore}
              onChange={(event) =>
                onReminderChange({
                  ...reminders,
                  sevenDaysBefore: event.target.checked
                })
              }
              className="h-5 w-5 rounded border-white/40 accent-honey"
            />
            7 days before
          </label>
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold lg:px-3 lg:py-2">
            <input
              type="checkbox"
              checked={reminders.oneDayBefore}
              onChange={(event) =>
                onReminderChange({
                  ...reminders,
                  oneDayBefore: event.target.checked
                })
              }
              className="h-5 w-5 rounded border-white/40 accent-honey"
            />
            1 day before
          </label>
          <button
            type="button"
            disabled={disabled}
            onClick={handleDownload}
            className="focus-ring inline-flex items-center justify-center gap-2 rounded-2xl bg-honey px-5 py-3 text-sm font-black text-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:col-span-2 lg:px-3 lg:py-2.5 xl:col-span-1"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download .ics file
          </button>
        </div>
      </div>
    </section>
  );
}
