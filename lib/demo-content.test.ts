import assert from "node:assert/strict";
import test from "node:test";
import { demoScenarios, getDemoContent } from "./demo-content.ts";
import { getHomeContent } from "./home-content.ts";
import { categories, contentPath, type ContentSection } from "./content-model.ts";

test("all demo scenarios have unique routes and predictable sparse states", () => {
  for (const scenario of demoScenarios) {
    const entries = getDemoContent(scenario);
    assert.equal(new Set(entries.map(contentPath)).size, entries.length, scenario);
    assert.equal(new Set(entries.map((item) => item.id)).size, entries.length, scenario);
    if (scenario === "empty") assert.equal(entries.length, 0);
    if (scenario === "drafts") assert.ok(entries.every((item) => !item.published));
    if (scenario === "single" || scenario === "two") {
      for (const kind of ["work", "programme", "resource", "career"]) assert.equal(entries.filter((item) => item.kind === kind).length, scenario === "single" ? 1 : 2);
    }
  }
  const mixed = getDemoContent();
  assert.ok(mixed.length >= 30);
  for (const [kind, values] of Object.entries(categories)) {
    for (const category of values) assert.ok(mixed.some((item) => item.kind === kind && item.category === category), `${kind}: ${category}`);
  }
});

test("content matrix: categories × publishing × status × featured × media", () => {
  let combinations = 0;
  const base = getDemoContent()[0];
  for (const [kind, values] of Object.entries(categories)) {
    for (const category of values) for (const published of [true, false]) {
      for (const status of ["Active", "Open", "Upcoming", "Closed", "Completed", "Cancelled"]) {
        for (const featured of [true, false]) for (const media of ["none", "image", "video", "both"]) {
          const entry = { ...base, kind: kind as ContentSection, category, published, status, featured, image_url: media === "image" || media === "both" ? "/demo-images/portrait.png" : null, youtube_id: media === "video" || media === "both" ? "tbylTQGbaf0" : null };
          const home = getHomeContent([entry], "2026-12-04");
          const shown = Object.values(home).flat();
          assert.ok(shown.every((item) => item.published));
          if (!published) assert.equal(shown.length, 0);
          if (["Completed", "Cancelled"].includes(status) && kind === "programme") assert.equal(home.programmes.length, 0);
          if (["Completed", "Cancelled", "Closed"].includes(status) && kind === "career") assert.equal(home.notices.length, 0);
          assert.ok(home.works.length <= 3 && home.programmes.length <= 3 && home.notices.length <= 6);
          combinations++;
        }
      }
    }
  }
  assert.equal(combinations, 2112);
});
