import type { Project } from "@content/site";

/**
 * Hand-built miniature product interfaces used as project previews.
 * They are intentionally illustrative, not screenshots.
 */
export function ProjectPreview({ slug }: { slug: Project["slug"] }) {
  if (slug === "datalens") return <DataLensPreview />;
  if (slug === "locally") return <LocallyPreview />;
  if (slug === "codeline") return <CodeLinePreview />;
  if (slug === "relay") return <RelayPreview />;
  return <JobHunterPreview />;
}

/* ------------------------------------------------------------------ */
/*  DataLens - grounded AI data assistant                              */
/* ------------------------------------------------------------------ */

function DataLensPreview() {
  const nav = ["Overview", "Datasets", "Analysis", "Cleaning", "ML Lab", "AI Assistant"];
  return (
    <div className="flex h-full w-full bg-[#faf9f7] font-sans text-[#1c2333]">
      <aside className="flex w-[26%] min-w-[72px] flex-col bg-[#1c2333] px-2 py-2.5">
        <div className="flex items-center gap-1">
          <span className="grid size-[12px] place-items-center rounded-[3px] bg-[#7c74f5]">
            <span className="size-[4px] rounded-[1px] bg-white" />
          </span>
          <span className="text-[6.6px] font-semibold tracking-[-0.01em] text-white">DataLens</span>
        </div>
        <div className="mt-3.5 space-y-[3px]">
          {nav.map((item, index) => (
            <div
              key={item}
              className={`rounded-[2px] px-1.5 py-[3px] text-[5px] ${
                index === nav.length - 1 ? "bg-white/10 text-white" : "text-white/45"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-1 px-1 text-[4px] text-white/35">
          <span className="size-[3px] rounded-full bg-[#3ecf8e]" />
          API online
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[6.5px] font-semibold">AI Assistant</span>
          <span className="rounded-[2px] border border-[#e2ded6] bg-white px-1.5 py-[2px] text-[4.4px] text-[#52627a]">
            Ollama · qwen3:8b
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1 rounded-[2px] border border-[#e2ded6] bg-white px-1.5 py-[3px] text-[4.5px] text-[#52627a]">
          <span className="text-[#7c74f5]">◫</span>
          Working with: <span className="font-medium text-[#1c2333]">demo-churn.csv</span>
        </div>

        <div className="mt-2 space-y-1.5">
          <div className="ml-auto max-w-[78%] rounded-[3px] bg-[#ecebfa] px-1.5 py-[3px] text-[4.7px] text-[#2b2a45]">
            Which columns have missing values? Recommend cleaning.
          </div>

          <div className="flex items-center gap-1 rounded-[2px] border border-[#e2ded6] bg-white px-1.5 py-[3px] text-[4.4px]">
            <span className="text-[#3ecf8e]">✓</span>
            <span className="font-medium text-[#1c2333]">get_data_quality_report</span>
            <span className="ml-auto rounded-[2px] bg-[#f1efe9] px-1 py-[0.5px] font-mono text-[3.8px] text-[#52627a]">
              done
            </span>
          </div>

          <div className="text-[4.7px] leading-[1.5] text-[#3a4356]">
            usage_gb and satisfaction have missing cells. Suggested cleaning:
          </div>

          <div className="rounded-[3px] border border-[#cfcaf7] bg-[#f6f5ff] p-1.5">
            <div className="flex items-center gap-1 text-[4px] uppercase tracking-[0.08em] text-[#7c74f5]">
              ✦ Suggested cleaning
            </div>
            <div className="mt-0.5 text-[5px] font-semibold text-[#1c2333]">Missing values</div>
            <div className="mt-0.5 text-[4.3px] text-[#52627a]">
              Affected columns: <span className="font-mono">usage_gb</span>{" "}
              <span className="font-mono">satisfaction</span>
            </div>
            <div className="mt-1 rounded-[2px] border border-[#e2ded6] bg-white px-1 py-[2.5px] font-mono text-[4px] text-[#3a4356]">
              fill_missing · strategy=median
            </div>
            <div className="mt-1 flex items-center gap-1">
              <span className="rounded-[2px] bg-[#7c74f5] px-1.5 py-[2px] text-[4.1px] font-medium text-white">
                Review in Cleaning Studio →
              </span>
              <span className="rounded-[2px] border border-[#e2ded6] bg-white px-1.5 py-[2px] text-[4.1px] text-[#52627a]">
                Reject
              </span>
            </div>
          </div>
        </div>

        <div className="mt-auto flex items-center gap-1 rounded-[2px] border border-[#e2ded6] bg-white px-1.5 py-[3.5px] text-[4.4px] text-[#9aa2b1]">
          Ask about this dataset…
          <span className="ml-auto rounded-[2px] bg-[#7c74f5] px-1.5 py-[2px] text-[4.1px] text-white">
            Send
          </span>
        </div>
      </div>
    </div>
  );
}

function Dot({ className }: { className?: string }) {
  return <span className={`inline-block rounded-full ${className}`} />;
}

/* ------------------------------------------------------------------ */
/*  Locally — local-first AI workspace                                 */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/*  CodeLine — editor + judge                                          */
/* ------------------------------------------------------------------ */

function CodeLinePreview() {
  return (
    <div className="h-full w-full bg-[#0e1116] font-sans text-[#dfe4ec]">
      <div className="flex h-full flex-col">
        <header className="flex h-[24px] shrink-0 items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.02] px-2.5">
          <Dot className="size-[4px] bg-[#ff5f57]/80" />
          <Dot className="size-[4px] bg-[#febc2e]/80" />
          <Dot className="size-[4px] bg-[#28c840]/80" />
          <span className="ml-2 font-mono text-[5.5px] text-white/35">
            codeline.app / problems / two-sum
          </span>
          <span className="ml-auto rounded-[2px] bg-[#78a9ff]/15 px-1.5 py-[2px] font-mono text-[5px] text-[#9cc0ff]">
            Run ⌘↵
          </span>
        </header>

        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-[18px] shrink-0 items-center border-b border-white/[0.06]">
              <span className="flex h-full items-center border-r border-white/[0.06] border-t border-t-[#78a9ff] bg-white/[0.03] px-2 font-mono text-[5.5px] text-white/70">
                solution.py
              </span>
              <span className="px-2 font-mono text-[5.5px] text-white/25">
                test_cases.py
              </span>
            </div>

            <div className="flex min-h-0 flex-1 gap-2 bg-[#0b0e13] px-2 py-1.5 font-mono text-[5.6px] leading-[1.75]">
              <div className="flex flex-col items-end text-white/20 select-none">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>
              <pre className="overflow-hidden">
                <code>
                  <span className="text-[#c792ea]">def</span>{" "}
                  <span className="text-[#82aaff]">two_sum</span>
                  <span className="text-white/45">(nums, target):</span>
                  {"\n"}
                  {"    "}
                  <span className="text-white/70">seen</span>
                  <span className="text-white/45"> = {"{}"}</span>
                  {"\n"}
                  {"    "}
                  <span className="text-[#c792ea]">for</span>{" "}
                  <span className="text-white/70">i, n</span>{" "}
                  <span className="text-[#c792ea]">in</span>{" "}
                  <span className="text-[#82aaff]">enumerate</span>
                  <span className="text-white/45">(nums):</span>
                  {"\n"}
                  {"        "}
                  <span className="text-[#c792ea]">if</span>{" "}
                  <span className="text-white/70">target - n</span>{" "}
                  <span className="text-[#c792ea]">in</span>{" "}
                  <span className="text-white/70">seen:</span>
                  {"\n"}
                  {"            "}
                  <span className="text-[#c792ea]">return</span>{" "}
                  <span className="text-white/45">[</span>
                  <span className="text-white/70">seen[target - n]</span>
                  <span className="text-white/45">, i]</span>
                  {"\n"}
                  {"        "}
                  <span className="text-white/70">seen[n]</span>
                  <span className="text-white/45"> = i</span>
                </code>
              </pre>
            </div>
          </div>

          <aside className="w-[36%] min-w-[106px] shrink-0 border-l border-white/[0.07] bg-[#11151b] p-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[5.5px] uppercase tracking-[0.14em] text-white/35">
                Tests
              </span>
              <span className="flex items-center gap-1 rounded-[2px] bg-[#28c840]/10 px-1.5 py-[2px] text-[5px] font-medium text-[#71e08a]">
                <Dot className="size-[3px] bg-[#71e08a]" />
                Accepted
              </span>
            </div>

            <div className="mt-2 space-y-1">
              {[
                ["01", "two_sum([2,7,11], 9)", "pass"],
                ["02", "two_sum([3,3], 6)", "pass"],
                ["03", "two_sum([1,4,6], 8)", "pass"],
              ].map(([num, label, state]) => (
                <div
                  key={num}
                  className="flex items-center gap-1 rounded-[2px] border border-white/[0.06] bg-white/[0.02] px-1.5 py-[3.5px]"
                >
                  <span className="font-mono text-[4.5px] text-white/25">
                    {num}
                  </span>
                  <span className="truncate font-mono text-[4.8px] text-white/45">
                    {label}
                  </span>
                  <span className="ml-auto size-[3px] shrink-0 rounded-full bg-[#71e08a]" />
                  <span className="sr-only">{state}</span>
                </div>
              ))}
            </div>

            <div className="mt-2 border-t border-white/[0.06] pt-1.5">
              <div className="flex justify-between font-mono text-[4.8px] text-white/30">
                <span>runtime</span>
                <span className="text-white/55">0.08 s</span>
              </div>
              <div className="mt-1 flex justify-between font-mono text-[4.8px] text-white/30">
                <span>memory</span>
                <span className="text-white/55">14.2 mb</span>
              </div>
              <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full w-[82%] rounded-full bg-[#78a9ff]/60" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Job Hunter — search + application tracker                          */
/* ------------------------------------------------------------------ */

function JobHunterPreview() {
  const jobs = [
    { company: "Arcadia", role: "Frontend Engineer", place: "Remote", tone: "bg-[#d8b273]" },
    { company: "Northline", role: "Product Engineer", place: "Algiers", tone: "bg-[#9bb8f5]" },
    { company: "Forma", role: "AI Engineer", place: "Hybrid", tone: "bg-[#8ec5a3]" },
  ];

  return (
    <div className="h-full w-full bg-[#141310] font-sans text-[#efe9dd]">
      <div className="flex h-full">
        <aside className="flex w-[23%] min-w-[62px] flex-col border-r border-white/[0.07] bg-[#100f0c] px-2 py-2.5">
          <div className="flex items-center gap-1">
            <span className="grid size-[12px] place-items-center rounded-[2px] bg-[#d8b273] text-[6px] font-bold text-[#2a2110]">
              J
            </span>
            <span className="text-[7px] font-medium">Job Hunter</span>
          </div>

          <div className="mt-3.5 space-y-[3px]">
            {["Discover", "Saved", "Applied", "Interviews"].map((item, i) => (
              <div
                key={item}
                className={`flex items-center justify-between rounded-[2px] px-1 py-[3.5px] ${
                  i === 0 ? "bg-white/[0.07] text-white/85" : "text-white/35"
                }`}
              >
                <span className="text-[5.5px]">{item}</span>
                {i === 2 && (
                  <span className="rounded-full bg-[#d8b273]/20 px-1 text-[4.5px] text-[#e0c188]">
                    4
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="text-[4.5px] uppercase tracking-[0.14em] text-white/25">
              Filters
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {["Remote", "Full-time", "Junior"].map((filter, i) => (
                <span
                  key={filter}
                  className={`rounded-full border px-1 py-[1.5px] text-[4.5px] ${
                    i === 0
                      ? "border-[#d8b273]/40 bg-[#d8b273]/10 text-[#e0c188]"
                      : "border-white/10 text-white/35"
                  }`}
                >
                  {filter}
                </span>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[26px] shrink-0 items-center gap-2 border-b border-white/[0.07] px-2.5">
            <span className="flex h-[15px] flex-1 items-center gap-1 rounded-[2px] border border-white/[0.08] bg-white/[0.03] px-1.5 text-[5px] text-white/25">
              <svg
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                className="size-[6px]"
                aria-hidden="true"
              >
                <circle cx="5" cy="5" r="3.2" />
                <path d="m7.4 7.4 2.4 2.4" />
              </svg>
              Search roles, teams, places…
            </span>
            <span className="rounded-[2px] bg-[#d8b273] px-1.5 py-[2.5px] text-[4.8px] font-medium text-[#241b0c]">
              Search
            </span>
          </div>

          <div className="flex items-center justify-between px-2.5 pt-2">
            <span className="text-[5.5px] text-white/40">
              3 roles · updated today
            </span>
            <span className="text-[4.5px] text-white/25">Newest</span>
          </div>

          <div className="mt-1.5 flex-1 space-y-[5px] px-2.5 pb-2">
            {jobs.map((job) => (
              <div
                key={job.company}
                className="flex items-center gap-1.5 rounded-[3px] border border-white/[0.07] bg-white/[0.025] px-1.5 py-[5.5px]"
              >
                <span className={`size-[13px] shrink-0 rounded-[3px] ${job.tone} opacity-80`} />
                <div className="min-w-0 leading-tight">
                  <div className="truncate text-[6px] text-white/80">{job.role}</div>
                  <div className="mt-[1px] text-[4.8px] text-white/35">
                    {job.company} · {job.place}
                  </div>
                </div>
                <span className="ml-auto shrink-0 rounded-[2px] border border-white/10 px-1 py-[1.5px] text-[4.3px] text-white/35">
                  Save
                </span>
                <span className="shrink-0 rounded-[2px] bg-[#d8b273]/15 px-1 py-[1.5px] text-[4.3px] text-[#e0c188]">
                  Apply
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Relay — task processing operations console                         */
/* ------------------------------------------------------------------ */

function RelayPreview() {
  const queues = [
    { name: "email", meta: "3 queued · 1 running", tone: "bg-[#45d69b]" },
    { name: "reports", meta: "0 queued · 12 completed", tone: "bg-[#7dd3fc]" },
    { name: "imports", meta: "1 retry wait", tone: "bg-[#fbbf24]" },
  ];
  const metrics = [
    { label: "Total jobs", value: "128" },
    { label: "Running", value: "2" },
    { label: "Dead letters", value: "0" },
  ];

  return (
    <div className="h-full w-full bg-[#0a1210] font-sans text-[#e6f2ec]">
      <div className="flex h-full">
        <aside className="flex w-[23%] min-w-[62px] flex-col border-r border-white/[0.07] bg-[#0d1713] px-2 py-2.5">
          <div className="flex items-center gap-1">
            <span className="grid size-[12px] place-items-center rounded-[2px] bg-[#45d69b] text-[6px] font-bold text-[#0b1f16]">
              R
            </span>
            <span className="text-[7px] font-medium">Relay</span>
          </div>

          <div className="mt-3.5 space-y-[3px]">
            {["Overview", "Queues", "Jobs", "Workers", "Schedules"].map((item, i) => (
              <div
                key={item}
                className={`flex items-center justify-between rounded-[2px] px-1 py-[3.5px] ${
                  i === 1 ? "bg-[#45d69b]/15 text-white/90" : "text-white/35"
                }`}
              >
                <span className="text-[5.5px]">{item}</span>
                {i === 2 && (
                  <span className="rounded-full bg-[#45d69b]/20 px-1 text-[4.5px] text-[#7be3b6]">
                    3
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-[3px] border border-white/[0.07] bg-white/[0.03] px-1.5 py-1.5">
            <div className="text-[4.5px] uppercase tracking-[0.14em] text-white/25">
              Workspace
            </div>
            <div className="mt-[2px] truncate text-[5.5px] text-white/70">my-team</div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-[26px] shrink-0 items-center justify-between border-b border-white/[0.07] px-2.5">
            <span className="text-[6px] font-medium text-white/80">Operations overview</span>
            <span className="flex items-center gap-1 text-[4.8px] text-white/35">
              <span className="inline-block size-[4px] rounded-full bg-[#45d69b]" />
              Live
            </span>
          </div>

          <div className="mt-1.5 grid grid-cols-3 gap-[5px] px-2.5">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[3px] border border-white/[0.07] bg-white/[0.025] px-1.5 py-[5px]"
              >
                <div className="text-[4.3px] uppercase tracking-[0.12em] text-white/30">
                  {metric.label}
                </div>
                <div className="mt-[2px] text-[8px] font-semibold text-white/90">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between px-2.5 pt-2">
            <span className="text-[5.5px] text-white/40">Queues</span>
            <span className="text-[4.5px] text-white/25">View all</span>
          </div>

          <div className="mt-1.5 flex-1 space-y-[5px] px-2.5 pb-2">
            {queues.map((queue) => (
              <div
                key={queue.name}
                className="flex items-center gap-1.5 rounded-[3px] border border-white/[0.07] bg-white/[0.025] px-1.5 py-[5.5px]"
              >
                <span className={`size-[13px] shrink-0 rounded-[3px] ${queue.tone} opacity-80`} />
                <div className="min-w-0 leading-tight">
                  <div className="truncate font-mono text-[6px] text-white/80">{queue.name}</div>
                  <div className="mt-[1px] text-[4.8px] text-white/35">{queue.meta}</div>
                </div>
                <span className="ml-auto shrink-0 rounded-[2px] bg-[#45d69b]/15 px-1 py-[1.5px] text-[4.3px] text-[#7be3b6]">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
