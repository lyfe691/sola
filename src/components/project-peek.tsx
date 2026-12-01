/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import { Suspense, type CSSProperties, type ReactNode } from "react";
import { PRESETS } from "@/components/painted-cover/presets";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { LazyStage, loadStage } from "@/components/windows/lazy";
import { NAV_PROJECTS } from "@/config/nav-menu";
import { PROJECTS } from "@/config/projects";
import { Link } from "@/lib/locale-router";
import { cn } from "@/lib/utils";

/** The marker's stroke in the project's colours: its deep wash softened by
 *  its pale one, and stronger on a dark page so it never sinks into it. */
function markerStroke(slug: string, share: number, alpha: number) {
  const project = PROJECTS.find(({ id }) => id === slug);
  if (!project) return undefined;
  const [deep, pale] = PRESETS[project.art.preset].colors;
  return `color-mix(in oklab, color-mix(in oklab, ${deep} ${share}%, ${pale}) ${alpha}%, transparent)`;
}

/**
 * A link to a project, marked in the project's colours. Pointing at it or
 * focusing it fills the marker and shows the project on its own cover: the
 * capture the bar's Projects menu previews, on the stage the Services page
 * sets every capture on.
 */
export function ProjectPeek({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: ReactNode;
}) {
  const shot = NAV_PROJECTS.find(({ project }) => project === slug);
  const linkProps = {
    to: `/projects/${slug}`,
    style: {
      "--marker": markerStroke(slug, 70, 40),
      "--marker-dark": markerStroke(slug, 80, 65),
    } as CSSProperties,
    onPointerEnter: shot ? loadStage : undefined,
    onFocus: shot ? loadStage : undefined,
    className: cn("marker", className),
  };
  if (!shot) return <Link {...linkProps}>{children}</Link>;
  return (
    <Tooltip>
      <TooltipTrigger render={<Link {...linkProps} />}>
        {children}
      </TooltipTrigger>
      <TooltipContent className="max-w-none p-1">
        <Suspense fallback={<div className="aspect-video w-80" />}>
          <LazyStage
            shot={shot}
            sizes="320px"
            nominal={480}
            eager
            className="w-80 rounded-xl border-0"
          />
        </Suspense>
      </TooltipContent>
    </Tooltip>
  );
}
