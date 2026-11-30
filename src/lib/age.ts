/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * My age, for the `{age}` a dictionary string may carry. The build reads
 * this too: no `@/` imports here.
 */

import { BIRTH_DATE } from "../config/site.ts";

const ZURICH_DAY = new Intl.DateTimeFormat("en", {
  timeZone: "Europe/Zurich",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Whole years since the birth date; the day turns over in Zürich. */
export function currentAge(now: Date = new Date()): number {
  const part = Object.fromEntries(
    ZURICH_DAY.formatToParts(now).map(({ type, value }) => [type, value]),
  );
  const years = Number(part.year) - Number(BIRTH_DATE.slice(0, 4));
  return `${part.month}-${part.day}` < BIRTH_DATE.slice(5) ? years - 1 : years;
}

/**
 * Fills `{age}`; a string without one (a locale's typed age) comes back as
 * it is. An English article in front follows the number: an 18-, a
 * 19-year-old.
 */
export function fillAge(text: string, now?: Date): string {
  const age = String(currentAge(now));
  const article = /^(8|11$|18$)/.test(age) ? "an" : "a";
  return text
    .replaceAll(/\ban? \{age\}/g, `${article} ${age}`)
    .replaceAll("{age}", age);
}
