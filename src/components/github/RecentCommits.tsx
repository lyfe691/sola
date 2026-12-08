/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * The newest public pushes under the GitHub graph, each as its commit message.
 */

import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { useSwapIn } from "@/hooks/use-swap-in";
import { GITHUB_USER } from "@/lib/github";
import { userActivityQuery } from "@/lib/github-activity";
import { useTranslation } from "@/lib/language-provider";
import { cn } from "@/lib/utils";
import { useLocale } from "./format";

const COMMITS = 5;

const shortDate = (timestamp: string, locale: string) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year:
      date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });
};

export function RecentCommits({ className }: { className?: string }) {
  const t = useTranslation().about.github;
  const locale = useLocale();
  const { data, isPending, isError } = useQuery(userActivityQuery(GITHUB_USER));
  const swapIn = useSwapIn(isPending);

  const commits = (data ?? [])
    .filter((event) => event.type === "push" && event.description)
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, COMMITS);

  if (isPending) {
    return (
      <div aria-hidden className={cn("flex flex-col", className)}>
        {Array.from({ length: COMMITS }, (_, index) => (
          <div key={index} className="flex flex-col gap-1 py-2.5">
            <div className="text-sm leading-snug">
              <Skeleton className="inline-block h-3 w-4/5 align-middle" />
            </div>
            <div className="text-xs">
              <Skeleton className="inline-block h-2.5 w-24 align-middle" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError || commits.length === 0) {
    return (
      <p
        className={cn(
          "py-2.5 text-sm text-muted-foreground",
          swapIn && "animate-swap-in",
          className,
        )}
      >
        {isError ? t.commitsError : t.commitsEmpty}
      </p>
    );
  }

  return (
    <div className={cn(swapIn && "animate-swap-in", className)}>
      <ul className="flex flex-col">
        {commits.map((commit) => (
          <li key={commit.id}>
            <a
              href={commit.url ?? commit.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1 rounded-md py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span className="line-clamp-2 text-sm leading-snug text-foreground decoration-foreground/30 underline-offset-4 group-hover:underline">
                {commit.description}
              </span>
              <span className="text-xs text-muted-foreground">
                {commit.repo.split("/")[1]}
                <span aria-hidden> · </span>
                <time dateTime={commit.timestamp}>
                  {shortDate(commit.timestamp, locale)}
                </time>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
