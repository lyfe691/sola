/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import { describe, expect, it } from "vitest";
import { toBars, toWeeks, weekday, type Week } from "./contribution-math";

describe("weekday", () => {
  it("counts from Monday, in UTC", () => {
    expect(weekday("2026-12-07")).toBe(0);
    expect(weekday("2026-12-13")).toBe(6);
  });
});

describe("toWeeks", () => {
  it("starts at the week of the first contribution and ends today", () => {
    const weeks = toWeeks(
      [
        { date: "2024-03-01", count: 0 },
        { date: "2024-03-07", count: 2 },
        { date: "2024-03-10", count: 1 },
        { date: "2024-03-11", count: 4 },
        { date: "2024-03-20", count: 9 },
      ],
      "2024-03-13",
    );
    expect(weeks).toEqual([
      { start: "2024-03-04", end: "2024-03-10", count: 3 },
      { start: "2024-03-11", end: "2024-03-13", count: 4 },
    ]);
  });

  it("counts a date once when two queries both carry it", () => {
    const weeks = toWeeks(
      [
        { date: "2025-12-31", count: 3 },
        { date: "2025-12-31", count: 3 },
        { date: "2026-01-01", count: 1 },
      ],
      "2026-01-02",
    );
    expect(weeks).toEqual([
      { start: "2025-12-29", end: "2026-01-02", count: 4 },
    ]);
  });

  it("has nothing to draw before the first contribution", () => {
    expect(toWeeks([{ date: "2024-01-01", count: 0 }], "2024-01-05")).toEqual(
      [],
    );
  });
});

describe("toBars", () => {
  const weeks: Week[] = [1, 2, 3, 4, 5].map((count, index) => ({
    start: `w${index}-start`,
    end: `w${index}-end`,
    count,
  }));

  it("leaves the weeks as they are one to a bar", () => {
    expect(toBars(weeks, 1).map((bar) => bar.count)).toEqual([1, 2, 3, 4, 5]);
  });

  it("keeps the newest bar whole and lets only the oldest run short", () => {
    expect(toBars(weeks, 2)).toEqual([
      { start: "w0-start", end: "w0-end", count: 1, from: 0, span: 1 },
      { start: "w1-start", end: "w2-end", count: 5, from: 1, span: 2 },
      { start: "w3-start", end: "w4-end", count: 9, from: 3, span: 2 },
    ]);
  });
});
