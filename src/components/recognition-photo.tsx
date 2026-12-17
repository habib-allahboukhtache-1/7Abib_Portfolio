"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Event-photograph slot for the Recognition section.
 *
 * Drop the real photographs at the paths in `recognition.photos`
 * (content/site.ts):
 *   public/images/kolag-pitch.jpg
 *   public/images/kolag-team.jpg
 * Until a file exists, an editorial placeholder frame is shown — never
 * a stock substitute.
 */
export function RecognitionPhoto({
  src,
  alt,
  caption,
  className,
  bare = false,
  sizes = "(min-width: 1024px) 520px, 92vw",
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  /** Hide the caption (used for the overlapping frame). */
  bare?: boolean;
  sizes?: string;
}) {
  const [missing, setMissing] = useState(false);

  return (
    <figure className={cn("relative", className)}>
      <div className="photo-warm relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-line bg-surface">
        {missing ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(120%_100%_at_50%_0%,var(--canvas-raised),var(--surface))]"
          >
            {/* KOLAG mark (public/images/kolag-mark-*.png), theme-aware */}
            <Image
              src="/images/kolag-mark-dark.png"
              alt=""
              width={56}
              height={56}
              className="size-14 object-contain opacity-70 dark:hidden"
            />
            <Image
              src="/images/kolag-mark-white.png"
              alt=""
              width={56}
              height={56}
              className="hidden size-14 object-contain opacity-70 dark:block"
            />
            <span className="display text-[clamp(2.2rem,5vw,3.4rem)] leading-none tracking-[0.06em] text-ink/75">
              KOLAG
            </span>
            <span className="px-6 text-center font-mono text-[8.5px] uppercase leading-[1.7] tracking-[0.18em] text-muted">
              {caption}
              <br />
              <span className="text-muted/70">Add photo at {src}</span>
            </span>
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            onError={() => setMissing(true)}
            className="object-cover object-center transition-transform duration-[1200ms] ease-out-expo hover:scale-[1.03]"
          />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/10"
        />
      </div>
      {!bare && (
        <figcaption className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/70">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
