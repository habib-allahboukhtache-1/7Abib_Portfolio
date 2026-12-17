import { socialIcons, techIcons, type IconData } from "@/components/icons";
import type { TechIcon as TechIconName } from "@content/site";
import { cn } from "@/lib/utils";

function Glyph({
  data,
  className,
}: {
  data: IconData;
  className?: string;
}) {
  return (
    <svg
      viewBox={data.viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {data.paths.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  );
}

export function TechIcon({
  name,
  className,
}: {
  name: TechIconName;
  className?: string;
}) {
  const data = techIcons[name];
  if (!data) return null;
  return <Glyph data={data} className={cn("size-6", className)} />;
}

export function SocialIcon({
  name,
  className,
}: {
  name: "github" | "linkedin";
  className?: string;
}) {
  const data = socialIcons[name];
  if (!data) return null;
  return <Glyph data={data} className={cn("size-[18px]", className)} />;
}
