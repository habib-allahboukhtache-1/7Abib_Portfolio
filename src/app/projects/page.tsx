import type { Metadata } from "next";
import Link from "next/link";
import { alsoBuilt, projects, site } from "@content/site";
import { ProjectPreview } from "@/components/project-preview";
import { ArrowLeft, ArrowUpRight, Sparkle } from "@/components/ui/icons";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected products and experiments by Habib Allah Boukhtache — DataLens, Locally, CodeLine, and Job Hunter.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="pt-10 md:pt-14">
      <section className="edge pb-14 md:pb-20">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
            Home
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <Reveal delay={0.05}>
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-9 bg-bronze/70" />
                <span className="eyebrow text-muted">
                  The archive — 0{projects.length} projects
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="display mt-6 text-[clamp(3rem,7.2vw,6rem)] leading-[0.95] text-ink">
                Things I&apos;ve
                <br />
                <span className="italic">built.</span>
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="md:pb-3">
            <p className="max-w-[36ch] text-[13.5px] leading-[1.7] text-muted md:ml-auto">
              Products, tools, and experiments built to learn something — each
              one an excuse to understand a system from the inside out.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="edge pb-20 md:pb-28" aria-label="Project list">
        <div className="border-t border-line">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.04}>
              <Link
                href={`/projects/${project.slug}`}
                className="group relative grid gap-5 border-b border-line py-8 md:grid-cols-[2.5rem_1fr_17rem_2.5rem] md:items-center md:gap-8 md:py-10"
              >
                <span className="hidden select-none font-mono text-[10px] tracking-[0.08em] text-muted/70 md:block">
                  0{index + 1}
                </span>

                <div className="min-w-0">
                  <h2 className="font-serif text-[clamp(2rem,3.6vw,2.9rem)] leading-none tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-bronze">
                    {project.name}
                  </h2>
                  <p className="mt-3 max-w-[46ch] text-[13px] leading-[1.65] text-muted">
                    {project.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative order-first aspect-[1.9/1] w-full overflow-hidden rounded-[8px] border border-white/[0.08] bg-[#0c0c0a] md:order-none md:aspect-[1.75/1]">
                  <div className="absolute inset-0 transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04]">
                    <ProjectPreview slug={project.slug} />
                  </div>
                </div>

                <span className="hidden size-10 place-items-center rounded-full border border-line-strong/50 text-ink/60 transition-all duration-500 group-hover:border-transparent group-hover:bg-ink group-hover:text-canvas md:grid">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.06} className="mt-14">
          <div className="grid gap-5 border border-line bg-canvas-raised/70 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
            <div>
              <p className="eyebrow text-[9px] text-bronze">
                Also built — C++ / Qt desktop system
              </p>
              <h2 className="mt-3 font-serif text-[1.6rem] leading-tight tracking-[-0.01em] text-ink">
                {alsoBuilt.name}
              </h2>
              <p className="mt-2.5 max-w-[52ch] text-[13px] leading-[1.7] text-muted">
                {alsoBuilt.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {alsoBuilt.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/80"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={alsoBuilt.links.repository}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex h-11 items-center gap-2.5 self-start rounded-[5px] border border-line-strong/60 px-4 text-[12.5px] font-medium text-ink transition-colors hover:border-ink md:self-center"
            >
              View repository
              <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <RevealGroup className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <RevealItem>
            <p className="max-w-[40ch] text-[12px] leading-[1.7] text-muted">
              If you&apos;d like to see more, or talk through how one of these
              was built, get in touch.
            </p>
          </RevealItem>
          <RevealItem>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 text-[12.5px] text-ink transition-colors hover:text-bronze"
            >
              <Sparkle className="size-3.5 text-bronze" />
              <span className="link-line">Ask me about the rest</span>
              <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </RevealItem>
        </RevealGroup>
      </section>
    </div>
  );
}
