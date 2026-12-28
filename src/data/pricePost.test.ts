import { describe, expect, it } from "vitest";
import { getBlogPost } from "./blogPosts";
import { GULV } from "../lib/pris";

// The price article must describe the same price model as the calculator
// (src/lib/pris.ts, vault pris-formel.md): building type × heated area, floor 4.000 kr.
describe("price article matches the price formula", () => {
  const post = getBlogPost("lca-beregning-pris")!;
  const text = [
    post.description,
    ...post.content.flatMap((s) => [s.text ?? "", ...(s.items ?? [])]),
    ...post.faqs.flatMap((f) => [f.question, f.answer]),
  ].join("\n");
  const floor = GULV.toLocaleString("da-DK");

  it("states the floor price in the opening paragraph and the description", () => {
    expect(post.content[0].text).toContain(`fra ${floor} kr`);
    expect(post.description).toContain(`${floor} kr`);
  });

  it("does not claim that area does not set the price", () => {
    expect(text).not.toMatch(/ikke pr\. kvadratmeter/);
    expect(text).not.toMatch(/arealet (i sig selv )?ikke/);
    expect(text).not.toMatch(/ikke af arealet/);
  });

  it("says the price follows building type and heated area", () => {
    expect(text).toMatch(/bygningstype og opvarmet areal/);
  });

  it("shows every price in the table both excl. and incl. 25 % VAT", () => {
    const table = post.content.find((s) => s.type === "table")!;
    const numbers = (cell: string) =>
      [...cell.matchAll(/\d+\.\d{3}/g)].map(([n]) => Number(n.replace(".", "")));
    expect(table.headers).toEqual(["Bygningstype", "Ekskl. moms", "Inkl. moms"]);
    for (const [, excl, incl] of table.rows!) {
      expect(numbers(incl)).toEqual(numbers(excl).map((n) => n * 1.25));
    }
  });
});

// The intro article also talks about price; it must not contradict the formula.
describe("intro article price paragraph matches the price formula", () => {
  const post = getBlogPost("hvad-er-lca-beregning")!;
  const text = post.content.map((s) => [s.text ?? "", ...(s.items ?? [])].join("\n")).join("\n");
  const floor = GULV.toLocaleString("da-DK");

  it("does not claim that area does not set the price", () => {
    expect(text).not.toMatch(/ikke af arealet/);
  });

  it("states the floor price and that price follows building type and heated area", () => {
    expect(text).toContain(`fra ${floor} kr`);
    expect(text).toMatch(/bygningstype og opvarmet areal/);
  });
});
