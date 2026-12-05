import type { SVGProps } from "react";

export function WarliContactIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="10" cy="6" r="2.5" />
      <path d="m10 11-4 7h8l-4-7Zm0 7-4 6h8l-4-6ZM8 24l-3 5m7-5 3 5M9 12l-6 4m8-4 7 3" />
      <path d="M18 8h12v10H18zM18 9l6 5 6-5" />
    </svg>
  );
}
