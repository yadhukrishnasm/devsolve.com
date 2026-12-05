import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// A bordered artwork panel with a small print-style caption beneath —
// the shared treatment for the Indic line-art illustrations used in
// place of photography (Hero, Who We Are, ...).
export function ArtFrame({
  art,
  caption,
  aspect = "aspect-[4/3]",
  className,
}: {
  art: ReactNode;
  caption: string;
  aspect?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-brand/[0.04] p-8 text-brand md:p-12",
          aspect,
        )}
      >
        {art}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-brand/75">
        {caption}
      </p>
    </div>
  );
}
