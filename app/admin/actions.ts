"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireCmsAdmin, youtubeId } from "@/lib/cms";

function message(path: string, kind: "error" | "success", value: string): never {
  redirect(`${path}${path.includes("?") ? "&" : "?"}${kind}=${encodeURIComponent(value)}`);
}

function text(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
}

function validHttpUrl(value: string) {
  if (!value) return true;
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export async function login(form: FormData) {
  const email = text(form, "email");
  const password = text(form, "password");
  if (!email || !password) message("/admin/login", "error", "Email and password are required.");

  const supabase = await createSupabaseServerClient();
  if (!supabase) message("/admin/login", "error", "CMS environment variables are missing.");

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) message("/admin/login", "error", "Invalid email or password.");

  const { data: isAdmin } = await supabase.rpc("is_cms_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    message("/admin/login", "error", "This account is not a CMS administrator.");
  }
  redirect("/admin");
}

export async function logout() {
  const supabase = await createSupabaseServerClient();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}

export async function saveWork(form: FormData) {
  const supabase = await requireCmsAdmin();
  const id = text(form, "id");
  const title = text(form, "title");
  const slug = text(form, "slug")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "");
  const summary = text(form, "summary");
  const content = text(form, "content");
  const kind = ["work", "link", "image"].includes(text(form, "kind"))
    ? text(form, "kind") as "work" | "link" | "image"
    : "work";
  const externalUrl = text(form, "external_url") || null;
  const youtubeUrl = text(form, "youtube_url");
  const parsedYoutubeId = youtubeId(youtubeUrl);
  let imageUrl = text(form, "image_url") || null;
  const image = form.get("image");
  const returnPath = id ? `/admin/works/${id}` : `/admin/works/new?type=${kind}`;

  if (!title || !slug || !summary)
    message(returnPath, "error", "Title, slug, and summary are required.");
  if (!validHttpUrl(imageUrl ?? "")) message(returnPath, "error", "Image URL must use http or https.");
  if (!validHttpUrl(externalUrl ?? "")) message(returnPath, "error", "Link URL must use http or https.");
  if (kind === "link" && !externalUrl) message(returnPath, "error", "A URL is required for links.");
  if (youtubeUrl && !parsedYoutubeId)
    message(returnPath, "error", "Enter a valid YouTube video URL.");

  if (image instanceof File && image.size) {
    if (image.size > 5 * 1024 * 1024)
      message(returnPath, "error", "Images must be 5 MB or smaller.");
    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(image.type))
      message(returnPath, "error", "Use a JPG, PNG, WebP, or GIF image.");

    const extension = image.type === "image/jpeg" ? "jpg" : image.type.split("/")[1];
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from("works").upload(path, image, {
      contentType: image.type,
      cacheControl: "31536000",
    });
    if (error) message(returnPath, "error", "The image could not be uploaded.");
    imageUrl = supabase.storage.from("works").getPublicUrl(path).data.publicUrl;
  }

  if (kind === "image" && !imageUrl)
    message(returnPath, "error", "Upload an image or enter an image URL.");

  const values = {
    title,
    slug,
    summary,
    content,
    image_url: imageUrl,
    youtube_id: parsedYoutubeId,
    kind,
    external_url: externalUrl,
    published: form.get("published") === "on",
    sort_order: Number.parseInt(text(form, "sort_order") || "0", 10) || 0,
    updated_at: new Date().toISOString(),
  };
  const result = id
    ? await supabase.from("works").update(values).eq("id", id)
    : await supabase.from("works").insert(values);

  if (result.error)
    message(
      returnPath,
      "error",
      result.error.code === "23505" ? "That slug is already in use." : "The work could not be saved.",
    );

  revalidatePath("/works");
  revalidatePath("/admin");
  message(`/admin?section=${kind}`, "success", "Content saved.");
}

export async function deleteWork(form: FormData) {
  const supabase = await requireCmsAdmin();
  const id = text(form, "id");
  const { error } = id
    ? await supabase.from("works").delete().eq("id", id)
    : { error: new Error("Missing id") };
  if (error) message("/admin", "error", "The work could not be deleted.");
  revalidatePath("/works");
  revalidatePath("/admin");
  message("/admin", "success", "Content deleted.");
}
