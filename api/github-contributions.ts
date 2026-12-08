/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * /api/github-contributions: a year of daily contribution counts, read from
 * GitHub's GraphQL API, which needs GITHUB_TOKEN (there is no anonymous mode).
 * The shape mirrors ContributionCalendar in src/lib/github-contributions.ts.
 */

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface ContributionCalendar {
  total: number;
  /** the part of `total` in private repositories, which GitHub only counts */
  private: number;
  days: ContributionDay[];
}

const GRAPHQL_URL = "https://api.github.com/graphql";
const FIRST_YEAR = 2008; // GitHub's own

const LEVELS: Record<string, ContributionLevel> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

// without from/to GitHub answers with the year up to today
const QUERY = `query ($login: String!, $from: DateTime, $to: DateTime) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

interface CalendarResponse {
  data?: {
    user: {
      contributionsCollection: {
        restrictedContributionsCount?: number;
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{
              date: string;
              contributionCount: number;
              contributionLevel: string;
            }>;
          }>;
        };
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

export type ContributionYear = number | "last";

export class RequestError extends Error {}

export function parseYear(raw: string | undefined): ContributionYear {
  if (raw === undefined || raw === "last") return "last";
  const year = Number(raw);
  if (
    !/^\d{4}$/.test(raw) ||
    year < FIRST_YEAR ||
    year > new Date().getUTCFullYear()
  ) {
    throw new RequestError("year is out of range");
  }
  return year;
}

const ALLOWED_USERNAMES = new Set(["lyfe691"]);

// warm-instance memo behind the CDN's s-maxage
const CACHE_TTL_MS = 60 * 60_000;
const calendarCache = new Map<
  string,
  { at: number; data: ContributionCalendar }
>();

export async function getGitHubContributions(
  username: string,
  year: ContributionYear,
): Promise<ContributionCalendar> {
  if (!ALLOWED_USERNAMES.has(username)) {
    throw new RequestError("username is not allowed");
  }

  const key = `${username}:${year}`;
  const cached = calendarCache.get(key);
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.data;

  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set");

  const variables =
    year === "last"
      ? { login: username }
      : {
          login: username,
          from: `${year}-01-01T00:00:00Z`,
          to: `${year}-12-31T23:59:59Z`,
        };

  const res = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: QUERY, variables }),
  });
  if (!res.ok) throw new Error(`github graphql ${res.status}`);

  const body = (await res.json()) as CalendarResponse;
  const collection = body.data?.user?.contributionsCollection;
  const calendar = collection?.contributionCalendar;
  if (!calendar) {
    throw new Error(body.errors?.[0]?.message ?? "no calendar in response");
  }

  const data: ContributionCalendar = {
    total: calendar.totalContributions,
    private: collection?.restrictedContributionsCount ?? 0,
    days: calendar.weeks.flatMap((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVELS[day.contributionLevel] ?? 0,
      })),
    ),
  };
  calendarCache.set(key, { at: Date.now(), data });
  return data;
}

type VercelRequest = { query: Record<string, string | string[] | undefined> };
type VercelResponse = {
  setHeader: (key: string, value: string) => void;
  status: (code: number) => { json: (body: unknown) => void };
};

const first = (raw: string | string[] | undefined) =>
  Array.isArray(raw) ? raw[0] : raw;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const username = first(req.query.username);
  if (!username) {
    res.status(400).json({ error: "username is required" });
    return;
  }

  try {
    const year = parseYear(first(req.query.year));
    const data = await getGitHubContributions(username, year);
    // a finished year no longer changes
    const past = typeof year === "number" && year < new Date().getUTCFullYear();
    res.setHeader(
      "Cache-Control",
      past
        ? "public, s-maxage=86400, stale-while-revalidate=604800"
        : "public, s-maxage=3600, stale-while-revalidate=86400",
    );
    res.status(200).json(data);
  } catch (error) {
    if (error instanceof RequestError) {
      const status = error.message === "username is not allowed" ? 403 : 400;
      res.status(status).json({ error: error.message });
      return;
    }
    console.error("[github-contributions]", error);
    res.status(502).json({ error: "failed to load contributions" });
  }
}
