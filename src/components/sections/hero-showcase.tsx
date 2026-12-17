"use client";

import Link from "next/link";
import { useRef, type PointerEvent } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { EASE } from "@/components/ui/reveal";
import { ArrowUpRight } from "@/components/ui/icons";

/**
 * Art-directed software product showcase for the Hero section.
 * Features Locally as the centerpiece, CodeLine as a secondary layered
 * interface, and a subtle local-runtime terminal window.
 */
export function HeroShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  const centerY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const terminalY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce) return;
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
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#141411] px-5 py-10 sm:px-8 sm:py-12 xl:px-10 xl:py-14"
    >
      {/* Atmospheric backdrop: subtle dot-grid + restrained warm bronze wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgb(245 242 235 / 0.14) 0.7px, transparent 0.7px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#a18a68]/[0.11] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-12 h-[340px] w-[340px] rounded-full bg-[#8b7cf6]/[0.07] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="sheen pointer-events-none absolute inset-0 opacity-80"
      />

      {/* Soft left edge blend on wide screens into the warm ivory canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-canvas/25 to-transparent xl:block"
      />

      {/* Editorial stage header */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
        className="absolute inset-x-5 top-4 z-20 flex items-center justify-between sm:inset-x-8 xl:inset-x-10 xl:top-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 rounded-full bg-bronze" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#f5f2eb]/55">
            Selected builds
          </span>
        </div>
        <span className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-[#f5f2eb]/35 sm:inline">
          Locally · CodeLine
        </span>
      </motion.div>

      {/* Layered composition */}
      <div className="relative z-10 mt-4 w-full max-w-[660px] pb-12 sm:pb-16 xl:mt-6 xl:pb-14">
        {/* Layer 1 (Background top-left): Subtle local runtime terminal */}
        <motion.div
          style={reduce ? undefined : { y: terminalY }}
          initial={reduce ? undefined : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.3, ease: EASE }}
          className="mb-3 hidden w-[290px] overflow-hidden rounded-[10px] border border-white/[0.08] bg-[#0e0e0c]/95 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md sm:block xl:absolute xl:-left-4 xl:-top-10 xl:mb-0"
        >
          <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-white/20" />
              <span className="size-1.5 rounded-full bg-white/15" />
              <span className="size-1.5 rounded-full bg-white/10" />
            </div>
            <span className="font-mono text-[8.5px] tracking-[0.06em] text-white/35">
              local-runtime — zsh
            </span>
          </div>
          <div className="space-y-1 px-3.5 py-2.5 font-mono text-[10px] leading-[1.6]">
            <div className="text-white/75">
              <span className="text-bronze">$</span> locally serve --model
              llama3.1
            </div>
            <div className="flex items-center gap-1.5 text-[#8ec5a3]/85">
              <span>✓</span>
              <span>runtime ready · 127.0.0.1:11434</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/45">
              <span className="text-bronze/80">›</span>
              <span>workspace indexed · on-device</span>
            </div>
          </div>
        </motion.div>

        {/* Layer 2 (Centerpiece): Locally */}
        <motion.div
          style={reduce ? undefined : { y: centerY }}
          initial={reduce ? undefined : { opacity: 0, y: 26, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.42, ease: EASE }}
          className="relative xl:ml-8 xl:mr-4 xl:mt-10"
        >
          <Link
            href="/projects/locally"
            aria-label="Explore Locally — a local-first AI environment for developers"
            className="group/win relative block overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#121118] shadow-[0_44px_100px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(161,138,104,0.14)] transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-bronze/45"
          >
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0d0c12] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-white/20" />
                <span className="size-2 rounded-full bg-white/15" />
                <span className="size-2 rounded-full bg-white/10" />
                <span className="ml-2.5 font-mono text-[10px] tracking-[0.04em] text-white/45">
                  locally.app
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9px] text-white/55 sm:inline-flex">
                  <span className="size-1.5 rounded-full bg-[#8ec5a3]" />
                  llama 3.1 · local
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-bronze-soft opacity-0 transition-opacity duration-300 group-hover/win:opacity-100">
                  Case study
                  <ArrowUpRight className="size-3" />
                </span>
              </div>
            </div>

            {/* Locally workspace body */}
            <div className="grid min-h-[260px] grid-cols-[120px_minmax(0,1fr)] sm:min-h-[300px] sm:grid-cols-[148px_minmax(0,1fr)]">
              {/* Sidebar */}
              <aside className="flex flex-col border-r border-white/[0.07] bg-[#0e0d13] p-3.5">
                <div className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-[5px] bg-[#8b7cf6]">
                    <span className="size-2 rounded-[1.5px] bg-white/90" />
                  </span>
                  <span className="text-[12px] font-medium tracking-[-0.01em] text-[#eae8f2]">
                    Locally
                  </span>
                </div>

                <div className="mt-5 space-y-1">
                  {["Chat", "Models", "Files", "Prompts"].map((item, idx) => (
                    <div
                      key={item}
                      className={`flex items-center gap-2 rounded-[5px] px-2 py-1.5 text-[11px] ${
                        idx === 0
                          ? "bg-white/[0.08] text-white"
                          : "text-white/40"
                      }`}
                    >
                      <span className="size-1 rounded-full bg-current opacity-70" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto border-t border-white/[0.06] pt-3">
                  <div className="flex items-center gap-1.5 font-mono text-[9.5px] text-white/45">
                    <span className="size-1.5 rounded-full bg-[#8ec5a3]" />
                    on device
                  </div>
                </div>
              </aside>

              {/* Main chat / workspace */}
              <div className="flex min-w-0 flex-col justify-between bg-[#121118]">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
                  <span className="text-[11px] text-white/60">
                    New session
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
                    Context · repo
                  </span>
                </div>

                <div className="flex-1 space-y-3.5 p-4 sm:p-5">
                  <div className="ml-auto w-fit max-w-[85%] rounded-[8px] rounded-tr-[2px] bg-[#8b7cf6]/20 px-3 py-2 text-[11.5px] leading-[1.45] text-white/90">
                    Summarise the architecture of this repo.
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-[#8b7cf6]" />
                      <span className="text-[10.5px] font-medium text-[#b3aaf9]">
                        Locally
                      </span>
                    </div>
                    <p className="max-w-[42ch] text-[11.5px] leading-[1.6] text-white/60">
                      Three layers: a local runtime, a thin API boundary, and
                      the React workspace you are looking at.
                    </p>
                    <div className="rounded-[6px] border border-white/[0.08] bg-black/40 px-3 py-2.5 font-mono text-[10.5px] leading-[1.7]">
                      <span className="text-[#b3aaf9]">const</span>{" "}
                      <span className="text-white/80">runtime</span>{" "}
                      <span className="text-white/45">=</span>{" "}
                      <span className="text-[#8ec5a3]">await</span>{" "}
                      <span className="text-white/80">local</span>
                      <span className="text-white/45">.</span>
                      <span className="text-[#9bb8f5]">load</span>
                      <span className="text-white/45">();</span>
                    </div>
                  </div>
                </div>

                <div className="mx-4 mb-4 flex items-center justify-between rounded-[6px] border border-white/10 bg-white/[0.03] px-3 py-2">
                  <span className="text-[11px] text-white/30">
                    Ask about your codebase…
                  </span>
                  <span className="grid size-6 place-items-center rounded-[4px] bg-[#8b7cf6]">
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="size-3 text-white"
                      aria-hidden="true"
                    >
                      <path d="M6 9.5v-7M3 5.5 6 2.5l3 3" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Layer 3 (Foreground bottom-right): CodeLine secondary interface */}
        <motion.div
          style={reduce ? undefined : { y: secondaryY }}
          initial={reduce ? undefined : { opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, delay: 0.58, ease: EASE }}
          className="relative z-20 ml-auto mt-4 w-full max-w-[340px] sm:-mt-12 sm:mr-0 xl:-mr-2"
        >
          <Link
            href="/projects/codeline"
            aria-label="Explore CodeLine — a modern coding platform with an online judge"
            className="group/code block overflow-hidden rounded-[12px] border border-white/[0.14] bg-[#0e1116]/95 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.92),0_0_0_1px_rgba(161,138,104,0.18)] backdrop-blur-md transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 hover:border-bronze/55"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#ff5f57]/80" />
                <span className="size-1.5 rounded-full bg-[#febc2e]/80" />
                <span className="size-1.5 rounded-full bg-[#28c840]/80" />
                <span className="ml-1.5 font-mono text-[9px] text-white/45">
                  codeline.app / two-sum
                </span>
              </div>
              <span className="flex items-center gap-1 rounded-[3px] bg-[#28c840]/10 px-2 py-0.5 font-mono text-[8.5px] font-medium text-[#71e08a]">
                <span className="size-1 rounded-full bg-[#71e08a]" />
                Accepted
              </span>
            </div>

            {/* Editor + Judge strip */}
            <div className="grid grid-cols-[1fr_112px]">
              <div className="bg-[#0b0e13] px-3 py-2.5 font-mono text-[9.5px] leading-[1.65]">
                <div className="mb-1 flex items-center justify-between border-b border-white/[0.06] pb-1 text-[8.5px] text-white/55">
                  <span>solution.py</span>
                  <span className="text-[#9cc0ff]/80">Run ⌘↵</span>
                </div>
                <pre className="overflow-hidden">
                  <code>
                    <span className="text-[#c792ea]">def</span>{" "}
                    <span className="text-[#82aaff]">two_sum</span>
                    <span className="text-white/45">(nums, target):</span>
                    {"\n"}
                    {"  "}
                    <span className="text-white/75">seen</span>
                    <span className="text-white/45"> = {"{}"}</span>
                    {"\n"}
                    {"  "}
                    <span className="text-[#c792ea]">for</span>{" "}
                    <span className="text-white/75">i, n</span>{" "}
                    <span className="text-[#c792ea]">in</span>{" "}
                    <span className="text-[#82aaff]">enumerate</span>
                    <span className="text-white/45">(nums):</span>
                    {"\n"}
                    {"    "}
                    <span className="text-[#c792ea]">if</span>{" "}
                    <span className="text-white/75">target - n</span>{" "}
                    <span className="text-[#c792ea]">in</span>{" "}
                    <span className="text-white/75">seen:</span>
                    {"\n"}
                    {"      "}
                    <span className="text-[#c792ea]">return</span>{" "}
                    <span className="text-white/45">[</span>
                    <span className="text-white/75">seen[target-n]</span>
                    <span className="text-white/45">, i]</span>
                  </code>
                </pre>
              </div>

              <div className="flex flex-col justify-between border-l border-white/[0.07] bg-[#11151b] p-2.5 font-mono text-[8.5px]">
                <div className="space-y-1.5">
                  <div className="uppercase tracking-[0.14em] text-white/35">
                    Judge
                  </div>
                  <div className="flex items-center justify-between text-white/60">
                    <span>Case 01</span>
                    <span className="size-1.5 rounded-full bg-[#71e08a]" />
                  </div>
                  <div className="flex items-center justify-between text-white/60">
                    <span>Case 02</span>
                    <span className="size-1.5 rounded-full bg-[#71e08a]" />
                  </div>
                  <div className="flex items-center justify-between text-white/60">
                    <span>Case 03</span>
                    <span className="size-1.5 rounded-full bg-[#71e08a]" />
                  </div>
                </div>
                <div className="border-t border-white/[0.06] pt-1.5 text-[8px] text-white/40">
                  <div className="flex justify-between">
                    <span>time</span>
                    <span className="text-white/70">0.08 s</span>
                  </div>
                  <div className="flex justify-between">
                    <span>mem</span>
                    <span className="text-white/70">14.2 mb</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
