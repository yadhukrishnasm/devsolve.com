import { getDemoScenario } from "@/lib/demo";
import { demoScenarios } from "@/lib/demo-content";

export async function DemoBanner() {
  const scenario = await getDemoScenario();
  if (!scenario) return null;
  return <aside className="border-b border-brand bg-brand-10 px-6 py-3 text-sm text-brand" aria-label="Demo content controls">
    <div className="mx-auto max-w-5xl">
      <p className="font-semibold">Demo content · {scenario} · Samples only; no Supabase data is changed.</p>
      <nav aria-label="Demo scenarios" className="mt-2 flex flex-wrap gap-x-4 gap-y-2">{demoScenarios.map((value) => <a href={`/demo?scenario=${value}`} key={value} aria-current={scenario === value ? "page" : undefined} className={`underline underline-offset-4 ${scenario === value ? "font-bold" : ""}`}>{value}</a>)}</nav>
    </div>
  </aside>;
}
