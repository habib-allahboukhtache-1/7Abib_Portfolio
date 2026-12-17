"use client";

import Link from "next/link";
import type { PointerEvent } from "react";
import type { Project } from "@content/site";
import { ProjectPreview } from "@/components/project-preview";
import { SocialIcon } from "@/components/tech-icon";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/**
 * Project card — preview and title link to the case study; GitHub /
 * live links sit beside them as their own anchors (no nested links).
 */
export function ProjectCard({
  project,
  active,
  onActivate,
  index,
}: {
  project: Project;
  active: boolean;
  onActivate: () => void;
  index: number;
}) {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--sheen-x",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--sheen-y",
      `${event.clientY - rect.top}px`,
    );
  }

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerEnter={onActivate}
      onFocusCapture={onActivate}
      className={cn(
        "group/card relative overflow-hidden rounded-[13px] border bg-card transition-[transform,border-color,box-shadow] duration-500 ease-out-expo",
        "hover:-translate-y-1 hover:shadow-[0_28px_60px_-36px_rgba(0,0,0,0.65)]",
        active
          ? "border-bronze/45 -translate-y-0.5 shadow-[0_24px_56px_-34px_rgba(0,0,0,0.55)]"
          : "border-white/[0.08] hover:border-white/20",
      )}
    >
      <span
        aria-hidden="true"
        className="sheen pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
      />

      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View the ${project.name} case study`}
        className="relative block"
      >
        <span className="sr-only">0{index + 1}</span>
        <span className="relative m-2 block aspect-[16/10] overflow-hidden rounded-[8px] bg-[#0c0c0a] ring-1 ring-inset ring-white/[0.07]">
          <span className="absolute inset-0 block transition-transform duration-[900ms] ease-out-expo group-hover/card:scale-[1.035]">
            <ProjectPreview slug={project.slug} />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
          />
        </span>
      </Link>

      <div className="px-4 pb-4 pt-2">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="min-w-0 rounded-sm transition-colors hover:text-bronze-soft focus-visible:outline-none"
            aria-label={`${project.name} — case study`}
          >
            <h3 className="font-serif text-[1.45rem] leading-none tracking-[-0.02em] text-[#f6f2e8]">
              {project.name}
            </h3>
          </Link>
          <span
            aria-hidden="true"
            className={cn(
              "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border text-white/65 transition-all duration-500 ease-out-expo",
              "border-white/15 group-hover/card:border-transparent group-hover/card:bg-[#f6f2e8] group-hover/card:text-[#1b1b18]",
              active && "border-bronze/40 text-bronze-soft",
            )}
          >
            <ArrowUpRight className="size-[14px] transition-transform duration-500 ease-out-expo group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
          </span>
        </div>

        <p className="mt-2.5 line-clamp-2 text-[11.5px] leading-[1.55] text-white/55">
          {project.summary}
        </p>

        <p className="mt-3 truncate font-mono text-[8.5px] uppercase tracking-[0.12em] text-white/35">
          {project.stackShort.join(" · ")}
        </p>

        <div className="mt-4 flex items-center gap-4 border-t border-white/[0.07] pt-3.5">
          <Link
            href={`/projects/${project.slug}`}
            className="group/case inline-flex items-center gap-1.5 text-[11px] font-medium text-[#f6f2e8]/90 transition-colors hover:text-bronze-soft"
          >
            Case study
            <ArrowRight className="size-3 transition-transform duration-500 ease-out-expo group-hover/case:translate-x-0.5" />
          </Link>
          {project.links?.repository && (
            <a
              href={project.links.repository}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.name} on GitHub`}
              className="inline-flex items-center gap-1.5 text-[11px] text-white/55 transition-colors hover:text-[#f6f2e8]"
            >
              <SocialIcon name="github" className="size-[13px]" />
              GitHub
            </a>
          )}
          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 text-[11px] text-white/55 transition-colors hover:text-[#f6f2e8]"
            >
              Live demo
              <ArrowUpRight className="size-3" />
            </a>
          )}
        </div>
      </div>

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-bronze transition-transform duration-700 ease-out-expo",
          active && "scale-x-100",
        )}
      />
    </article>
  );
}
