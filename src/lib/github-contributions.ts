/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import { queryOptions } from "@tanstack/react-query";

// mirrors api/github-contributions.ts
export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionCalendar = {
  total: number;
  private: number;
  days: ContributionDay[];
};

export type ContributionYear = number | "last";

export async function fetchGitHubContributions(
  username: string,
  year: ContributionYear,
): Promise<ContributionCalendar> {
  const res = await fetch(
    `/api/github-contributions?username=${encodeURIComponent(username)}&year=${String(year)}`,
  );
  if (!res.ok) throw new Error(`github-contributions ${res.status}`);
  return (await res.json()) as ContributionCalendar;
}

// Contributions don't change within a session — cache forever, like the
// module-level Map this replaced.
export const githubContributionsQuery = (
  username: string,
  year: ContributionYear,
) =>
  queryOptions({
    queryKey: ["github-contributions", username, String(year)],
    queryFn: () => fetchGitHubContributions(username, year),
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    // staleTime Infinity does NOT stop focus refetches for a query that has
    // only ever errored (no data yet == always stale) — pin them off to keep
    // the old fetch-once semantics
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
