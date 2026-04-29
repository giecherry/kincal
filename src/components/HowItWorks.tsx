import { ArrowDown, CalendarDays, FileDown, SlidersHorizontal } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const steps = [
  {
    title: "Choose countries",
    description: "Pick the countries connected to your family, friends, or traditions.",
    icon: SlidersHorizontal
  },
  {
    title: "Preview dates",
    description: "See the matching celebrations before you add anything to your calendar.",
    icon: CalendarDays
  },
  {
    title: "Import the file",
    description: "Download one calendar file and import it into the app you already use.",
    icon: FileDown
  }
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="w-full rounded-[2rem] border border-white/80 bg-white/55 p-5 shadow-soft backdrop-blur sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <SectionHeader
            eyebrow="How it works"
            title="Small calendar, calm inbox"
            description="Choose the places and celebrations you care about, preview the dates, then download a calendar file you can import."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="rounded-[1.5rem] border border-white/80 bg-white/75 p-6 shadow-sm">
                  <span className="inline-flex rounded-2xl bg-sage/50 p-3 text-ink">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-black text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-stone-700">{step.description}</p>
                </article>
              );
            })}
          </div>
          <a
            href="#generator"
            className="focus-ring inline-flex w-fit items-center gap-2 rounded-2xl bg-ink px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-stone-800 lg:col-start-2"
          >
            Start building
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
