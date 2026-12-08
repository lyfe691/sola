/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * Contribution days cut into the shapes the graphs draw. Dates are UTC
 * throughout: GitHub's are plain days, and local parsing shifts them.
 */

export type Day = { date: string; count: number };

const DAY_MS = 86_400_000;

export const toUtc = (date: string) => new Date(`${date}T00:00:00Z`);

export const isoDay = (date: Date) => date.toISOString().slice(0, 10);

/** Monday = 0 */
export const weekday = (date: string) => (toUtc(date).getUTCDay() + 6) % 7;

export type Week = { start: string; end: string; count: number };

/**
 * Monday-to-Sunday totals from the first day with a contribution up to
 * `today`. Days may come from several overlapping queries: a date counts once.
 */
export function toWeeks(days: readonly Day[], today: string): Week[] {
  const byDate = new Map<string, number>();
  for (const day of days) {
    if (day.date <= today) byDate.set(day.date, day.count);
  }
  const dates = [...byDate.keys()].sort();
  const first = dates.find((date) => (byDate.get(date) ?? 0) > 0);
  if (!first) return [];

  const weeks: Week[] = [];
  let cursor = toUtc(first).getTime() - weekday(first) * DAY_MS;
  const last = toUtc(today).getTime();
  while (cursor <= last) {
    let count = 0;
    for (let i = 0; i < 7; i++) {
      count += byDate.get(isoDay(new Date(cursor + i * DAY_MS))) ?? 0;
    }
    weeks.push({
      start: isoDay(new Date(cursor)),
      end: isoDay(new Date(Math.min(cursor + 6 * DAY_MS, last))),
      count,
    });
    cursor += 7 * DAY_MS;
  }
  return weeks;
}

export type Bar = Week & {
  /** index of the bar's first week */
  from: number;
  /** how many weeks it holds */
  span: number;
};

/**
 * Weeks gathered `size` to a bar, counted back from the newest, so the last
 * bar is always whole and only the oldest may hold fewer.
 */
export function toBars(weeks: readonly Week[], size: number): Bar[] {
  const bars: Bar[] = [];
  for (let end = weeks.length; end > 0; end -= size) {
    const from = Math.max(0, end - size);
    const group = weeks.slice(from, end);
    bars.unshift({
      start: group[0].start,
      end: group[group.length - 1].end,
      count: group.reduce((sum, week) => sum + week.count, 0),
      from,
      span: group.length,
    });
  }
  return bars;
}
