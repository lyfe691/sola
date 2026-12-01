/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import { INTL_LOCALE, monthYearRuns, type YearMonth } from "@/lib/dates";
import { useLanguage } from "@/lib/language-provider";
import { cn } from "@/lib/utils";

function MonthYear({ locale, point }: { locale: string; point: YearMonth }) {
  return (
    <span>
      {monthYearRuns(locale, point).map(({ text, year }) =>
        year ? (
          <span key={text} className="text-muted-foreground">
            {text}
          </span>
        ) : (
          text
        ),
      )}
    </span>
  );
}

/**
 * A month or a span of months set like an instrument's readout: bold mono
 * caps, the months in ink and their years a step back, a drawn rule where a
 * hyphen would stand.
 */
export function DateReadout({
  start,
  end,
  className,
}: {
  start: YearMonth;
  /** Omitted for a single month. */
  end?: YearMonth | "present";
  className?: string;
}) {
  const { language, t } = useLanguage();
  const locale = INTL_LOCALE[language];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-2xs leading-4 font-bold tracking-label whitespace-nowrap text-foreground uppercase",
        className,
      )}
    >
      <MonthYear locale={locale} point={start} />
      {end && (
        <>
          <span className="h-px w-3 bg-foreground/35">
            <span className="sr-only">–</span>
          </span>
          {end === "present" ? (
            t.common.present
          ) : (
            <MonthYear locale={locale} point={end} />
          )}
        </>
      )}
    </span>
  );
}
