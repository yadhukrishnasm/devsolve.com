"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireCmsAdmin, youtubeId } from "@/lib/cms";
import { categories, sectionOf, type ContentKind } from "@/lib/content-model";
import { validHttpUrl, validDate, imageUploadError, textFieldsValid } from "@/lib/cms-utils";
import { MAIN_AREA_IDS } from "@/lib/content/main-areas";

function message(path: string, kind: "error" | "success", value: string): never {
  redirect(`${path}${path.includes("?") ? "&" : "?"}${kind}=${encodeURIComponent(value)}`);
}

function text(form: FormData, name: string) {
  return String(form.get(name) ?? "").trim();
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
  const kind = ["work", "programme", "resource", "career", "link", "image"].includes(text(form, "kind"))
    ? text(form, "kind") as ContentKind
    : "work";
  const externalUrl = text(form, "external_url") || null;
  const youtubeUrl = text(form, "youtube_url");
  const parsedYoutubeId = youtubeId(youtubeUrl);
  let imageUrl = text(form, "image_url") || null;
  const image = form.get("image");
  const returnPath = id ? `/admin/works/${id}` : `/admin/works/new?type=${kind}`;
  const section = sectionOf(kind);
  const category = text(form, "category") || categories[section][0];
  const documentUrl = text(form, "document_url") || null;
  const status = text(form, "status") || "Active";
  const focusArea = text(form, "focus_area");
  if (!["Active", "Upcoming", "Open", "Completed", "Closed", "Cancelled"].includes(status))
    message(returnPath, "error", "Choose a valid publication status.");
  if (!categories[section].includes(category)) message(returnPath, "error", "Choose a valid content category.");
  if (focusArea && !MAIN_AREA_IDS.includes(focusArea)) message(returnPath, "error", "Choose a valid area of work.");
  if (!validHttpUrl(documentUrl ?? "")) message(returnPath, "error", "Document URL must use http or https.");
  const dates = Object.fromEntries(["start_date", "end_date", "deadline"].map((name) => [name, text(form, name) || null]));
  for (const value of Object.values(dates)) {
    if (!validDate(value))
      message(returnPath, "error", "Enter a valid date.");
  }
  if (dates.start_date && dates.end_date && dates.end_date < dates.start_date)
    message(returnPath, "error", "End date must be on or after the start date.");

  if (!title || !slug || !summary)
    message(returnPath, "error", "Title, slug, and summary are required.");
  if (!textFieldsValid(title, slug, summary))
    message(returnPath, "error", "Check the title, summary length, and page identifier.");
  if (!validHttpUrl(imageUrl ?? "")) message(returnPath, "error", "Image URL must use http or https.");
  if (!validHttpUrl(externalUrl ?? "")) message(returnPath, "error", "Link URL must use http or https.");
  if (category === "Link" && !externalUrl) message(returnPath, "error", "A URL is required for links.");
  if (category === "Video" && !parsedYoutubeId) message(returnPath, "error", "A YouTube URL is required for videos.");
  if (category === "Podcast" && !parsedYoutubeId && !externalUrl)
    message(returnPath, "error", "Add a listening link or a YouTube URL for this podcast episode.");
  if (youtubeUrl && !parsedYoutubeId)
    message(returnPath, "error", "Enter a valid YouTube video URL.");

  if (image instanceof File && image.size) {
    const uploadError = imageUploadError(image);
    if (uploadError) message(returnPath, "error", uploadError);

    const extension = image.type === "image/jpeg" ? "jpg" : image.type.split("/")[1];
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error } = await supabase.storage.from("works").upload(path, image, {
      contentType: image.type,
      cacheControl: "31536000",
    });
    if (error) message(returnPath, "error", "The image could not be uploaded.");
    imageUrl = supabase.storage.from("works").getPublicUrl(path).data.publicUrl;
  }

  if (category === "Image" && !imageUrl)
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
    category,
    featured: form.get("featured") === "on",
    status,
    ...dates,
    location: text(form, "location"),
    audience: text(form, "audience"),
    client: text(form, "client"),
    outcomes: text(form, "outcomes"),
    document_url: documentUrl,
    focus_area: section === "work" ? focusArea : "",
    published: form.get("published") === "on",
    sort_order: Number.parseInt(text(form, "sort_order") || "0", 10) || 0,
    updated_at: new Date().toISOString(),
  };
  const result = id
    ? await supabase.from("works").update(values).eq("id", id).select("id").single()
    : await supabase.from("works").insert(values).select("id").single();

  if (result.error)
    message(
      returnPath,
      "error",
      result.error.code === "23505" ? "That slug is already in use." : "Content could not be saved. Check that all CMS migrations have been run.",
    );

  revalidatePath("/", "layout");
  revalidatePath("/admin");
  if (form.get("intent") === "preview") redirect(`/admin/preview/${result.data!.id}`);
  message(`/admin?section=${section}`, "success", "Content saved.");
}

export async function deleteWork(form: FormData) {
  const supabase = await requireCmsAdmin();
  const id = text(form, "id");
  const { error } = id
    ? await supabase.from("works").delete().eq("id", id)
    : { error: new Error("Missing id") };
  if (error) message("/admin", "error", "The work could not be deleted.");
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  message("/admin", "success", "Content deleted.");
}
