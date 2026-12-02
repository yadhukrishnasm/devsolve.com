import "server-only";
import { redirect } from "next/navigation";
import { createSupabasePublicClient, createSupabaseServerClient } from "./supabase/server";
export { youtubeId } from "./cms-utils";

export type ContentKind = "work" | "link" | "image";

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
};

const WORK_FIELDS =
  "id,title,slug,summary,content,image_url,youtube_id,kind,external_url,published,sort_order,created_at,updated_at";

export async function getPublishedWorks(): Promise<Work[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("works")
    .select(WORK_FIELDS)
    .eq("published", true)
    .order("sort_order")
    .order("created_at", { ascending: false });

  if (error) return [];
  return data as Work[];
}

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
  const { data } = await supabase
    .from("works")
    .select(WORK_FIELDS)
    .order("sort_order")
    .order("updated_at", { ascending: false });
  return (data ?? []) as Work[];
}

export async function getWork(id: string): Promise<Work | null> {
  const supabase = await requireCmsAdmin();
  const { data } = await supabase
    .from("works")
    .select(WORK_FIELDS)
    .eq("id", id)
    .maybeSingle();
  return data as Work | null;
}

