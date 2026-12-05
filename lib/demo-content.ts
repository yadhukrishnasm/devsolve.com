import type { Work } from "./cms";
import { categories, type ContentSection } from "./content-model.ts";

export const demoScenarios = ["mixed", "empty", "single", "two", "long", "media", "past", "drafts"] as const;
export type DemoScenario = typeof demoScenarios[number];

export function getDemoContent(scenario: DemoScenario = "mixed"): Work[] {
  const today = new Date(`${new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())}T12:00:00Z`);
  const date = (offset: number) => {
    const value = new Date(today);
    value.setUTCDate(value.getUTCDate() + offset);
    return value.toISOString().slice(0, 10);
  };
  const make = (slug: string, values: Partial<Work>): Work => ({
    id: `demo-${slug}`, slug, title: `Demo: ${slug.replaceAll("-", " ")}`,
    summary: "Sample content for layout testing. This is not a DevSolve project, vacancy, endorsement, or announcement.",
    content: "This entry is demonstration content. Replace it with real editorial content before publication.",
    kind: "work", category: "Project", published: true, featured: false, status: "Active",
    sort_order: 0, image_url: null, youtube_id: null, external_url: null, document_url: null,
    start_date: null, end_date: null, deadline: null, location: "", audience: "", client: "", outcomes: "", focus_area: "",
    created_at: `${date(-7)}T12:00:00Z`, updated_at: `${date(0)}T12:00:00Z`, ...values,
  });
  const entries = [
    make("community-leadership", { title: "Demo: Community leadership in practice", featured: true, focus_area: "local-governance", image_url: "/demo-images/landscape.jpg", client: "Sample community partner", location: "Thiruvananthapuram, Kerala", outcomes: "Sample outcome: a clearer local action plan.\nSample contribution: research, workshops, and advisory support." }),
    make("consultancy", { title: "Demo: Consultancy for evidence-based local planning", category: "Consultancy", focus_area: "technology-innovation", image_url: "/demo-images/portrait.png", featured: true, external_url: "https://www.un.org/en/desa-en/the-power-of-we" }),
    make("research", { title: "Demo: Research without a cover image", category: "Research", focus_area: "climate-disaster", content: "", summary: "An intentionally minimal entry: no image, video, partner, location, document, or long description." }),
    make("capacity-building", { title: "Demo: A completed capacity-building assignment", category: "Training & Capacity Building", focus_area: "education-skills-leadership", status: "Completed", image_url: "/demo-images/panorama.webp" }),
    make("long-form", { title: "DevelopmentWithoutSpaces".repeat(6).slice(0, 140), summary: "A".repeat(360), content: Array.from({ length: 45 }, (_, i) => `Paragraph ${i + 1}: This is sample long-form content. Development practice connects research, local knowledge, participation, and practical tools. This paragraph tests comfortable reading, consistent spacing, and page length across mobile and desktop screens.`).join("\n\n") + "\n\n" + "UnbrokenText".repeat(100), location: "LocationWithoutSpaces".repeat(15), client: "PartnerWithoutSpaces".repeat(15), outcomes: "OutcomeWithoutSpaces".repeat(100) }),
    make("unicode", { title: "Demo: കേരളം · स्थानीय शासन · community & ‘participation’", summary: "Multilingual text, punctuation, emoji 🌿, and symbols: < > & \" ‘ ’ — should display as text.", content: "<script>alert('demo')</script>\n<img src=x onerror=alert('demo')>\nThese strings must remain harmless visible text." }),
    ...categories.programme.map((category, index) => make(`programme-${index}`, {
      kind: "programme", category, title: `Demo: ${category} on development and leadership`,
      start_date: date(index + 4), end_date: date(index + 5), deadline: date(index + 2),
      status: "Upcoming", image_url: index % 2 ? null : "/demo-images/landscape.jpg",
      audience: "Sample audience: local leaders, students, and practitioners", location: index % 2 ? "Online" : "Sample venue, Kerala", external_url: "https://example.com/demo-registration",
    })),
    make("registration-closed", { kind: "programme", category: "Training", title: "Demo: Upcoming training with registration closed", start_date: date(5), end_date: date(6), deadline: date(-1), external_url: "https://example.com/demo-registration" }),
    make("past-training", { kind: "programme", category: "Training", title: "Demo: Past training", start_date: date(-10), end_date: date(-8), status: "Completed" }),
    make("cancelled-event", { kind: "programme", category: "Event", title: "Demo: Cancelled event", status: "Cancelled", external_url: "https://example.com/demo-registration" }),
    make("newspaper", { kind: "resource", category: "Publication", title: "Demo link: newspaper reporting on local governance", image_url: "/demo-images/landscape.jpg", summary: "External reading from The New Indian Express. Included as a sample newspaper link; it does not claim coverage of DevSolve.", external_url: "https://www.newindianexpress.com/states/kerala/2025/Nov/21/panchayats-in-kerala-turn-self-govts-with-pioneering-projects" }),
    make("article", { kind: "resource", category: "Link", title: "Demo link: partnerships and sustainable development", external_url: "https://www.un.org/en/desa-en/the-power-of-we", summary: "An external United Nations article used to test article links. No affiliation or endorsement is implied." }),
    make("report", { kind: "resource", category: "Report", title: "Demo: Report with a downloadable document", document_url: "https://unstats.un.org/sdgs/report/2025/The-Sustainable-Development-Goals-Report-2025.pdf" }),
    make("youtube", { kind: "resource", category: "Video", title: "Demo video: digital literacy in a Kerala panchayat", youtube_id: "tbylTQGbaf0", summary: "A publicly available video from The Hindu, linked for media testing. It is not a DevSolve production." }),
    make("video-unavailable", { kind: "resource", category: "Video", title: "Demo: Unavailable video resilience check", youtube_id: "00000000000", summary: "Intentionally unavailable video. The page should remain usable even if playback is unavailable." }),
    make("podcast", { kind: "resource", category: "Podcast", title: "Demo: Conversations on development — episode 01", image_url: "/demo-images/transparent.png", external_url: "https://www.bbc.co.uk/programmes/p002w3w2", summary: "A sample podcast card linking to a public listening destination. This is not a DevSolve episode." }),
    make("video-podcast", { kind: "resource", category: "Podcast", title: "Demo: Podcast card with a YouTube player", youtube_id: "tbylTQGbaf0" }),
    make("image", { kind: "resource", category: "Image", title: "Demo: Portrait image gallery entry", image_url: "/demo-images/portrait.png" }),
    make("panorama", { kind: "resource", category: "Image", title: "Demo: Very wide image", image_url: "/demo-images/panorama.webp" }),
    make("tiny-image", { kind: "resource", category: "Image", title: "Demo: Tiny GIF image", image_url: "/demo-images/tiny.gif" }),
    make("broken-image", { kind: "resource", category: "Image", title: "Demo: Broken image fallback", image_url: "/demo-images/intentionally-missing.jpg" }),
    make("announcement", { kind: "resource", category: "Announcement", title: "Demo: New conversations, training, and opportunities", featured: true, end_date: date(7) }),
    make("expired-notice", { kind: "resource", category: "Announcement", title: "Demo: Expired announcement", end_date: date(-1) }),
    make("job", { kind: "career", category: "Job", title: "Demo: Research and programme associate", status: "Open", deadline: date(14), location: "Sample hybrid role, Kerala", audience: "Sample eligibility: relevant degree or equivalent experience", external_url: "https://example.com/demo-application" }),
    make("internship", { kind: "career", category: "Internship", title: "Demo: Internship without an application URL", status: "Open", deadline: date(10), content: "No external application link is provided. The contact fallback should appear." }),
    make("consultant-opportunity", { kind: "career", category: "Consultancy opportunity", title: "Demo: Closed consultancy opportunity", status: "Closed", external_url: "https://example.com/demo-application" }),
    make("deadline-today", { kind: "career", category: "Job", title: "Demo: Applications close today", status: "Open", deadline: date(0) }),
    make("deadline-expired", { kind: "career", category: "Job", title: "Demo: Deadline passed", status: "Open", deadline: date(-1), external_url: "https://example.com/demo-application" }),
    ...(["work", "programme", "resource", "career"] as ContentSection[]).map((kind) => make(`private-${kind}`, { kind, category: categories[kind][0], published: false, title: `PRIVATE DRAFT ${kind} — must never appear publicly` })),
  ];
  if (scenario === "empty") return [];
  if (scenario === "drafts") return entries.filter((item) => !item.published);
  if (scenario === "single" || scenario === "two") return entries.filter((item) => item.published).filter((item, index, list) => list.filter((other) => other.kind === item.kind).indexOf(item) < (scenario === "single" ? 1 : 2));
  if (scenario === "long") return entries.filter((item) => ["long-form", "unicode"].includes(item.slug));
  if (scenario === "media") return entries.filter((item) => item.image_url || item.youtube_id || item.category === "Podcast");
  if (scenario === "past") return entries.filter((item) => ["past-training", "cancelled-event", "expired-notice", "deadline-expired", "consultant-opportunity"].includes(item.slug));
  return entries;
}
