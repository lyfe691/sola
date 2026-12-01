/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * Locale-aware date labels via Intl — no per-language display strings in config.
 */

import type { Language } from "@/config/languages";

/** Canonical BCP 47 tags for the site's languages. */
export const INTL_LOCALE: Record<Language, string> = {
  en: "en-US",
  de: "de-CH",
  es: "es-ES",
  ja: "ja-JP",
  ko: "ko-KR",
  zh: "zh-CN",
};

/** Calendar month. `month` is 1-indexed (January = 1). */
export type YearMonth = { year: number; month: number };

/** Project / deep-dive config shape: ISO month strings + optional end. */
export type ProjectDate = {
  /** `YYYY-MM` or `YYYY`. */
  start: string;
  /** ISO month, or `"present"` for ongoing work. Omit for a single point. */
  end?: string | "present";
};

/** Parse config ISO fragments: `YYYY-MM` or `YYYY`. */
export function parseYearMonth(iso: string): YearMonth {
  const [yearPart, monthPart] = iso.split("-");
  return {
    year: Number(yearPart),
    month: monthPart ? Number(monthPart) : 1,
  };
}

export function formatMonthYear(
  lang: string,
  point: YearMonth,
  month: "short" | "long" = "short",
): string {
  return new Intl.DateTimeFormat(lang, {
    year: "numeric",
    month,
  }).format(new Date(point.year, point.month - 1, 1));
}

/**
 * The same label in runs, the year's marked, so it can be set a step back:
 * "Aug " + "2026", or "2026年" + "8月" where the year leads.
 */
export function monthYearRuns(
  lang: string,
  point: YearMonth,
): { text: string; year: boolean }[] {
  const runs: { text: string; year: boolean }[] = [];
  let afterYear = false;
  for (const { type, value } of new Intl.DateTimeFormat(lang, {
    year: "numeric",
    month: "short",
  }).formatToParts(new Date(point.year, point.month - 1, 1))) {
    // a year takes the literal behind it ("年") along
    const year = type === "year" || (afterYear && type === "literal");
    afterYear = type === "year";
    const last = runs.at(-1);
    if (last?.year === year) last.text += value;
    else runs.push({ text: value, year });
  }
  return runs;
}

/**
 * "May 2026 - Present" / "Aug 2025 - Mar 2026" / single month when `end` is omitted.
 * `presentLabel` comes from i18n (`common.present`).
 */
export function formatDateRange(
  lang: string,
  start: YearMonth,
  end: YearMonth | "present" | undefined,
  presentLabel: string,
): string {
  const startLabel = formatMonthYear(lang, start);
  if (end === undefined) return startLabel;
  if (end === "present") return `${startLabel} - ${presentLabel}`;
  return `${startLabel} - ${formatMonthYear(lang, end)}`;
}

/** A project config date as calendar months. */
export function projectDatePoints(date: ProjectDate): {
  start: YearMonth;
  end: YearMonth | "present" | undefined;
} {
  return {
    start: parseYearMonth(date.start),
    end:
      date.end === undefined || date.end === "present"
        ? date.end
        : parseYearMonth(date.end),
  };
}

/** Format a project config date for the active locale. */
export function formatProjectDate(
  lang: string,
  date: ProjectDate,
  presentLabel: string,
): string {
  const { start, end } = projectDatePoints(date);
  return formatDateRange(lang, start, end, presentLabel);
}
