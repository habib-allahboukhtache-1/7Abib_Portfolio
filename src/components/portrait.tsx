"use client";

import Image from "next/image";
import { useState } from "react";
import { about, site } from "@content/site";
import { cn } from "@/lib/utils";

/**
 * Dedicated portrait in the site's vertical arch composition.
 *
 * TO REPLACE THE PHOTOGRAPH: save your portrait as
 *   public/images/portrait.jpg
 * (referenced by `about.image` in content/site.ts). It is cropped with
 * object-cover, weighted toward the top, and rendered subtly desaturated
 * so it sits quietly inside the warm editorial palette.
 *
 * Until the file exists, an elegant monogram placeholder is shown in the
 * same arch — never a stock stand-in.
 */
export function Portrait({
  className,
  sizes = "(min-width: 1024px) 300px, 72vw",
}: {
  className?: string;
  sizes?: string;
}) {
  const [missing, setMissing] = useState(false);
  const initials = site.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <div
      className={cn(
        "group/portrait relative aspect-[3/4.1] w-full overflow-hidden rounded-b-[3px] rounded-t-[999px] bg-surface",
        className,
      )}
    >
      {missing ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(120%_90%_at_50%_0%,var(--canvas-raised),var(--surface))]"
        >
          <span className="display text-[clamp(2.6rem,6vw,4rem)] leading-none text-ink/70">
            {initials}
            <span className="text-bronze">.</span>
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
            Portrait — add images/portrait.jpg
          </span>
        </div>
      ) : (
        <Image
          src={about.image}
          alt={about.imageAlt}
          fill
          sizes={sizes}
          onError={() => setMissing(true)}
          className="object-cover object-[50%_16%] grayscale-[0.82] sepia-[0.14] contrast-[1.02] transition-transform duration-[1200ms] ease-out-expo group-hover/portrait:scale-[1.04]"
        />
      )}
      {/* Quiet grounding gradient + inset ring, matching the arch */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252522]/30 via-transparent to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-b-[3px] rounded-t-[999px] ring-1 ring-inset ring-ink/10"
      />
    </div>
  );
}
