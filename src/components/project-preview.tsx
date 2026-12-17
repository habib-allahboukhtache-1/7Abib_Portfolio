import type { Project } from "@content/site";

/**
 * Hand-built miniature product interfaces used as project previews.
 * They are intentionally illustrative, not screenshots.
 */
export function ProjectPreview({ slug }: { slug: Project["slug"] }) {
  void slug;
  return <LocallyPreview />;
}

function Dot({ className }: { className?: string }) {
  return <span className={`inline-block rounded-full ${className}`} />;
}


function LocallyPreview() {
  return (
    <div className="h-full w-full bg-[#121118] font-sans text-[#eae8f2]">
      <div className="flex h-full">
        <aside className="flex w-[27%] min-w-[74px] flex-col border-r border-white/[0.07] bg-[#0e0d13] px-2.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="grid size-[13px] place-items-center rounded-[3px] bg-[#8b7cf6]">
              <span className="size-[5px] rounded-[1px] bg-white/90" />
            </span>
            <span className="text-[8px] font-medium tracking-[-0.01em]">
              Locally
            </span>
          </div>

          <div className="mt-4 space-y-0.5">
            {["Chat", "Models", "Files", "Prompts"].map((item, index) => (
              <div
                key={item}
                className={`flex items-center gap-1.5 rounded-[3px] px-1.5 py-[4.5px] ${
                  index === 0
                    ? "bg-white/[0.08] text-white"
                    : "text-white/40"
                }`}
              >
                <span className="size-[3px] rounded-full bg-current opacity-70" />
                <span className="text-[6.5px] leading-none">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto space-y-2 border-t border-white/[0.06] pt-2">
            <div className="flex items-center gap-1.5">
              <span className="size-3 rounded-full bg-[#8b7cf6]/25 ring-1 ring-[#8b7cf6]/40" />
              <div className="space-y-1">
                <div className="h-[2px] w-9 rounded-full bg-white/20" />
                <div className="h-[2px] w-6 rounded-full bg-white/10" />
              </div>
            </div>
            <div className="flex items-center gap-1 text-[5.5px] text-white/30">
              <Dot className="size-[3px] bg-[#8ec5a3]" />
              on device
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-[26px] shrink-0 items-center justify-between border-b border-white/[0.07] px-3">
            <span className="text-[6.5px] text-white/55">New session</span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-1.5 py-[2px] font-mono text-[5px] text-white/45">
              llama 3.1 · local
            </span>
          </header>

          <div className="flex-1 space-y-2 px-3 py-2.5">
            <div className="ml-auto w-fit max-w-[84%] rounded-[4px] rounded-tr-[1px] bg-[#8b7cf6]/20 px-2 py-1.5 text-[6.5px] leading-[1.45] text-white/85">
              Summarise the architecture of this repo.
            </div>

            <div className="max-w-[94%] space-y-1.5">
              <div className="flex items-center gap-1">
                <span className="size-[3px] rounded-full bg-[#8b7cf6]" />
                <span className="text-[5.5px] font-medium text-[#b3aaf9]">
                  Locally
                </span>
              </div>
              <p className="text-[6.5px] leading-[1.55] text-white/50">
                Three layers: a local runtime, a thin API boundary, and the
                React workspace you are looking at.
              </p>
              <div className="rounded-[3px] border border-white/[0.07] bg-black/35 px-2 py-1.5 font-mono text-[5.5px] leading-[1.8]">
                <span className="text-[#b3aaf9]">const</span>{" "}
                <span className="text-white/70">runtime</span>{" "}
                <span className="text-white/40">=</span>{" "}
                <span className="text-[#8ec5a3]">await</span>{" "}
                <span className="text-white/70">local</span>
                <span className="text-white/40">.</span>
                <span className="text-[#9bb8f5]">load</span>
                <span className="text-white/40">();</span>
              </div>
            </div>
          </div>

          <div className="mx-2.5 mb-2.5 flex h-[26px] shrink-0 items-center justify-between rounded-[3px] border border-white/10 bg-white/[0.03] pl-2 pr-1.5">
            <span className="text-[6px] text-white/25">
              Ask about your codebase…
            </span>
            <span className="grid size-[15px] place-items-center rounded-[2px] bg-[#8b7cf6]">
              <svg
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                className="size-[7px] text-white/90"
                aria-hidden="true"
              >
                <path d="M6 9.5v-7M3 5.5 6 2.5l3 3" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

