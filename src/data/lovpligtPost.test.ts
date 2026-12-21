import { describe, expect, it } from "vitest";
import { getBlogPost } from "./blogPosts";
import { MAX_SEO_TITLE_LENGTH, buildSeoTitle } from "../lib/seoTitles";

// The article must answer the search "hvornår skal der laves lca-beregning" (Q05),
// both which buildings (BR18 § 297, stk. 2-3) and when in the case (§ 40 færdigmelding).
// Facts: vault 02_Areas/LCA-EPD-wiki, br18-undtagelser-fra-lca-kravet and br18-administrative-krav-lca.
describe("lovpligt article answers 'hvornår skal der laves en LCA-beregning'", () => {
  const post = getBlogPost("hvornaar-er-lca-lovpligtig")!;
  const text = [
    ...post.content.flatMap((s) => [s.text ?? "", ...(s.items ?? [])]),
    ...post.faqs.flatMap((f) => [f.question, f.answer]),
  ].join("\n");

  it("leads the title with the search, within the title limit", () => {
    expect(post.metaTitle?.startsWith("Hvornår skal der laves en LCA-beregning")).toBe(true);
    expect(buildSeoTitle(post.metaTitle!).length).toBeLessThanOrEqual(MAX_SEO_TITLE_LENGTH);
    expect(post.title.startsWith("Hvornår skal der laves en LCA-beregning")).toBe(true);
  });

  it("answers both which buildings and when in the case in the opening paragraph", () => {
    const first = post.content[0].text ?? "";
    expect(first).toMatch(/nybyggeri/);
    expect(first).toMatch(/færdigmelding/);
  });

  it("has a section on when in the building case the calculation is due", () => {
    const headings = post.content.filter((s) => s.type === "heading2").map((s) => s.text);
    expect(headings.some((h) => /byggesagen/.test(h ?? ""))).toBe(true);
  });

  it("states the 50 m² limit as BR18 § 297, stk. 2 does (under 50 m² exempt, 50 m² and up covered)", () => {
    expect(text).not.toMatch(/over 50 m²/);
    expect(text).toMatch(/50 m² eller derover/);
  });

  it("names the agricultural buildings outside chapter 11", () => {
    expect(text).toMatch(/avls- og driftsbygninger/);
  });
});
