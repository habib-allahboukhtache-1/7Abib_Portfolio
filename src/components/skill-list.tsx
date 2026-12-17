import { skillGroups } from "@content/site";
import { TechIcon } from "@/components/tech-icon";
import { cn } from "@/lib/utils";

/**
 * Skills organised by where they sit in the work. Every row shares
 * one fixed icon tile, so category labels, icons, and names align
 * on a single baseline grid regardless of each glyph's natural
 * weight. Only technologies with a recognisable icon are listed.
 */
export function SkillList({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid gap-x-10 gap-y-11 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-8",
        className,
      )}
    >
      {skillGroups.map((group, groupIndex) => (
        <div key={group.label}>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="eyebrow text-muted">{group.label}</h3>
            <span className="font-mono text-[9px] tabular-nums tracking-[0.1em] text-bronze">
              0{groupIndex + 1}
            </span>
          </div>

          <ul className="mt-5 border-t border-line">
            {group.items.map((item) => (
              <li
                key={item.name}
                className="group/skill flex items-center gap-3.5 border-b border-line/70 py-3"
              >
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-[8px] border border-line bg-canvas-raised text-ink/65 transition-[border-color,color,transform] duration-300 ease-out-expo group-hover/skill:-translate-y-px group-hover/skill:border-bronze/50 group-hover/skill:text-bronze"
                >
                  <TechIcon name={item.icon} className="size-[17px]" />
                </span>
                <span className="text-[13px] tracking-[-0.005em] text-ink-soft">
                  {item.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

