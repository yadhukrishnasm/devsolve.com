import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getDemoScenario } from "./demo";
import { getDemoContent } from "./demo-content";
import type { ContentKind } from "./content-model";
export type { ContentKind } from "./content-model";
import { createSupabasePublicClient, createSupabaseServerClient } from "./supabase/server";
export { youtubeId } from "./cms-utils";

export type Work = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  image_url: string | null;
  youtube_id: string | null;
  kind: ContentKind;
  external_url: string | null;
  published: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  category: string;
  featured: boolean;
  status: string;
  start_date: string | null;
  end_date: string | null;
  deadline: string | null;
  location: string;
  audience: string;
  client: string;
  outcomes: string;
  document_url: string | null;
  focus_area: string;
};

const WORK_FIELDS =
  "*";

function normalise(item: Work): Work {
  return Object.assign({ category: item.kind === "link" ? "Link" : item.kind === "image" ? "Image" : "Project", featured: false, status: "Active", start_date: null, end_date: null, deadline: null, location: "", audience: "", client: "", outcomes: "", document_url: null, focus_area: "" }, item);
}

export const getPublishedWorks = cache(async (): Promise<Work[]> => {
  const scenario = await getDemoScenario();
  if (scenario) return getDemoContent(scenario).filter((item) => item.published);
  const supabase = createSupabasePublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("works")
    .select(WORK_FIELDS)
    .eq("published", true)
    .order("sort_order")
    .order("created_at", { ascending: false });

  if (error) throw new Error("Published content is temporarily unavailable.");
  return (data as Work[]).map(normalise);
});

export async function requireCmsAdmin() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/admin?setup=1");

  const { data: claims } = await supabase.auth.getClaims();
  if (!claims?.claims?.sub) redirect("/admin/login");

  const { data: isAdmin } = await supabase.rpc("is_cms_admin");
  if (!isAdmin) redirect("/admin/login?error=not-authorized");

  return supabase;
}

export async function getAllWorks(): Promise<Work[]> {
  const supabase = await requireCmsAdmin();
  const { data, error } = await supabase
    .from("works")
    .select(WORK_FIELDS)
    .order("sort_order")
    .order("updated_at", { ascending: false });
  if (error) throw new Error("Content could not be loaded. Check the CMS migrations and try again.");
  return ((data ?? []) as Work[]).map(normalise);
}

export async function getWork(id: string): Promise<Work | null> {
  const supabase = await requireCmsAdmin();
  const { data } = await supabase
    .from("works")
    .select(WORK_FIELDS)
    .eq("id", id)
    .maybeSingle();
  return data ? normalise(data as Work) : null;
}

