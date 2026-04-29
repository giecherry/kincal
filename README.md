# Kindred Calendar

KinCal, is a frontend-only calendar generator for people who care about family and cultural celebrations across multiple countries, but do not want to subscribe to full national holiday calendars.

The MVP lets users select countries, celebration categories, and a year range, preview matching dates, and download an `.ics` file that can be imported into Google Calendar, Apple Calendar, Outlook, and other calendar apps.

## Problem It Solves

Standard holiday calendars are often too broad. KinCal creates a smaller calendar for the days that matter to multilingual, multicultural, or internationally connected families.

## Features

- Country multi-select with flag, country name, and country code
- Celebration selector for Mother's Day, Father's Day, and National Day / Independence Day
- Year range selector with validation and a reasonable max range
- Preview grouped by year
- Public holiday or observance label when available
- Browser-generated `.ics` calendar export
- Independent optional reminders 7 days and 1 day before each event
- Responsive, accessible, frontend-only interface
- No database, no account, no saved personal data

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- `date-holidays` for holiday data and rules
- `ics` for calendar file generation
- `lucide-react` for interface icons

## How Holiday Data Works

KinCal does not manually hardcode yearly dates. It uses `date-holidays` to retrieve holiday and observance data for selected countries and years.

The app adds a small internal celebration category layer:

- `mothersDay`
- `fathersDay`
- `nationalDay`
- `independenceDay`

Each category has an English label, description, icon, preferred holiday types, known identifiers, and centralized fallback name patterns. The fallback matching lives in `src/lib/celebrations.ts` and is intentionally kept in one place so it can be improved country by country.

Some family observances are not available in `date-holidays` for every supported country. For those cases, KinCal uses a small supplemental rules file with recurring formulas, such as “second Sunday in May,” rather than hardcoded yearly dates.

## Initial Supported Countries

- Spain
- Peru
- Sweden
- France
- Italy
- Germany
- United States
- United Kingdom
- Mexico
- Brazil
- South Korea
- Japan
- Canada

## Limitations

- Imported `.ics` files are snapshots and do not update automatically.
- Some observances may be missing because source coverage varies by country.
- Matching is intentionally conservative and may need better identifiers for some countries.
- The MVP does not include account storage, server routes, or subscription calendar URLs.

## Future Improvements

- More countries
- More celebration categories
- Google Calendar subscription URL via serverless route
- Better holiday identifier mapping