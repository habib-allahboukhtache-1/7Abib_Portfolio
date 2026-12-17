import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
  lineClassName,
}: {
  children: React.ReactNode;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <span
        aria-hidden="true"
        className={cn("h-px w-9 bg-bronze/70", lineClassName)}
      />
      <span className="eyebrow text-muted">{children}</span>
    </div>
  );
}
