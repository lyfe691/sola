/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import type { CSSProperties } from "react";
import type { ProjectRole } from "@/config/projects";
import { WORK } from "@/lib/experience";
import { useTranslation } from "@/lib/language-provider";
import { cn } from "@/lib/utils";

const LOGOS = Object.fromEntries(WORK.map(({ key, logo }) => [key, logo]));

/** Where a work project was built: the Experience entry's mark, drawn in the
 *  ink of the line it stands in, and the words. */
export function ProjectRoleCredit({
  role,
  className,
}: {
  role: ProjectRole;
  className?: string;
}) {
  const t = useTranslation();

  return (
    <span className={cn("whitespace-nowrap", className)}>
      <span
        aria-hidden="true"
        className="mr-[0.4em] inline-block size-[1em] bg-current align-[-0.125em] mask-(--mark) mask-contain mask-center mask-no-repeat"
        style={{ "--mark": `url(${LOGOS[role]})` } as CSSProperties}
      />
      {t.projects.role[role].label}
    </span>
  );
}
