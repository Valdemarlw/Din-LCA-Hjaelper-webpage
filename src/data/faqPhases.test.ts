import { describe, expect, it } from "vitest";
import { getAllFaqs } from "./faqs";

// /faq gets the search "lca faser" (Q30) but no question answers it.
// Facts: vault 02_Areas/LCA-EPD-wiki/Koncepter/br18-klimakrav.md (modules table, § 298, stk. 1 and 5).
describe("FAQ answers 'lca faser'", () => {
  const faq = getAllFaqs().find((f) => f.question === "Hvilke faser indgår i en LCA-beregning?");

  it("has the question", () => {
    expect(faq).toBeTruthy();
  });

  it("names every BR18 module and how the two limits use them", () => {
    for (const m of ["A1-A3", "A4", "A5", "B4", "B6", "C3", "C4", "modul D"]) {
      expect(faq!.answer).toContain(m);
    }
    expect(faq!.answer).toContain("1,5 kg CO₂e/m²/år");
  });
});
