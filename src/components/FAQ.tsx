import { SectionHeader } from "./SectionHeader";

const faqs = [
  {
    question: "What is an .ics file?",
    answer:
      "It is a standard calendar file that most calendar apps can import. KinCal creates one with all-day events for your selected celebrations."
  },
  {
    question: "How do I add this to Google Calendar?",
    answer:
      "Download the file, open Google Calendar settings, choose Import & export, then import the .ics file into the calendar you prefer."
  },
  {
    question: "Will it update automatically?",
    answer:
      "Not in this MVP. Imported .ics files are snapshots and do not automatically update unless a future version adds subscription URLs."
  },
  {
    question: "Why not just use Google holiday calendars?",
    answer:
      "Full national holiday calendars can be noisy. KinCal is for a smaller set of family and cultural dates across multiple countries."
  },
  {
    question: "Why are some celebrations missing?",
    answer:
      "Holiday and observance data differs by country and source. KinCal uses free local holiday data, so coverage may vary."
  },
  {
    question: "Can I choose multiple countries?",
    answer: "Yes. Pick any supported countries and KinCal will combine the matching dates into one calendar file."
  },
  {
    question: "Is my data saved?",
    answer:
      "No. The MVP does not save personal data, does not use a database, and does not require an account."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full">
        <SectionHeader
          eyebrow="FAQ"
          title="A few useful details"
          description="Short answers for calendar imports, missing dates, and privacy."
        />
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-[1.5rem] border border-white/80 bg-white/75 p-5 shadow-sm open:bg-white"
            >
              <summary className="cursor-pointer list-none text-base font-black text-ink marker:hidden">
                <span className="inline-flex w-full items-center justify-between gap-4">
                  {faq.question}
                  <span className="rounded-full bg-stone-100 px-2 py-1 text-sm transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-stone-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
