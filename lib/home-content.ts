import type { Work } from "./cms";
import { isArchived, isClosed, sectionOf } from "./content-model.ts";

export function getHomeContent(items: Work[], today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())) {
  const published = items.filter((item) => item.published);
  const byPriority = (a: Work, b: Work) => Number(b.featured) - Number(a.featured) || a.sort_order - b.sort_order || b.created_at.localeCompare(a.created_at);
  const works = published.filter((item) => sectionOf(item.kind) === "work").sort(byPriority);
  const resources = published.filter((item) => sectionOf(item.kind) === "resource");
  const programmes = published
    .filter((item) => item.kind === "programme" && !isArchived(item, today))
    .sort((a, b) => (a.start_date ?? "9999").localeCompare(b.start_date ?? "9999") || byPriority(a, b));
  const announcements = resources.filter((item) => item.category === "Announcement" && !isClosed(item, today) && (!item.end_date || item.end_date >= today));
  const careers = published.filter((item) => item.kind === "career" && !isClosed(item, today));
  const notices = [...announcements, ...programmes, ...careers].sort(byPriority).slice(0, 6);
  return {
    works: works.slice(0, 3),
    programmes: programmes.slice(0, 3),
    notices,
    podcasts: resources.filter((item) => item.category === "Podcast").sort(byPriority).slice(0, 3),
    videos: resources.filter((item) => item.category === "Video" && item.youtube_id).sort(byPriority).slice(0, 3),
    resources: resources.filter((item) => !["Podcast", "Announcement", "Video"].includes(item.category)).sort(byPriority).slice(0, 3),
  };
}
