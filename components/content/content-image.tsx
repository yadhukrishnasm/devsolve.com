"use client";

import { useState } from "react";
import { ImageIcon } from "@/components/icons";

export function ContentImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  if (failedSource === src) return (
    <div className={`grid place-content-center gap-2 bg-surface-warm p-6 text-center text-ink-muted ${className}`} role="img" aria-label={`Image unavailable: ${alt}`}>
      <ImageIcon className="mx-auto h-8 w-8 text-brand" aria-hidden="true" />
      <span className="text-sm">Image unavailable</span>
    </div>
  );
  // CMS images use editor-selected public hosts; a native image keeps that flexible.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={className}
    ref={(node) => {
      // A cached failure may occur before hydration attaches onError.
      if (node?.complete && node.naturalWidth === 0) setFailedSource(src);
    }}
    onError={() => setFailedSource(src)} />;
}
