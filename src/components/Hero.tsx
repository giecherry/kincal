import { CalendarHeart, Download, Globe2, HeartHandshake } from "lucide-react";

export function Hero() {
  return (
    <section className="mx-auto grid min-h-screen w-full max-w-7xl content-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-14">
      <div className="flex flex-col justify-center">
        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-medium text-stone-700 shadow-sm backdrop-blur">
          <HeartHandshake className="h-4 w-4 text-rose-600" aria-hidden="true" />
          A tiny calendar for big-hearted dates
        </div>
        <p className="text-base font-semibold uppercase tracking-[0.2em] text-rose-700">KinCal</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-ink sm:text-5xl lg:text-6xl">
          Create a small calendar for the days that matter across the countries you care about.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-700">
          Kindred Calendar helps you pick family and cultural celebrations without subscribing to noisy full national
          holiday calendars.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#generator"
            className="focus-ring inline-flex items-center gap-2 rounded-2xl bg-ink px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-stone-800"
          >
            <CalendarHeart className="h-4 w-4" aria-hidden="true" />
            Build my calendar
          </a>
          <a
            href="#how-it-works"
            className="focus-ring inline-flex items-center gap-2 rounded-2xl border border-stone-200 bg-white/75 px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white"
          >
            <Globe2 className="h-4 w-4" aria-hidden="true" />
            How imports work
          </a>
        </div>
      </div>

      <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/80 bg-white/70 p-5 shadow-soft backdrop-blur lg:min-h-[520px]">
        <div className="absolute right-6 top-6 rounded-3xl bg-honey/70 p-4">
          <Download className="h-7 w-7 text-stone-800" aria-hidden="true" />
        </div>
        <div className="grid h-full gap-4 sm:grid-cols-2">
          <div className="rounded-[1.5rem] bg-rose-100 p-5">
            <span className="text-4xl" aria-hidden="true">
              💐
            </span>
            <h2 className="mt-7 text-xl font-black">Mother&apos;s Day</h2>
            <p className="mt-2 text-sm text-stone-700">Spain, Peru, Sweden and more.</p>
          </div>
          <div className="rounded-[1.5rem] bg-sky-100 p-5 sm:mt-12">
            <span className="text-4xl" aria-hidden="true">
              🎁
            </span>
            <h2 className="mt-7 text-xl font-black">Father&apos;s Day</h2>
            <p className="mt-2 text-sm text-stone-700">Simple all-day reminders.</p>
          </div>
          <div className="rounded-[1.5rem] bg-sage/40 p-5">
            <span className="text-4xl" aria-hidden="true">
              🇸🇪
            </span>
            <h2 className="mt-7 text-xl font-black">National days</h2>
            <p className="mt-2 text-sm text-stone-700">Small, focused imports.</p>
          </div>
          <div className="rounded-[1.5rem] bg-amber-100 p-5 sm:mt-12">
            <span className="text-4xl" aria-hidden="true">
              🗓️
            </span>
            <h2 className="mt-7 text-xl font-black">.ics export</h2>
            <p className="mt-2 text-sm text-stone-700">Google, Apple, Outlook.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
