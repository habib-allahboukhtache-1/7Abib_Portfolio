"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects } from "@content/site";
import { ProjectCard } from "@/components/project-card";
import { SectionLabel } from "@/components/ui/section-label";
import { Reveal } from "@/components/ui/reveal";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

function ViewAllLink({ className }: { className?: string }) {
  return (
    <Link
      href="/projects"
      className={cn(
        "group inline-flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink/75 transition-colors duration-300 hover:text-ink",
        className,
      )}
    >
      View all projects
      <ArrowRight className="size-[13px] text-muted transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-bronze" />
    </Link>
  );
}

export function SelectedWork() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const cardsRef = useRef<Array<HTMLDivElement | null>>([]);

  function go(direction: 1 | -1) {
    const next = (active + direction + projects.length) % projects.length;
    setActive(next);

    const card = cardsRef.current[next];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const outOfView = rect.top < 76 || rect.bottom > window.innerHeight - 32;
    if (outOfView) {
      card.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
    }
  }

  const current = projects[active];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-line py-20 md:py-24 lg:py-28"
    >
      <div className="edge">
        <div className="grid gap-9 xl:grid-cols-[320px_minmax(0,1fr)] xl:items-start xl:gap-10">
          <div className="flex flex-col">
            <Reveal>
              <SectionLabel>Selected work</SectionLabel>
            </Reveal>
            <Reveal delay={0.06}>
              <h2
                id="work-heading"
                className="display mt-5 text-[clamp(2rem,5vw,2.6rem)] leading-[1.04] text-ink"
              >
                <span className="block sm:whitespace-nowrap">Turning ideas</span>
                <span className="block sm:whitespace-nowrap">
                  into <span className="italic">real</span> products.
                </span>
              </h2>
            </Reveal>
            <ViewAllLink className="mt-7 xl:hidden" />
          </div>

          <div className="min-w-0">
            <Reveal className="mb-6 hidden xl:flex xl:justify-end">
              <ViewAllLink />
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {projects.map((project, index) => (
                <div
                  key={project.slug}
                  ref={(node) => {
                    cardsRef.current[index] = node;
                  }}
                  className="min-w-0"
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    active={active === index}
                    onActivate={() => setActive(index)}
                  />
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-4 sm:gap-5">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-[5px] rounded-full bg-ink"
                />
                <span className="font-mono text-[10.5px] tabular-nums tracking-[0.08em] text-muted">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={active}
                      initial={reduce ? undefined : { y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reduce ? undefined : { y: -8, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="inline-block"
                    >
                      {String(active + 1).padStart(2, "0")}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-muted/60"> / 03</span>
                </span>
              </div>

              <span aria-hidden="true" className="h-px flex-1 bg-line" />

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:inline">
                {current.name}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous project"
                  className="grid size-9 place-items-center rounded-full border border-line-strong/50 text-ink/70 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-canvas"
                >
                  <ArrowLeft className="size-[14px]" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next project"
                  className="grid size-9 place-items-center rounded-full border border-line-strong/50 text-ink/70 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-canvas"
                >
                  <ArrowRight className="size-[14px]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
