import { describe, expect, it } from "vitest";
import { MAX_SEO_TITLE_LENGTH, buildSeoTitle } from "../lib/seoTitles";
import { getBlogPost } from "./blogPosts";

// 2027 values: Social- og Boligstyrelsen's benchmarks ("pejlemærker og ikke endeligt besluttet").
// When the final limits are published, update the article and this test together.
describe("klimakrav 2027 article", () => {
  const post = getBlogPost("klimakrav-2027")!;
  const table = post.content.find((s) => s.type === "table")!;
  const overview = getBlogPost("graensevaerdier-co2")!.content.find(
    (s) => s.type === "table" && s.headers?.includes("2027"),
  )!;

  it("uses the same current limits and benchmarks as the overview article", () => {
    expect(table.rows!.slice(0, 4).map((r) => [r[1], r[2]])).toEqual(
      overview.rows!.map((r) => [r[1], r[2]]),
    );
  });

  it("says in the first paragraph that the final limits are not published", () => {
    expect(post.content[0].text).toContain("ikke offentliggjort");
  });

  it("keeps the title within the search limit and has no em dash", () => {
    expect(buildSeoTitle(post.metaTitle!).length).toBeLessThanOrEqual(MAX_SEO_TITLE_LENGTH);
    expect(JSON.stringify(post)).not.toContain("—");
  });
});
