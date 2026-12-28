import { describe, expect, it } from "vitest";
import { getBlogPost } from "./blogPosts";

// Values: BR18 Bilag 2, tabel 10 and 11, transcribed in the vault
// (02_Areas/LCA-EPD-wiki/Regelgrundlag/bilag-2-tabel-10-byggeproces and bilag-2-tabel-11-byggeaffald).
describe("A4/A5 article gives BR18's standard values", () => {
  const post = getBlogPost("a4-a5-dokumentation")!;
  const rows = post.content.flatMap((s) => s.rows ?? []);
  const value = (label: string) => rows.find((r) => r[0].startsWith(label))?.at(-1);
  const num = (s: string | undefined) => Number(s?.replace(",", "."));
  const text = JSON.stringify(post);

  it("lists the five fixed items and their sum", () => {
    const fixed = [
      "Transport af overskudsmaterialer",
      "Terminalprocesser",
      "Transport af materiel",
      "Bortkørsel af jord",
      "Bortkørsel af byggeaffald",
    ].map((l) => num(value(l)));
    expect(fixed).toEqual([0.02, 0.02, 0.02, 0.06, 0.06]);
    expect(fixed.reduce((a, b) => a + b, 0)).toBeCloseTo(0.18, 10);
    expect(value("I alt")).toBe("0,18");
  });

  it("quotes table 10 and 11 values as printed", () => {
    expect(value("Fabriksbeton")).toBe("0,0024");
    expect(value("Mursten")).toBe("0,0045");
    expect(value("Konstruktionstræ")).toBe("0,0074");
    expect(value("Mineraluld")).toBe("0,0196");
    expect(value("Træaffald")).toBe("0,14");
    expect(value("Betonaffald")).toBe("0,17");
    expect(value("Gipsaffald")).toBe("0,33");
    expect(value("Plastikaffald")).toBe("5,17");
  });

  it("computes the mixed waste example with the highest value for the whole container", () => {
    const perM2Year = (kg: number) => (kg / (150 * 50)).toFixed(2).replace(".", ",");
    expect(text).toContain(`${perM2Year(1000 * 5.17)} kg CO₂e/m²/år`);
    expect(text).toContain(`${perM2Year(900 * 0.14 + 100 * 5.17)} kg CO₂e/m²/år`);
  });

  it("answers the either/or question instead of saying yes", () => {
    const faq = post.faqs.find((f) => f.question.startsWith("Kan A4/A5-data estimeres"))!;
    expect(faq.answer).not.toMatch(/^Ja/);
    expect(faq.answer).toContain("tabel 10");
  });
});
