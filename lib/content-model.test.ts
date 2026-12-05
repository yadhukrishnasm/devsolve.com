import assert from "node:assert/strict";
import test from "node:test";
import { sectionOf, contentPath, isClosed, isArchived } from "./content-model.ts";

test("existing links and images belong to Resources and keep their identifiers", () => {
  assert.equal(sectionOf("link"), "resource");
  assert.equal(sectionOf("image"), "resource");
  assert.equal(contentPath({ kind: "image", slug: "field-visit" }), "/resources/field-visit");
  assert.equal(contentPath({ kind: "work", slug: "governance" }), "/works/governance");
});

test("deadlines stay open on the final day and close afterward", () => {
  const item = { status: "Open", deadline: "2026-12-04" };
  assert.equal(isClosed(item, "2026-12-04"), false);
  assert.equal(isClosed(item, "2026-12-05"), true);
  assert.equal(isClosed({ ...item, status: "Cancelled" }, "2026-12-03"), true);
  assert.equal(isClosed({ status: "Active", deadline: null, kind: "programme", end_date: "2026-12-03" }, "2026-12-04"), true);
  const programme = { kind: "programme", status: "Upcoming", deadline: "2026-12-03", end_date: "2026-12-10" };
  assert.equal(isClosed(programme, "2026-12-04"), true);
  assert.equal(isArchived(programme, "2026-12-04"), false);
});
