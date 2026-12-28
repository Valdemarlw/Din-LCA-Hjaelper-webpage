import { describe, expect, it } from "vitest";
import { getBlogPost } from "./blogPosts";
import { getReferenceProject } from "./referenceProjects";

// The article shows a real calculation. Its figures must be the published Ternedalen case's.
describe("sommerhus article shows a documented LCA example", () => {
  const post = getBlogPost("lca-sommerhuse")!;
  const project = getReferenceProject("ternedalen-42")!;
  const tables = post.content.filter((s) => s.type === "table");
  const caseTables = project.content.filter((s) => s.type === "table");
  const text = JSON.stringify(post);

  it("has the example in the title and near the top", () => {
    expect(post.title).toMatch(/^LCA-beregning for sommerhus: .*eksempel/);
    const example = post.content.findIndex((s) => s.type === "heading2" && /^Eksempel: LCA-beregning/.test(s.text ?? ""));
    expect(example).toBeGreaterThan(0);
    expect(example).toBeLessThan(5);
  });

  it("uses the same results per step and per building part as the case", () => {
    const results = caseTables[0].rows!.map((r) => r[1]);
    expect(tables[0].rows!.map((r) => r[1])).toEqual(results);
    expect(tables[1].rows).toEqual(caseTables[1].rows);
  });

  it("keeps the early-phase caveat and links the case", () => {
    expect(text).toContain("tidlige fase");
    expect(text).toContain("(/referenceprojekter/ternedalen-42)");
  });

  it("no longer states a generic distribution without a source", () => {
    expect(text).not.toContain("25-35%");
  });
});
