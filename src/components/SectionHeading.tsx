import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p
        className={cn(
          "mb-5 text-[0.68rem] font-semibold tracking-[0.22em] uppercase",
          dark ? "text-sky" : "text-blue",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "text-balance font-display text-4xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-5xl lg:text-[3.35rem]",
          dark ? "text-on-dark" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-6 max-w-2xl text-base leading-7",
            dark ? "text-on-dark-muted" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
