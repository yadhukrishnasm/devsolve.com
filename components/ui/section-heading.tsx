import { cn } from "@/lib/utils";

// A plain, easy-to-read section heading: a simple number, the section
// question as the title, and an optional plain-language description.
export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  tone = "light",
  className,
}: {
  eyebrow?: string;
  index?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className={cn(
          "mb-3 font-sans text-xs normal-case tracking-normal",
          tone === "dark" ? "text-brand-30" : "text-brand",
        )}>{eyebrow}</p>
      )}
      <div className="flex items-baseline gap-4">
        {index && (
          <span
            className={cn(
              "text-3xl font-bold md:text-4xl",
              tone === "dark" ? "text-brand-30" : "text-brand",
            )}
          >
            {index}
          </span>
        )}
        <h2
          className={cn(
            "max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight md:text-5xl",
            tone === "dark" ? "text-surface" : "text-ink",
          )}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-lg leading-relaxed md:text-xl",
            tone === "dark" ? "text-brand-30" : "text-ink-soft",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
