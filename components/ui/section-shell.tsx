import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Standard section wrapper — consistent
// vertical padding, used by every non-split section on the page.
export function SectionShell({
  id,
  className,
  children,
}: {
  id?: string;
  dividerClassName?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28", className)}>
      {children}
    </section>
  );
}
