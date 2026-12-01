/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 *
 * A page's title and the line under it, each revealed on its own.
 * `className` lands on the line: it sets the gap to the page's first block.
 */

import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function PageIntro({
  title,
  className,
  children,
}: {
  title: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Reveal as="h1" className="mb-4 text-4xl font-bold">
        {title}
      </Reveal>
      <Reveal
        as="p"
        className={cn("mb-10 max-w-2xl text-muted-foreground", className)}
      >
        {children}
      </Reveal>
    </>
  );
}
