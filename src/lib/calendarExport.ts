"use client";

import { createEvents } from "ics";
import type { Alarm, EventAttributes } from "ics";
import type { CalendarEventPreview, ReminderOptions } from "@/types/calendar";

const DESCRIPTION =
  "Generated with Kindred Calendar. A custom calendar for selected family and cultural celebrations.";

function toDateTuple(isoDate: string): [number, number, number] {
  const [year, month, day] = isoDate.split("-").map(Number);
  return [year, month, day];
}

function createAlarms(event: CalendarEventPreview, reminders: ReminderOptions): Alarm[] {
  const alarms: Alarm[] = [];

  if (reminders.sevenDaysBefore) {
    alarms.push({
      action: "display",
      description: `Reminder: ${event.title}`,
      trigger: { days: 7, before: true }
    });
  }

  if (reminders.oneDayBefore) {
    alarms.push({
      action: "display",
      description: `Reminder: ${event.title}`,
      trigger: { days: 1, before: true }
    });
  }

  return alarms;
}

export function createCalendarFile(events: CalendarEventPreview[], reminders: ReminderOptions): string {
  const icsEvents: EventAttributes[] = events.map((event) => ({
    title: `${event.countryFlag} ${event.title}`,
    start: toDateTuple(event.date),
    duration: { days: 1 },
    description: DESCRIPTION,
    calName: "Kindred Calendar",
    categories: ["Kindred Calendar", event.countryName, event.categoryId],
    alarms: createAlarms(event, reminders)
  }));

  const { error, value } = createEvents(icsEvents);

  if (error || !value) {
    throw new Error("Could not create the calendar file. Please try a smaller selection.");
  }

  return value.replace("PRODID:adamgibbons/ics", "PRODID:Kindred Calendar");
}

export function downloadCalendarFile(events: CalendarEventPreview[], reminders: ReminderOptions) {
  const calendar = createCalendarFile(events, reminders);
  const blob = new Blob([calendar], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "kindred-calendar.ics";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
