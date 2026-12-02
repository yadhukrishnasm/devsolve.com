export function youtubeId(value: string) {
  if (!value.trim()) return null;
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "");
    const id = host === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
    return ["youtube.com", "m.youtube.com", "youtu.be"].includes(host) &&
      id &&
      /^[\w-]{11}$/.test(id)
      ? id
      : null;
  } catch {
    return null;
  }
}
