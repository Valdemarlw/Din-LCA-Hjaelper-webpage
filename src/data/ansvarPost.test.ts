import { describe, expect, it } from "vitest";
import { MAX_SEO_TITLE_LENGTH, buildSeoTitle } from "../lib/seoTitles";
import { getBlogPost } from "./blogPosts";

// Typical practice: the architect or engineer calculates, contractors report as-built quantities.
// Contractors are not always responsible for delivering EPDs: it depends on the contract.
describe("article on who is responsible for the LCA", () => {
  const post = getBlogPost("hvem-har-ansvaret-for-lca")!;

  it("opens with the typical split and says in the FAQ that EPD delivery depends on the contract", () => {
    expect(post.content[0].text).toMatch(/arkitekten eller ingeniøren.*entreprenørerne/);
    const faq = post.faqs.find((f) => f.question === "Skal entreprenøren levere EPD'er?")!;
    expect(faq.answer).toContain("afhænger af kontrakten");
  });

  it("keeps the title within the search limit and has no em dash", () => {
    expect(buildSeoTitle(post.metaTitle!).length).toBeLessThanOrEqual(MAX_SEO_TITLE_LENGTH);
    expect(JSON.stringify(post)).not.toContain("—");
  });
});
