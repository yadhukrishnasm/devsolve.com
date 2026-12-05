import "server-only";
import { cookies } from "next/headers";
import { demoScenarios, type DemoScenario } from "./demo-content";

export const demoEnabled = process.env.NODE_ENV === "development" && Boolean(process.env.CMS_DEMO_MODE);

export async function getDemoScenario(): Promise<DemoScenario | null> {
  if (!demoEnabled) return null;
  const value = (await cookies()).get("devsolve-demo")?.value ?? process.env.CMS_DEMO_MODE;
  return demoScenarios.includes(value as DemoScenario) ? value as DemoScenario : "mixed";
}
