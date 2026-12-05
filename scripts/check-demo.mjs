import assert from "node:assert/strict";

const base = "http://localhost:3100";
let requests = 0;
async function read(path, scenario = "mixed", expected = 200) {
  const response = await fetch(`${base}${path}`, { headers: { cookie: `devsolve-demo=${scenario}` }, redirect: "manual" });
  assert.equal(response.status, expected, `${scenario} ${path}`);
  requests++;
  return await response.text();
}

for (const scenario of ["mixed", "empty", "single", "two", "long", "media", "past", "drafts"]) {
  for (const path of ["/", "/works", "/programmes", "/resources", "/careers"]) {
    const html = await read(path, scenario);
    assert.ok(!html.includes("PRIVATE DRAFT"), `${scenario} leaked a draft`);
    assert.ok(html.includes("Demo content"));
    if (scenario === "empty" || scenario === "drafts") assert.ok(!html.includes('id="featured-work"'));
  }
}
const resources = await read("/resources");
const links = [...resources.matchAll(/href="(\/resources\/[^"?#]+)"/g)].map((match) => match[1]);
for (const path of new Set(links)) await read(path);
for (const path of ["/works", "/programmes", "/careers"]) {
  const html = await read(path);
  const links = [...html.matchAll(new RegExp(`href="(${path}/[^"?#]+)"`, "g"))].map((match) => match[1]);
  for (const link of new Set(links)) await read(link);
}
for (const kind of ["work", "programme", "resource", "career"]) {
  const prefix = {work:"works", programme:"programmes", resource:"resources", career:"careers"}[kind];
  await read(`/${prefix}/private-${kind}`, "mixed", 404);
}
const expired = await read("/careers/deadline-expired");
assert.ok(!expired.includes(">Apply for this opportunity<"));
const fallback = await read("/careers/internship");
assert.ok(fallback.includes("Contact us for details"));
const escaped = await read("/works/unicode");
assert.ok(escaped.includes("&lt;script&gt;"));
assert.ok(!escaped.includes("<script>alert('demo')</script>"));
const filter = await read("/resources?category=Podcast", "single");
assert.ok(!filter.includes("/resources/newspaper"));
for (const image of ["landscape.jpg", "portrait.png", "panorama.webp", "transparent.png", "tiny.gif"]) await read(`/demo-images/${image}`);
await read("/demo-images/intentionally-missing.jpg", "mixed", 404);
await read("/demo?scenario=unknown", "mixed", 400);
console.log(`Passed ${requests} HTTP checks: scenarios, listings, details, draft isolation, archived actions, escaping, filters, and image assets.`);
