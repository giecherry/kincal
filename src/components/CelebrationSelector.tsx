"use client";

import { Flag, Gift, Heart, UsersRound } from "lucide-react";
import { CELEBRATION_CATEGORIES } from "@/lib/celebrations";
import type { CelebrationCategoryId } from "@/types/calendar";

interface CelebrationSelectorProps {
  selectedCategories: CelebrationCategoryId[];
  onChange: (categories: CelebrationCategoryId[]) => void;
}

const combinedNationalIds: CelebrationCategoryId[] = ["nationalDay", "independenceDay"];

function Icon({ icon }: { icon: string }) {
  const className = "h-5 w-5";
  if (icon === "heart") return <Heart className={className} aria-hidden="true" />;
  if (icon === "gift") return <Gift className={className} aria-hidden="true" />;
  if (icon === "family") return <UsersRound className={className} aria-hidden="true" />;
  return <Flag className={className} aria-hidden="true" />;
}

export function CelebrationSelector({ selectedCategories, onChange }: CelebrationSelectorProps) {
  const familyCategories = CELEBRATION_CATEGORIES.filter((category) =>
    ["mothersDay", "fathersDay"].includes(category.id)
  );
  const nationalSelected = combinedNationalIds.some((id) => selectedCategories.includes(id));

  function toggleCategory(categoryId: CelebrationCategoryId) {
    onChange(
      selectedCategories.includes(categoryId)
        ? selectedCategories.filter((id) => id !== categoryId)
        : [...selectedCategories, categoryId]
    );
  }

  function toggleNational() {
    onChange(
      nationalSelected
        ? selectedCategories.filter((id) => !combinedNationalIds.includes(id))
        : Array.from(new Set([...selectedCategories, ...combinedNationalIds]))
    );
  }

  return (
    <section>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">Celebrations</p>
        <h2 className="mt-2 text-xl font-bold text-ink sm:text-2xl lg:text-lg">Pick the celebration types</h2>
      </div>
      <div className="mt-3 grid gap-2 md:grid-cols-[1fr_1fr_0.95fr]">
        {familyCategories.map((category) => {
          const selected = selectedCategories.includes(category.id);

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => toggleCategory(category.id)}
              aria-pressed={selected}
              className={`focus-ring flex items-center gap-2 rounded-2xl border p-2.5 text-left transition hover:-translate-y-0.5 ${
                selected
                  ? "border-rose-300 bg-rose-50 shadow-soft"
                  : "border-white/80 bg-white/70 shadow-sm hover:bg-white"
              }`}
            >
              <span
                className={`inline-flex rounded-xl p-2 ${
                  category.id === "mothersDay" ? "bg-rose-200 text-rose-800" : "bg-amber-200 text-amber-900"
                }`}
              >
                <Icon icon={category.icon} />
              </span>
              <span>
                <span className="block text-sm font-black text-ink">{category.label}</span>
                <span className="mt-1 hidden text-sm leading-5 text-stone-700 sm:block lg:hidden">{category.description}</span>
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={toggleNational}
          aria-pressed={nationalSelected}
          className={`focus-ring flex items-center gap-2 rounded-2xl border p-2.5 text-left transition hover:-translate-y-0.5 ${
            nationalSelected
              ? "border-sky-300 bg-sky-50 shadow-soft"
              : "border-white/80 bg-white/70 shadow-sm hover:bg-white"
          }`}
        >
          <span className="inline-flex rounded-xl bg-sky-200 p-2 text-sky-900">
            <Flag className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-black text-ink">
              National Day / Independence Day
            </span>
            <span className="mt-1 hidden text-sm leading-5 text-stone-700 sm:block lg:hidden">
              Country days, independence celebrations, and related civic holidays.
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
