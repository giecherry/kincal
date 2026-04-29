"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CalendarX2 } from "lucide-react";
import { formatDate } from "@/lib/dateUtils";
import { groupEventsByYear } from "@/lib/holidayService";
import type { CalendarEventPreview as CalendarEventPreviewType } from "@/types/calendar";
import { SectionHeader } from "./SectionHeader";

interface CalendarPreviewProps {
  events: CalendarEventPreviewType[];
}

const DEFAULT_VISIBLE_EVENTS = 8;

export function CalendarPreview({ events }: CalendarPreviewProps) {
  const [showAll, setShowAll] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(DEFAULT_VISIBLE_EVENTS);
  const previewListRef = useRef<HTMLDivElement>(null);
  const maxPreviewEvents = Math.min(DEFAULT_VISIBLE_EVENTS, events.length);
  const visibleEvents = showAll ? events : events.slice(0, visibleLimit);
  const visibleGroupedEvents = groupEventsByYear(visibleEvents);
  const visibleYears = Object.keys(visibleGroupedEvents).map(Number);
  const groupedEvents = groupEventsByYear(events);
  const years = Object.keys(groupedEvents).map(Number);
  const hiddenCount = Math.max(events.length - visibleEvents.length, 0);

  useEffect(() => {
    if (!showAll) {
      setVisibleLimit(maxPreviewEvents);
    }
  }, [events, maxPreviewEvents, showAll]);

  useLayoutEffect(() => {
    if (showAll) return;

    const previewList = previewListRef.current;
    if (!previewList) return;

    const frame = window.requestAnimationFrame(() => {
      const previewRect = previewList.getBoundingClientRect();
      const cards = previewList.querySelectorAll<HTMLElement>("[data-preview-card]");
      const lastCard = cards[cards.length - 1];
      if (!lastCard) return;

      const lastCardRect = lastCard.getBoundingClientRect();
      const isClipped =
        previewList.scrollHeight > previewList.clientHeight + 1 ||
        lastCardRect.bottom > previewRect.bottom + 1 ||
        lastCardRect.right > previewRect.right + 1;

      if (isClipped && visibleLimit > 1) {
        setVisibleLimit((current) => Math.max(1, current - 1));
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [showAll, visibleEvents.length, visibleLimit, visibleYears.length]);

  useEffect(() => {
    if (showAll || typeof ResizeObserver === "undefined") return;

    const previewList = previewListRef.current;
    if (!previewList) return;

    const observer = new ResizeObserver(() => {
      setVisibleLimit(maxPreviewEvents);
    });

    observer.observe(previewList);
    return () => observer.disconnect();
  }, [maxPreviewEvents, showAll]);

  return (
    <section
      id="preview"
      className="rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-soft sm:p-7 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between lg:shrink-0">
        <SectionHeader
          eyebrow="Preview"
          title="Dates found"
          description="A short preview is shown here. The download includes every selected date."
        />
        <div className="flex flex-wrap gap-2 sm:justify-end">
          <div className="rounded-2xl bg-ink px-4 py-3 text-sm font-bold text-white">{events.length} events</div>
          {hiddenCount > 0 ? (
            <div className="rounded-2xl bg-honey px-4 py-3 text-sm font-bold text-ink">
              Showing {visibleEvents.length}
            </div>
          ) : null}
          {events.length > DEFAULT_VISIBLE_EVENTS ? (
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              className="focus-ring rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-black text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {showAll ? "Show fewer" : "Show all"}
            </button>
          ) : null}
        </div>
      </div>

      {events.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-ivory/70 p-8 text-center lg:min-h-0 lg:flex-1">
          <CalendarX2 className="mx-auto h-10 w-10 text-stone-500" aria-hidden="true" />
          <h3 className="mt-4 text-lg font-black text-ink">No dates found yet</h3>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-stone-700">
            Try adding another country, choosing Mother&apos;s Day or Father&apos;s Day, or expanding the year range.
            Some observances are missing from public holiday sources.
          </p>
        </div>
      ) : (
        <div
          ref={previewListRef}
          className={`mt-4 space-y-4 lg:min-h-0 lg:flex-1 lg:pr-2 ${
            showAll ? "lg:overflow-y-auto" : "lg:overflow-hidden"
          }`}
        >
          {hiddenCount > 0 && showAll ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
              Showing all {events.length} dates in a scrollable preview.
            </div>
          ) : null}

          {showAll ? (
            years.map((year) => (
              <div key={year}>
                <h3 className="mb-1 text-lg font-black text-ink">{year}</h3>
                <div className="grid gap-1 md:grid-cols-2 xl:grid-cols-2">
                  {groupedEvents[year].map((event) => (
                    <PreviewCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            ))
          ) : (
            visibleYears.map((year) => (
              <div key={year}>
                <h3 className="mb-1 text-lg font-black text-ink">{year}</h3>
                <div className="grid gap-1 md:grid-cols-2 xl:grid-cols-2">
                  {visibleGroupedEvents[year].map((event) => (
                    <PreviewCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            ))
          )}

          {showAll && events.length > DEFAULT_VISIBLE_EVENTS ? (
            <p className="text-center text-sm font-semibold text-stone-600">End of preview list</p>
          ) : null}
        </div>
      )}
    </section>
  );
}

function PreviewCard({ event }: { event: CalendarEventPreviewType }) {
  return (
    <article data-preview-card className="rounded-2xl border border-stone-100 bg-white p-3 shadow-sm">
      <div>
        <p className="flex items-center gap-2 text-[0.8rem] font-bold text-rose-700">
          <span aria-label={event.countryName}>{event.countryFlag}</span>
          {formatDate(event.date)}
        </p>
        <h4 className="mt-1 text-sm font-black text-ink sm:text-base">{event.title}</h4>
      </div>
      <div className="mt-2 text-sm text-stone-700">
        <span className="inline-block max-w-full rounded-full bg-stone-50 px-2.5 py-1">{event.holidayName}</span>
      </div>
    </article>
  );
}
