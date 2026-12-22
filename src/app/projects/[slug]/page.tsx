import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@content/site";
import { ProjectPreview } from "@/components/project-preview";
import { Reveal } from "@/components/ui/reveal";
import { SocialIcon } from "@/components/tech-icon";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Sparkle,
} from "@/components/ui/icons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — ${site.name}`,
      description: project.summary,
      type: "article",
    },
  };
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span aria-hidden="true" className="h-px w-9 bg-bronze/70" />
      <span className="eyebrow text-muted">{children}</span>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-10 md:pt-14">
      <div className="edge">
        <Reveal>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
            All projects
          </Link>
        </Reveal>

        {/* 1 — Introduction */}
        <header className="mt-9 grid gap-8 border-b border-line pb-10 md:mt-14 md:grid-cols-[1.35fr_1fr] md:items-end md:pb-12">
          <div>
            <Reveal delay={0.04}>
              <Eyebrow>
                0{index + 1} / 0{projects.length} — Case study
              </Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="display mt-6 text-[clamp(3.2rem,7vw,5.8rem)] leading-[0.95] text-ink">
                {project.name}
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="md:pb-2">
            <p className="max-w-[36ch] text-[14px] leading-[1.7] text-muted md:ml-auto">
              {project.tagline}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 md:justify-end">
              {project.stackShort.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
            {(project.links?.repository || project.links?.live) && (
              <div className="mt-6 flex flex-wrap gap-3 md:justify-end">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 items-center gap-2 rounded-[5px] bg-ink px-4 text-[12px] font-medium text-canvas transition-colors hover:bg-ink-soft"
                  >
                    Visit live demo
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}
                {project.links.repository && (
                  <a
                    href={project.links.repository}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 items-center gap-2 rounded-[5px] border border-line-strong/60 px-4 text-[12px] font-medium text-ink transition-colors hover:border-ink"
                  >
                    <SocialIcon name="github" className="size-[14px]" />
                    Repository
                    <ArrowUpRight className="size-3.5 text-muted" />
                  </a>
                )}
              </div>
            )}
          </Reveal>
        </header>

        {/* Visual demonstration */}
        <Reveal delay={0.1} className="mt-10 md:mt-12">
          <div className="mx-auto max-w-[58rem]">
            <div className="overflow-hidden rounded-[12px] border border-white/[0.08] bg-[#141412] p-[6px] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.6)]">
              <div className="flex items-center gap-1.5 px-2.5 py-2">
                <span className="size-[5px] rounded-full bg-white/20" />
                <span className="size-[5px] rounded-full bg-white/15" />
                <span className="size-[5px] rounded-full bg-white/10" />
                <span className="ml-2 font-mono text-[8px] tracking-[0.04em] text-white/30">
                  {project.slug}.app
                </span>
                <span className="ml-auto rounded-[2px] border border-white/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-white/30">
                  Preview
                </span>
              </div>
              <div className="aspect-[16/9] overflow-hidden rounded-[7px] bg-[#0c0c0a]">
                <ProjectPreview slug={project.slug} />
              </div>
            </div>
            <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
              Interface study — illustrative preview, not a screenshot
            </p>
          </div>
        </Reveal>

        {/* 2–8 — Editorial body with sticky rail */}
        <div className="mx-auto mt-16 grid max-w-[68rem] gap-14 pb-16 md:mt-20 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20 lg:pb-24">
          <div className="min-w-0">
            {/* 2 — Problem */}
            <Reveal>
              <Eyebrow>The problem</Eyebrow>
              <p className="mt-6 font-serif text-[clamp(1.35rem,2.2vw,1.7rem)] leading-[1.45] tracking-[-0.01em] text-ink/90">
                {project.problem}
              </p>
            </Reveal>

            {/* 3 — Overview */}
            <Reveal delay={0.06} className="mt-14">
              <Eyebrow>Product overview</Eyebrow>
              <p className="mt-6 text-[15px] leading-[1.85] text-ink-soft/90">
                {project.overview}
              </p>
            </Reveal>

            {/* 4 — Architecture */}
            <Reveal delay={0.06} className="mt-16">
              <Eyebrow>Technical architecture</Eyebrow>
              <ol className="relative mt-8 space-y-0 border-t border-line">
                {project.architecture.map((step, stepIndex) => (
                  <li
                    key={step.title}
                    className="group relative grid gap-2 border-b border-line py-6 sm:grid-cols-[3.25rem_1fr] sm:gap-5"
                  >
                    <span className="pt-0.5 font-mono text-[10px] tabular-nums tracking-[0.1em] text-bronze">
                      0{stepIndex + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.3rem] leading-tight tracking-[-0.01em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-[58ch] text-[13.5px] leading-[1.75] text-muted">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* 6 — Engineering decisions */}
            <Reveal delay={0.06} className="mt-16">
              <Eyebrow>Key engineering decisions</Eyebrow>
              <ol className="mt-8 space-y-0 border-t border-line">
                {project.decisions.map((decision, decisionIndex) => (
                  <li
                    key={decision.slice(0, 32)}
                    className="flex gap-6 border-b border-line py-5"
                  >
                    <span className="pt-0.5 font-mono text-[9px] tabular-nums tracking-[0.08em] text-bronze">
                      D{decisionIndex + 1}
                    </span>
                    <p className="text-[13.5px] leading-[1.75] text-ink-soft/90">
                      {decision}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* 7 — Challenges & solutions */}
            <Reveal delay={0.06} className="mt-16">
              <Eyebrow>Challenges &amp; solutions</Eyebrow>
              <div className="mt-8 space-y-0 border-t border-line">
                {project.challenges.map((item) => (
                  <div
                    key={item.challenge.slice(0, 32)}
                    className="grid gap-3 border-b border-line py-7 md:grid-cols-2 md:gap-10"
                  >
                    <div>
                      <p className="eyebrow text-[8.5px] text-bronze">
                        Challenge
                      </p>
                      <p className="mt-3 font-serif text-[1.15rem] leading-[1.45] tracking-[-0.01em] text-ink/90">
                        {item.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="eyebrow text-[8.5px] text-muted">
                        Response
                      </p>
                      <p className="mt-3 text-[13.5px] leading-[1.75] text-muted">
                        {item.response}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Design notes */}
            <Reveal delay={0.06} className="mt-16">
              <Eyebrow>Design notes</Eyebrow>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {project.notes.map((note) => (
                  <li
                    key={note}
                    className="border-t border-line pt-4 text-[12.5px] leading-[1.7] text-muted"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Rail: 5 — Technologies · 9 — Links */}
          <aside className="lg:pt-1">
            <div className="lg:sticky lg:top-28">
              <Reveal delay={0.08}>
                <div className="border-t border-line pt-5">
                  <h2 className="eyebrow text-[9px] text-muted/70">
                    Technologies
                  </h2>
                  <ul className="mt-3.5 space-y-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="text-[12.5px] leading-snug text-ink-soft/80"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-line pt-5">
                  <h2 className="eyebrow text-[9px] text-muted/70">Focus</h2>
                  <p className="mt-3.5 text-[12.5px] leading-[1.7] text-ink-soft/80">
                    {project.slug === "datalens" &&
                      "Real statistics over real data - and an AI layer that can only cite what the engine computed."}
                    {project.slug === "locally" &&
                      "Local inference, agentic tooling, and the safety boundary around both."}
                    {project.slug === "codeline" &&
                      "Secure execution of untrusted code — and feedback fast enough to think with."}
                    {project.slug === "job-hunter" &&
                      "Pipelines that collect and rank, so the human only has to decide."}
                    {project.slug === "relay" &&
                      "Durable execution you can watch — and a tenant boundary you can prove."}
                  </p>
                </div>

                {(project.links?.repository || project.links?.live) && (
                  <div className="mt-8 border-t border-line pt-5">
                    <h2 className="eyebrow text-[9px] text-muted/70">Links</h2>
                    <ul className="mt-3.5 space-y-2.5">
                      {project.links.live && (
                        <li>
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="group inline-flex items-center gap-2 text-[12.5px] text-ink transition-colors hover:text-bronze"
                          >
                            Visit project
                            <ArrowUpRight className="size-3 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        </li>
                      )}
                      {project.links.repository && (
                        <li>
                          <a
                            href={project.links.repository}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="group inline-flex items-center gap-2 text-[12.5px] text-ink transition-colors hover:text-bronze"
                          >
                            <SocialIcon name="github" className="size-[13px]" />
                            Repository
                            <ArrowUpRight className="size-3 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </Reveal>
            </div>
          </aside>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="edge">
          <Link
            href={`/projects/${next.slug}`}
            className="group flex items-center justify-between gap-6 py-10 md:py-14"
          >
            <div>
              <p className="eyebrow flex items-center gap-2 text-[9px] text-muted">
                <Sparkle className="size-3 text-bronze" />
                Next project
              </p>
              <p className="display mt-3 text-[clamp(2rem,4vw,3.2rem)] text-ink transition-colors duration-500 group-hover:text-bronze">
                {next.name}
              </p>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong/50 text-ink/70 transition-all duration-500 group-hover:border-transparent group-hover:bg-ink group-hover:text-canvas">
              <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
