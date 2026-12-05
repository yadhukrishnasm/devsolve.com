export function youtubeId(value: string) {
  if (!value.trim()) return null;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    const id = host === "youtu.be" ? url.pathname.split("/")[1] : url.searchParams.get("v") ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})\/?$/)?.[1];
    return ["http:", "https:"].includes(url.protocol) && ["youtube.com", "m.youtube.com", "youtu.be"].includes(host) &&
      id &&
      /^[\w-]{11}$/.test(id)
      ? id
      : null;
  } catch {
    return null;
  }
}

export function validHttpUrl(value: string) {
  if (!value) return true;
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function validDate(value: string | null) {
  return !value || /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

export function imageUploadError(file: { size: number; type: string }) {
  if (!file.size) return null;
  if (file.size > 5 * 1024 * 1024) return "Images must be 5 MB or smaller.";
  if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) return "Use a JPG, PNG, WebP, or GIF image.";
  return null;
}

export function textFieldsValid(title: string, slug: string, summary: string) {
  return Boolean(title.trim() && summary.trim() && title.length <= 140 && summary.length <= 360 && slug.length <= 100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug));
}
