import assert from "node:assert/strict";
import test from "node:test";
import { getHomeContent } from "./home-content.ts";
import type { Work } from "./cms";

function entry(id: string, changes: Partial<Work> = {}): Work {
  return {
    id, title: id, slug: id, summary: "Summary", content: "", kind: "resource",
    category: "Announcement", published: true, featured: false, sort_order: 0,
    status: "Active", deadline: null, start_date: null, end_date: null,
    created_at: "2026-12-01T00:00:00Z", updated_at: "2026-12-01T00:00:00Z",
    location: "", audience: "", client: "", outcomes: "", image_url: null,
    youtube_id: null, external_url: null, document_url: null, focus_area: "", ...changes,
  };
}

test("notice board excludes drafts, expired announcements, completed programmes, and closed jobs", () => {
  const result = getHomeContent([
    entry("draft", { published: false }),
    entry("expired", { end_date: "2026-12-03" }),
    entry("finished", { kind: "programme", category: "Training", status: "Completed" }),
    entry("job", { kind: "career", category: "Job", deadline: "2026-12-03" }),
    entry("announcement", { end_date: "2026-12-04" }),
    entry("next-training", { kind: "programme", category: "Training", start_date: "2026-12-10" }),
  ], "2026-12-04");
  assert.deepEqual(result.notices.map((item) => item.id), ["announcement", "next-training"]);
});

test("featured works lead, programmes sort by date, and podcasts have their own shelf", () => {
  const result = getHomeContent([
    entry("regular", { kind: "work", category: "Project" }),
    entry("featured", { kind: "work", category: "Consultancy", featured: true }),
    entry("later", { kind: "programme", category: "Show", start_date: "2026-12-20" }),
    entry("sooner", { kind: "programme", category: "Training", start_date: "2026-12-10" }),
    entry("episode", { category: "Podcast", external_url: "https://example.com/episode" }),
    entry("video", { category: "Video", youtube_id: "dQw4w9WgXcQ" }),
    entry("report", { category: "Report" }),
  ], "2026-12-04");
  assert.equal(result.works[0].id, "featured");
  assert.deepEqual(result.programmes.map((item) => item.id), ["sooner", "later"]);
  assert.deepEqual(result.podcasts.map((item) => item.id), ["episode"]);
  assert.deepEqual(result.videos.map((item) => item.id), ["video"]);
  assert.deepEqual(result.resources.map((item) => item.id), ["report"]);
});
