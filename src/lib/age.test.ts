/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import { describe, expect, it } from "vitest";
import { currentAge, fillAge } from "./age.ts";

describe("age", () => {
  it("turns on the birthday, by Zürich's calendar", () => {
    expect(currentAge(new Date("2026-11-30T12:00:00Z"))).toBe(18);
    expect(currentAge(new Date("2027-03-10T22:59:00Z"))).toBe(18);
    // midnight in Zürich (UTC+1 in March) is 23:00 UTC the day before
    expect(currentAge(new Date("2027-03-10T23:00:00Z"))).toBe(19);
    expect(currentAge(new Date("2028-03-11T12:00:00Z"))).toBe(20);
  });

  it("fills the placeholder and leaves a string without one alone", () => {
    const now = new Date("2027-06-01T12:00:00Z");
    expect(fillAge("Me — {age}, Zürich. {age}!", now)).toBe(
      "Me — 19, Zürich. 19!",
    );
    expect(fillAge("ein 18-jähriger", now)).toBe("ein 18-jähriger");
  });

  it("keeps the English article right as the number changes", () => {
    const at = (day: string) =>
      fillAge("I'm an {age}-year-old", new Date(`${day}T12:00:00Z`));
    expect(at("2026-11-30")).toBe("I'm an 18-year-old");
    expect(at("2027-03-11")).toBe("I'm a 19-year-old");
    expect(at("2088-03-11")).toBe("I'm an 80-year-old");
  });
});
