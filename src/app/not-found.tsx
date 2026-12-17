import Link from "next/link";
import { SectionLabel } from "@/components/ui/section-label";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <div className="edge flex min-h-[72svh] flex-col justify-center py-24">
      <SectionLabel>Error 404</SectionLabel>
      <h1 className="display mt-7 text-[clamp(3rem,8.5vw,6.5rem)] leading-[0.96] text-ink">
        This page
        <br />
        <span className="italic">went missing.</span>
      </h1>
      <p className="mt-7 max-w-[38ch] text-[14px] leading-[1.7] text-muted">
        The link may be out of date, or the page may have moved. The work is
        still where you left it.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-7">
        <Link
          href="/"
          className="group inline-flex h-11 items-center gap-3 rounded-[5px] bg-ink px-5 text-[12.5px] font-medium text-canvas transition-colors hover:bg-ink-soft"
        >
          <ArrowLeft className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
          Back home
        </Link>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-[12.5px] text-ink transition-colors hover:text-bronze"
        >
          <span className="link-line">See the projects</span>
          <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
