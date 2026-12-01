/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */

import type { CSSProperties } from "react";
import { PaintedCover } from "@/components/painted-cover/PaintedCover";
import { PROJECTS } from "@/config/projects";
import { coverImage, type Shot } from "@/config/services";
import { cn } from "@/lib/utils";
import { ShotWindow } from "./shot-window";

export interface StageProps {
  shot: Shot;
  /** How wide the capture is drawn, for its `<img sizes>`. */
  sizes: string;
  eager?: boolean;
  /** The width the window is drawn as if it had (ShotWindow). */
  nominal?: number;
  className?: string;
}

/**
 * A capture as an object on a stage: the project's own still cover behind,
 * the whole window in front, with the same margin on every side. The stage
 * takes its height from the window, so nothing is cropped and nothing floats
 * in spare room. Every stage on the site is this one.
 */
export function Stage({
  shot,
  sizes,
  eager = false,
  nominal,
  className,
}: StageProps) {
  const project = PROJECTS.find(({ id }) => id === shot.project);
  if (!project) return null;
  return (
    <div
      className={cn(
        "@container relative isolate overflow-hidden rounded-3xl border-4 border-border bg-muted",
        className,
      )}
    >
      <PaintedCover
        art={project.art}
        size="hero"
        live={false}
        still={coverImage(shot.project)}
        scrim="none"
        className="absolute inset-0 -z-10"
      />
      <div
        className="translate-x-(--depth-x) translate-y-(--depth-y) p-(--stage-pad)"
        style={{ "--stage-pad": "7cqw" } as CSSProperties}
      >
        <ShotWindow shot={shot} sizes={sizes} eager={eager} nominal={nominal} />
      </div>
    </div>
  );
}
