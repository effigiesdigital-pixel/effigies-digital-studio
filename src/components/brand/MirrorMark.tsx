import { useId } from "react";

import { cn } from "@/lib/utils";

type MirrorMarkProps = {
  className?: string;
  variant?: "navy" | "white" | "blue";
  decorative?: boolean;
  animated?: boolean;
};

export function MirrorMark({
  className,
  variant = "navy",
  decorative = true,
  animated = false,
}: MirrorMarkProps) {
  const id = useId().replace(/:/g, "");
  const clipId = `mirror-glass-${id}`;

  return (
    <svg
      viewBox="0 0 240 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        variant === "navy" && "text-navy",
        variant === "white" && "text-on-dark",
        variant === "blue" && "text-blue",
        className,
      )}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={
        decorative ? undefined : "Espelho de mão ornamentado, símbolo da Effigies Digital"
      }
    >
      <defs>
        <clipPath id={clipId}>
          <ellipse cx="120" cy="128" rx="63" ry="86" />
        </clipPath>
      </defs>

      <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="120" cy="128" rx="80" ry="105" />
        <ellipse cx="120" cy="128" rx="66" ry="89" strokeWidth="1.4" />
        <path d="M120 23C111 12 99 13 98 23C97 31 108 33 112 27" />
        <path d="M120 23C129 12 141 13 142 23C143 31 132 33 128 27" />
        <path d="M43 94C25 82 23 63 37 60C50 57 58 72 48 79C42 83 35 78 38 73" />
        <path d="M197 94C215 82 217 63 203 60C190 57 182 72 192 79C198 83 205 78 202 73" />
        <path d="M40 151C20 158 18 178 31 183C43 188 54 176 47 167C42 160 34 164 36 170" />
        <path d="M200 151C220 158 222 178 209 183C197 188 186 176 193 167C198 160 206 164 204 170" />
        <path d="M63 202C54 215 60 229 73 226C82 224 84 215 78 211" />
        <path d="M177 202C186 215 180 229 167 226C158 224 156 215 162 211" />
        <path d="M104 231C106 250 98 267 101 291C104 316 136 316 139 291C142 267 134 250 136 231" />
        <path
          d="M111 239C113 257 106 274 109 292C111 302 129 302 131 292C134 274 127 257 129 239"
          strokeWidth="1.3"
        />
        <path d="M101 293C111 287 129 287 139 293" strokeWidth="1.3" />
        <path d="M106 311C111 324 129 324 134 311" />
        <path d="M120 324V337" />
        <path d="M113 338C113 331 127 331 127 338C127 345 113 345 113 338Z" />
        <path d="M120 37V46" strokeWidth="1.3" />
        <path d="M52 126H58M182 126H188" strokeWidth="1.3" />
      </g>

      <g clipPath={`url(#${clipId})`} className={animated ? "mirror-shine" : undefined}>
        <path d="M24 206L150 32H181L55 206Z" fill="currentColor" opacity="0.13" />
        <path d="M75 205L183 62H194L86 205Z" fill="currentColor" opacity="0.2" />
      </g>
      <path
        d="M84 89C95 69 112 58 132 54"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}
