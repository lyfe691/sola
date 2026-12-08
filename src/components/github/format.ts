/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import { INTL_LOCALE } from "@/lib/dates";
import { useLanguage } from "@/lib/language-provider";
import { toUtc } from "./contribution-math";

export const useLocale = () => INTL_LOCALE[useLanguage().language];

export const formatRange = (start: string, end: string, locale: string) =>
  new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).formatRange(toUtc(start), toUtc(end));
