import type { CelebrationCategory } from "@/types/calendar";

/*
 * date-holidays exposes rich rule/name metadata, but coverage differs by country.
 * Keep all fallback name matching here so new countries and languages can be added
 * intentionally instead of scattering keyword filters through the UI.
 */
export const CELEBRATION_CATEGORIES: CelebrationCategory[] = [
  {
    id: "mothersDay",
    label: "Mother's Day",
    shortLabel: "Mother's Day",
    description: "Family celebrations honoring mothers and mother figures.",
    icon: "heart",
    preferredHolidayTypes: ["observance", "public"],
    knownIdentifiers: ["mothers day", "mother's day", "muttertag", "mors dag", "dia de las madres", "dia das maes"],
    fallbackNamePatterns: [
      /\bmother'?s day\b/i,
      /\bmothers day\b/i,
      /\bmuttertag\b/i,
      /\bmors dag\b/i,
      /\bd[ií]a de (la )?madre(s)?\b/i,
      /\bdia das maes\b/i,
      /\bf[eê]te des m[eè]res\b/i,
      /\bfesta della mamma\b/i,
      /어버이날|母の日/i
    ]
  },
  {
    id: "fathersDay",
    label: "Father's Day",
    shortLabel: "Father's Day",
    description: "Family celebrations honoring fathers and father figures.",
    icon: "gift",
    preferredHolidayTypes: ["observance", "public"],
    knownIdentifiers: ["fathers day", "father's day", "vatertag", "fars dag", "dia dos pais"],
    fallbackNamePatterns: [
      /\bfather'?s day\b/i,
      /\bfathers day\b/i,
      /\bvatertag\b/i,
      /\bfars dag\b/i,
      /\bd[ií]a del padre\b/i,
      /\bdia dos pais\b/i,
      /\bf[eê]te des p[eè]res\b/i,
      /\bfesta del pap[aà]\b/i,
      /父の日/i
    ]
  },
  {
    id: "nationalDay",
    label: "National Day",
    shortLabel: "National Day",
    description: "National civic celebrations and country days.",
    icon: "flag",
    preferredHolidayTypes: ["public"],
    knownIdentifiers: ["national day", "constitution day", "canada day", "bastille day", "fete nationale"],
    fallbackNamePatterns: [
      /\bnational day\b/i,
      /\bconstitution day\b/i,
      /\bcanada day\b/i,
      /\bbastille day\b/i,
      /\bfete nationale\b/i,
      /\bfiesta nacional\b/i,
      /\bd[ií]a nacional\b/i,
      /\bsveriges nationaldag\b/i,
      /\btag der deutschen einheit\b/i,
      /\bfesta della repubblica\b/i,
      /建国記念の日|개천절/i
    ]
  },
  {
    id: "independenceDay",
    label: "Independence Day",
    shortLabel: "Independence Day",
    description: "Independence celebrations and related national holidays.",
    icon: "flag",
    preferredHolidayTypes: ["public"],
    knownIdentifiers: ["independence day", "declaration of independence"],
    fallbackNamePatterns: [
      /\bindependence day\b/i,
      /\bdeclaration of independence\b/i,
      /\bindependencia\b/i,
      /\bd[ií]a da independ[eê]ncia\b/i,
      /\bd[ií]a de la independencia\b/i,
      /\bgwangbokjeol\b/i,
      /광복절/i
    ]
  }
];

export const DEFAULT_CATEGORY_IDS = ["mothersDay", "fathersDay"] as const;
