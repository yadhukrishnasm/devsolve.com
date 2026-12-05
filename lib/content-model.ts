export type ContentKind = "work" | "programme" | "resource" | "career" | "link" | "image";
export type ContentSection = "work" | "programme" | "resource" | "career";

export const contentSections = [
  { kind: "work", label: "Works", singular: "work", path: "/works", description: "Projects, consultancy, research, and completed assignments." },
  { kind: "programme", label: "Programmes", singular: "programme", path: "/programmes", description: "Training, workshops, events, and courses. Find your next opportunity to learn and participate." },
  { kind: "resource", label: "Resources", singular: "resource", path: "/resources", description: "Publications, announcements, podcasts, videos, and useful resources from our work." },
  { kind: "career", label: "Careers", singular: "opportunity", path: "/careers", description: "Jobs, internships, and opportunities to contribute to DevSolve." },
] as const;

export const categories: Record<ContentSection, readonly string[]> = {
  work: ["Project", "Consultancy", "Research", "Training & Capacity Building"],
  programme: ["Training", "Workshop", "Seminar", "Webinar", "Course", "Conference", "Event", "Show"],
  resource: ["Publication", "Report", "Link", "Video", "Image", "Podcast", "Announcement"],
  career: ["Job", "Internship", "Consultancy opportunity"],
};

export function sectionOf(kind: string): ContentSection {
  if (kind === "programme" || kind === "career") return kind;
  return ["resource", "link", "image"].includes(kind) ? "resource" : "work";
}

export function contentPath(item: { kind: string; slug: string }) {
  return `${contentSections.find((section) => section.kind === sectionOf(item.kind))!.path}/${item.slug}`;
}

export function isClosed(item: { deadline: string | null; status: string; kind?: string; end_date?: string | null }, today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())) {
  return ["Closed", "Completed", "Cancelled"].includes(item.status) || Boolean(item.deadline && item.deadline < today) || Boolean(item.kind === "programme" && item.end_date && item.end_date < today);
}

export function isArchived(item: Parameters<typeof isClosed>[0], today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())) {
  // A training programme can still be upcoming after its registration deadline.
  return item.kind === "programme"
    ? ["Completed", "Cancelled"].includes(item.status) || Boolean(item.end_date && item.end_date < today)
    : isClosed(item, today);
}
