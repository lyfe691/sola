/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { PROJECTS } from "@/config/projects";
import { formatProjectDate, INTL_LOCALE } from "@/lib/dates";
import { useLanguage } from "@/lib/language-provider";
import { Link } from "@/lib/locale-router";
import { sortProjects } from "@/lib/project-sort";
import { cn } from "@/lib/utils";

const rowClassName =
  "group/project flex items-center gap-4 rounded-md py-2.5 outline-offset-2 outline-ring focus-visible:outline-2";

/** Its article, else its public site, else the row is not a link. */
const ProjectRow = ({
  to,
  href,
  children,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
}) => {
  if (to)
    return (
      <Link to={to} className={rowClassName}>
        {children}
      </Link>
    );
  if (href)
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={rowClassName}
      >
        {children}
      </a>
    );
  return <div className={rowClassName}>{children}</div>;
};

/**
 * The projects built in a role, newest first like the roles themselves, as a
 * ruled index: under the role's dates on a wide page and after its skills on
 * a narrow one. A role without projects renders nothing.
 */
const RoleProjects = ({
  role,
  className,
}: {
  role: string;
  className?: string;
}) => {
  const { language, t } = useLanguage();
  const locale = INTL_LOCALE[language];
  const projects = sortProjects(
    PROJECTS.filter((project) => project.role === role).map((project) => ({
      ...project,
      title: t.projects.list[project.i18nKey].title,
    })),
    "newest",
    locale,
  );
  if (projects.length === 0) return null;

  return (
    <ul
      aria-label={t.projects.title}
      className={cn("divide-y divide-border border-y border-border", className)}
    >
      {projects.map((project) => {
        const to =
          project.slug && project.deepDive
            ? `/projects/${project.slug}`
            : undefined;
        const href = to ? undefined : project.link;
        const Arrow = to ? ArrowRightIcon : ArrowUpRightIcon;
        return (
          <li key={project.id}>
            <ProjectRow to={to} href={href}>
              <span className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between">
                <span
                  className={cn(
                    "text-sm font-medium text-foreground decoration-foreground/30 underline-offset-4",
                    (to || href) && "group-hover/project:underline",
                  )}
                >
                  {project.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatProjectDate(locale, project.date, t.common.present)}
                </span>
              </span>
              {(to || href) && (
                <Arrow
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-muted-foreground/60 transition-colors duration-200 group-hover/project:text-foreground"
                />
              )}
            </ProjectRow>
          </li>
        );
      })}
    </ul>
  );
};

export default RoleProjects;
