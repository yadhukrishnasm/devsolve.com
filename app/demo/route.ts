import { NextRequest, NextResponse } from "next/server";
import { demoEnabled } from "@/lib/demo";
import { demoScenarios, type DemoScenario } from "@/lib/demo-content";

export function GET(request: NextRequest) {
  if (!demoEnabled) return new Response("Not found", { status: 404 });
  const scenario = request.nextUrl.searchParams.get("scenario") as DemoScenario;
  if (!demoScenarios.includes(scenario)) return new Response("Unknown demo scenario", { status: 400 });
  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.set("devsolve-demo", scenario, { httpOnly: true, sameSite: "lax", path: "/" });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
