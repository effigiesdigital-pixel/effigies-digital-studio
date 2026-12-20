import { cn } from "@/lib/utils";

import { MirrorMark } from "./MirrorMark";

type LogoProps = {
  variant?: "navy" | "white";
  className?: string;
};

export function Logo({ variant = "navy", className }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3",
        variant === "white" ? "text-on-dark" : "text-navy",
        className,
      )}
    >
      <MirrorMark variant={variant} compact className="h-12 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-medium tracking-[0.2em]">EFFIGIES</span>
        <span className="mt-1.5 text-[0.48rem] font-semibold tracking-[0.58em]">DIGITAL</span>
      </span>
    </span>
  );
}
