import assert from "node:assert/strict";
import test from "node:test";
import { youtubeId, validHttpUrl, validDate, imageUploadError, textFieldsValid } from "./cms-utils.ts";

test("youtubeId only accepts supported YouTube URLs", () => {
  assert.equal(youtubeId("https://youtu.be/dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  assert.equal(youtubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  assert.equal(youtubeId("https://example.com/watch?v=dQw4w9WgXcQ"), null);
  assert.equal(youtubeId("javascript:alert(1)"), null);
  for (const path of ["shorts", "embed", "live"]) assert.equal(youtubeId(`https://youtube.com/${path}/tbylTQGbaf0`), "tbylTQGbaf0");
  assert.equal(youtubeId("ftp://youtube.com/watch?v=tbylTQGbaf0"), null);
  assert.equal(youtubeId("https://youtube.com.evil.test/watch?v=tbylTQGbaf0"), null);
  assert.equal(youtubeId("https://youtu.be/short"), null);
});

test("CMS boundaries reject unsafe URLs, invalid dates, empty and oversized text", () => {
  for (const url of ["javascript:alert(1)", "data:text/html,test", "ftp://example.com", "not a URL"]) assert.equal(validHttpUrl(url), false);
  for (const url of ["", "https://example.com/a?x=1&y=2", "http://example.com"]) assert.equal(validHttpUrl(url), true);
  for (const value of ["2026-02-29", "2026-02-31", "2026-13-01", "today"]) assert.equal(validDate(value), false);
  for (const value of [null, "", "2024-02-29", "2026-12-04"]) assert.equal(validDate(value), true);
  assert.equal(textFieldsValid(" ", "valid", "summary"), false);
  assert.equal(textFieldsValid("Title", "valid", "\n\t"), false);
  assert.equal(textFieldsValid("A".repeat(140), "a".repeat(100), "S".repeat(360)), true);
  assert.equal(textFieldsValid("A".repeat(141), "slug", "summary"), false);
  assert.equal(textFieldsValid("Title", "slug", "S".repeat(361)), false);
  for (const slug of ["", "a".repeat(101), "-bad", "bad--slug", "../escape", "bad slug"]) assert.equal(textFieldsValid("Title", slug, "summary"), false);
});

test("image upload limits and accepted formats", () => {
  for (const type of ["image/jpeg", "image/png", "image/webp", "image/gif"]) assert.equal(imageUploadError({type, size: 5 * 1024 * 1024}), null);
  for (const type of ["image/svg+xml", "text/html", "application/javascript", "application/pdf"]) assert.ok(imageUploadError({type, size: 10}));
  assert.ok(imageUploadError({type:"image/png", size:5 * 1024 * 1024 + 1}));
  assert.equal(imageUploadError({type:"", size:0}), null);
});
