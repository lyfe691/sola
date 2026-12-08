/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * The module keeps a warm-instance cache, so every test loads a fresh copy.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const load = async () => {
  vi.resetModules();
  return import("./github-contributions");
};

const day = (date: string, count: number, level: string) => ({
  date,
  contributionCount: count,
  contributionLevel: level,
});

const calendar = {
  data: {
    user: {
      contributionsCollection: {
        restrictedContributionsCount: 5,
        contributionCalendar: {
          totalContributions: 7,
          weeks: [
            { contributionDays: [day("2025-01-01", 0, "NONE")] },
            {
              contributionDays: [
                day("2025-01-02", 3, "SECOND_QUARTILE"),
                day("2025-01-03", 4, "FOURTH_QUARTILE"),
              ],
            },
          ],
        },
      },
    },
  },
};

const stubFetch = (body: unknown, ok = true) => {
  const fetchMock = vi.fn(async (_url: string, _init: RequestInit) => ({
    ok,
    status: ok ? 200 : 500,
    json: async () => body,
  }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
};

const sentVariables = (fetchMock: ReturnType<typeof stubFetch>) =>
  (
    JSON.parse(String(fetchMock.mock.calls[0][1].body)) as {
      variables: Record<string, string>;
    }
  ).variables;

const mockResponse = () => {
  const headers: Record<string, string> = {};
  const sent: { code?: number; body?: unknown } = {};
  return {
    headers,
    sent,
    res: {
      setHeader: (key: string, value: string) => {
        headers[key] = value;
      },
      status: (code: number) => ({
        json: (body: unknown) => {
          sent.code = code;
          sent.body = body;
        },
      }),
    },
  };
};

beforeEach(() => {
  vi.stubEnv("GITHUB_TOKEN", "test-token");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("getGitHubContributions", () => {
  it("rejects usernames outside the allowlist", async () => {
    const { getGitHubContributions } = await load();
    await expect(
      getGitHubContributions("someone-else", "last"),
    ).rejects.toThrow("username is not allowed");
  });

  it("fails without a token instead of asking anonymously", async () => {
    vi.stubEnv("GITHUB_TOKEN", "");
    const fetchMock = stubFetch(calendar);
    const { getGitHubContributions } = await load();
    await expect(getGitHubContributions("lyfe691", "last")).rejects.toThrow(
      "GITHUB_TOKEN",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("flattens the weeks into days and maps the quartiles to levels", async () => {
    stubFetch(calendar);
    const { getGitHubContributions } = await load();
    expect(await getGitHubContributions("lyfe691", 2025)).toEqual({
      total: 7,
      private: 5,
      days: [
        { date: "2025-01-01", count: 0, level: 0 },
        { date: "2025-01-02", count: 3, level: 2 },
        { date: "2025-01-03", count: 4, level: 4 },
      ],
    });
  });

  it("counts no private contributions when GitHub leaves the figure out", async () => {
    const { restrictedContributionsCount: _omitted, ...collection } =
      calendar.data.user.contributionsCollection;
    stubFetch({ data: { user: { contributionsCollection: collection } } });
    const { getGitHubContributions } = await load();
    const data = await getGitHubContributions("lyfe691", 2025);
    expect(data.private).toBe(0);
  });

  it("asks for a calendar year by its bounds, and for the last year by none", async () => {
    let fetchMock = stubFetch(calendar);
    let mod = await load();
    await mod.getGitHubContributions("lyfe691", 2025);
    expect(sentVariables(fetchMock)).toEqual({
      login: "lyfe691",
      from: "2025-01-01T00:00:00Z",
      to: "2025-12-31T23:59:59Z",
    });

    fetchMock = stubFetch(calendar);
    mod = await load();
    await mod.getGitHubContributions("lyfe691", "last");
    expect(sentVariables(fetchMock)).toEqual({ login: "lyfe691" });
  });

  it("answers a repeat from the warm cache", async () => {
    const fetchMock = stubFetch(calendar);
    const { getGitHubContributions } = await load();
    await getGitHubContributions("lyfe691", 2025);
    await getGitHubContributions("lyfe691", 2025);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("surfaces GraphQL errors and does not cache them", async () => {
    const fetchMock = stubFetch({ errors: [{ message: "rate limited" }] });
    const { getGitHubContributions } = await load();
    await expect(getGitHubContributions("lyfe691", 2025)).rejects.toThrow(
      "rate limited",
    );
    await expect(getGitHubContributions("lyfe691", 2025)).rejects.toThrow();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

describe("parseYear", () => {
  it("reads last, a missing year, and a year in range", async () => {
    const { parseYear } = await load();
    expect(parseYear(undefined)).toBe("last");
    expect(parseYear("last")).toBe("last");
    expect(parseYear("2025")).toBe(2025);
  });

  it("refuses years GitHub cannot have and anything that isn't one", async () => {
    const { parseYear } = await load();
    const next = String(new Date().getUTCFullYear() + 1);
    for (const raw of ["2007", next, "20x5", "2025.0", ""]) {
      expect(() => parseYear(raw)).toThrow("year is out of range");
    }
  });
});

describe("handler", () => {
  it("caches a finished year for a day and the current one for an hour", async () => {
    stubFetch(calendar);
    const { default: handler } = await load();

    const past = mockResponse();
    await handler({ query: { username: "lyfe691", year: "2025" } }, past.res);
    expect(past.sent.code).toBe(200);
    expect(past.headers["Cache-Control"]).toContain("s-maxage=86400");

    const current = mockResponse();
    await handler(
      { query: { username: "lyfe691", year: "last" } },
      current.res,
    );
    expect(current.headers["Cache-Control"]).toContain("s-maxage=3600");
  });

  it("answers bad requests with 4xx and upstream failures with 502", async () => {
    stubFetch({}, false);
    const { default: handler } = await load();

    const cases: Array<[Record<string, string>, number]> = [
      [{}, 400],
      [{ username: "lyfe691", year: "1999" }, 400],
      [{ username: "someone-else" }, 403],
      [{ username: "lyfe691", year: "2025" }, 502],
    ];
    for (const [query, code] of cases) {
      const { res, sent, headers } = mockResponse();
      await handler({ query }, res);
      expect(sent.code).toBe(code);
      expect(headers["Cache-Control"]).toBeUndefined();
    }
  });
});
