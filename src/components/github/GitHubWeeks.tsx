/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * The About page's GitHub section: the account's whole run as one drawing, a
 * bar a week (two on a phone, where a week is narrower than a finger) since
 * the first contribution. Heights are linear, so the years are told apart by eye.
 */

import {
  Fragment,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useQueries, type UseQueryResult } from "@tanstack/react-query";
import { Reveal } from "@/components/Reveal";
import { Skeleton } from "@/components/ui/skeleton";
import { LinkPreview } from "@/components/ui/custom/link-preview";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSwapIn } from "@/hooks/use-swap-in";
import { GITHUB_USER } from "@/lib/github";
import {
  githubContributionsQuery,
  type ContributionCalendar,
} from "@/lib/github-contributions";
import { useTranslation } from "@/lib/language-provider";
import { cn } from "@/lib/utils";
import { isoDay, toBars, toUtc, toWeeks } from "./contribution-math";
import { formatRange, useLocale } from "./format";
import { RecentCommits } from "./RecentCommits";

const FIRST_YEAR = 2024;
// a year this short of the drawing's width has no room for its label
const MIN_LABEL_SHARE = 0.07;
// Page Up and Page Down move about a month
const PAGE_WEEKS = 4;

const yearOf = (date: string) => toUtc(date).getUTCFullYear();

const currentYears = () =>
  Array.from(
    { length: new Date().getUTCFullYear() - FIRST_YEAR + 1 },
    (_, i) => FIRST_YEAR + i,
  );

// one answer for all the years: the drawing waits for every one of them,
// since a missing year would be a hole that reads as a quiet year
function combine(results: UseQueryResult<ContributionCalendar>[]) {
  if (results.some((result) => result.isError)) return "failed" as const;
  if (results.some((result) => !result.data)) return "loading" as const;

  const data = results.map((result) => result.data!);
  const weeks = toWeeks(
    data.flatMap((year) => year.days),
    isoDay(new Date()),
  );
  if (weeks.length === 0) return "empty" as const;

  const busiest = Math.max(...weeks.map((week) => week.count));
  return {
    weeks,
    peak: weeks.findIndex((week) => week.count === busiest),
    // a week belongs to the year it ends in
    spans: currentYears()
      .map((year, index) => ({
        year,
        total: data[index].total,
        weeks: weeks.filter((week) => yearOf(week.end) === year).length,
      }))
      .filter((span) => span.weeks > 0),
    total: data.reduce((sum, year) => sum + year.total, 0),
    private: data.reduce((sum, year) => sum + year.private, 0),
  };
}

/** A sentence with its `{figures}` set in the text colour. */
function Figures({
  text,
  values,
}: {
  text: string;
  values: Record<string, string>;
}) {
  return text.split(/(\{\w+\})/).map((part, index) => {
    const value = values[part.slice(1, -1)];
    return value === undefined ? (
      <Fragment key={index}>{part}</Fragment>
    ) : (
      <span key={index} className="font-medium text-foreground tabular-nums">
        {value}
      </span>
    );
  });
}

export default function GitHubWeeks() {
  const t = useTranslation().about.github;
  const locale = useLocale();
  const isMobile = useIsMobile();
  // the week under the pointer: a bar is found from it, so a reading
  // survives the bars regrouping when the window crosses the phone width
  const [activeWeek, setActiveWeek] = useState<number | null>(null);

  const state = useQueries({
    queries: currentYears().map((year) =>
      githubContributionsQuery(GITHUB_USER, year),
    ),
    combine,
  });
  const loading = state === "loading";
  const failed = state === "failed";
  const swapIn = useSwapIn(loading);
  const model = typeof state === "string" ? null : state;

  const size = isMobile ? 2 : 1;
  const bars = model ? toBars(model.weeks, size) : [];
  const tallest = Math.max(1, ...bars.map((bar) => bar.count));
  const gap = isMobile ? 0.2 : 0.14;
  const barOf = (week: number) =>
    bars.findIndex((bar) => week >= bar.from && week < bar.from + bar.span);
  const found = activeWeek === null ? -1 : barOf(activeWeek);
  const active = found >= 0 ? found : null;
  // with nothing read, keys step on from the busiest week the readout names
  const current = active ?? (model ? barOf(model.peak) : 0);

  const number = new Intl.NumberFormat(locale);
  const since = model
    ? new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(toUtc(model.weeks[0].end))
    : "";

  const scrub = (event: PointerEvent<HTMLDivElement>) => {
    if (!model) return;
    const box = event.currentTarget.getBoundingClientRect();
    const at = Math.floor(
      ((event.clientX - box.left) / box.width) * model.weeks.length,
    );
    setActiveWeek(Math.min(model.weeks.length - 1, Math.max(0, at)));
  };

  const step = (event: KeyboardEvent<HTMLDivElement>) => {
    const page = PAGE_WEEKS / size;
    const to: Partial<Record<string, number>> = {
      ArrowLeft: current - 1,
      ArrowDown: current - 1,
      ArrowRight: current + 1,
      ArrowUp: current + 1,
      PageDown: current - page,
      PageUp: current + page,
      Home: 0,
      End: bars.length - 1,
    };
    const next = to[event.key];
    if (next === undefined || !model) return;
    event.preventDefault();
    setActiveWeek(bars[Math.min(bars.length - 1, Math.max(0, next))].from);
  };

  const shown = model
    ? active === null
      ? model.weeks[model.peak]
      : bars[active]
    : null;

  return (
    <section className="mb-16 md:mb-20">
      <Reveal>
        <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
          <h2 className="text-2xl font-bold tracking-tight">{t.title}</h2>
          <LinkPreview
            href={`https://github.com/${GITHUB_USER}`}
            className="pb-0.5 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            @{GITHUB_USER}
          </LinkPreview>
        </div>
      </Reveal>

      <Reveal>
        <div className="mb-8 flex flex-col gap-x-10 gap-y-5 md:flex-row md:items-end md:justify-between">
          <p className="w-full max-w-xl text-base leading-relaxed text-muted-foreground">
            {loading ? (
              <span aria-hidden className="flex flex-col gap-2.5 py-1.5">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-3/5" />
              </span>
            ) : failed ? (
              t.loadError
            ) : !model ? (
              t.empty
            ) : (
              <span className={cn(swapIn && "animate-swap-in")}>
                <Figures
                  // GitHub reports private work only as a count the token
                  // can't see into: with nothing hidden, the clause goes
                  text={model.private > 0 ? t.lead : t.leadPublic}
                  values={{
                    since,
                    total: number.format(model.total),
                    private: number.format(model.private),
                  }}
                />
              </span>
            )}
          </p>
          {model && shown ? (
            <p
              aria-hidden
              className={cn(
                "flex items-baseline gap-x-2 text-sm whitespace-nowrap text-muted-foreground",
                swapIn && "animate-swap-in",
              )}
            >
              {active === null ? <span>{t.busiestWeek}</span> : null}
              <span>{formatRange(shown.start, shown.end, locale)}</span>
              <span className="font-semibold text-foreground tabular-nums">
                {number.format(shown.count)}
              </span>
            </p>
          ) : null}
        </div>

        {failed || (!loading && !model) ? null : (
          <>
            <div
              role={model ? "slider" : undefined}
              tabIndex={model ? 0 : undefined}
              aria-valuemin={model ? 0 : undefined}
              aria-valuemax={model ? bars.length - 1 : undefined}
              aria-valuenow={model ? current : undefined}
              aria-valuetext={
                shown
                  ? `${formatRange(shown.start, shown.end, locale)}: ${number.format(shown.count)}`
                  : undefined
              }
              aria-label={
                model
                  ? `${t.alt.replace("{since}", since)} ${model.spans
                      .map(
                        (span) => `${span.year}: ${number.format(span.total)}`,
                      )
                      .join(", ")}`
                  : undefined
              }
              className="h-48 touch-pan-y border-b border-border outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background lg:h-56"
              onPointerMove={scrub}
              onPointerDown={scrub}
              onPointerLeave={(event) => {
                // a tap's reading stays; only a mouse takes it away on leaving
                if (event.pointerType === "mouse") setActiveWeek(null);
              }}
              onKeyDown={step}
              onBlur={() => setActiveWeek(null)}
            >
              {model ? (
                <svg
                  viewBox={`0 0 ${model.weeks.length} 100`}
                  preserveAspectRatio="none"
                  className={cn(
                    "block size-full overflow-visible",
                    swapIn && "animate-swap-in",
                  )}
                >
                  {active !== null && (
                    <rect
                      x={bars[active].from}
                      width={bars[active].span}
                      height={100}
                      className="fill-foreground/10"
                    />
                  )}
                  {bars.map((bar, index) => {
                    const height =
                      bar.count > 0
                        ? Math.max(1.2, (bar.count / tallest) * 100)
                        : 0;
                    return (
                      <rect
                        key={bar.start}
                        x={bar.from + gap}
                        y={100 - height}
                        width={bar.span - gap * 2}
                        height={height}
                        className={
                          index === active ? "fill-foreground" : "fill-primary"
                        }
                      />
                    );
                  })}
                </svg>
              ) : (
                <div className="flex size-full items-end">
                  <div className="h-3 w-full animate-pulse rounded-t-sm bg-muted" />
                </div>
              )}
            </div>

            <div aria-hidden className="flex min-h-13">
              {model
                ? model.spans.map((span) => (
                    <div
                      key={span.year}
                      className={cn(
                        "w-(--share) border-l border-border pt-2.5 pl-2.5 text-xs leading-snug",
                        swapIn && "animate-swap-in",
                      )}
                      style={
                        {
                          "--share": `${(span.weeks / model.weeks.length) * 100}%`,
                        } as CSSProperties
                      }
                    >
                      {span.weeks / model.weeks.length >= MIN_LABEL_SHARE && (
                        <>
                          <div className="font-medium text-foreground">
                            {span.year}
                          </div>
                          <div className="text-muted-foreground tabular-nums">
                            {number.format(span.total)}
                          </div>
                        </>
                      )}
                    </div>
                  ))
                : null}
            </div>
          </>
        )}
      </Reveal>

      <Reveal className="mt-10 grid grid-cols-1 gap-x-10 gap-y-3 md:mt-14 md:grid-cols-12">
        <h3 className="text-base font-semibold tracking-tight md:col-span-4 md:pt-2.5">
          {t.commits}
        </h3>
        <RecentCommits className="md:col-span-8" />
      </Reveal>
    </section>
  );
}
