import { describe, expect, it } from "vitest";
import {
  allowed,
  blank,
  essential,
  groups,
  incomplete,
  pack,
  sections,
  sides,
  types,
} from "./model";
describe("Processo individual", () => {
  const profile = {
    perfil: "secretário" as const,
    distrito: "Lichinga",
    saude: false,
    disciplina: false,
  };
  it("inclui cabeçalho e 25 secções", () => {
    expect(groups.flat().sort((a, b) => a - b)).toEqual(
      sections.map((_, i) => i),
    );
    expect(sections).toHaveLength(26);
  });
  it("permite rascunho vazio e valida os três campos do registo", () => {
    expect(pack(blank(), null, profile, true).draft).toBe(true);
    expect(essential.safeParse({}).success).toBe(false);
    expect(
      essential.safeParse({ name: "Teste", sex: "Outro", birth: "2001-01-01" })
        .success,
    ).toBe(true);
  });
  it("omite dados reservados quando não autorizados", () => {
    expect(allowed(17, profile) || allowed(18, profile)).toBe(false);
    const payload = pack(
      { ...blank(), health: { blood: "A" }, discipline: [{}] },
      null,
      profile,
      true,
    );
    expect(payload).not.toHaveProperty("health");
    expect(payload).not.toHaveProperty("discipline");
  });
  it("valida as faces por tipo de documento", () => {
    expect(types.map((t) => sides(t).length)).toEqual([2, 1, 2, 2, 1, 1, 1]);
    const front = { type: "BI", side: "Frente", path: "a", name: "a.jpg" };
    expect(incomplete([front])).toEqual(["BI · falta Verso"]);
    expect(incomplete([front, { ...front, side: "Verso" }])).toEqual([]);
  });
});
