import {describe,it,expect} from "vitest";
import {projectReport} from "./report-projection";
import {makeDemoEvent} from "./demo-audit";
import {sampleHtml,sampleSpreadsheet} from "./institutional-sample";
describe("phase one synthetic document prototypes",()=>{
 it("physically removes unselected columns and values",()=>{
  const p=projectReport(["total"]);expect(p.columns).toEqual(["Total"]);expect(p.rows).toEqual([[8],[5],[3]]);
  const html=sampleHtml("relatorio","","16/12/2026",{fields:["total"],landscape:true});
  expect(html).not.toContain("Actividades previstas");expect(html).toContain("A4 landscape");expect(html).toContain("Gerado por:");
  const xml=sampleSpreadsheet("16/12/2026",{fields:["total"]});
  expect(xml).not.toContain("Actividades previstas");expect(xml).toContain("Gerado por:");
  expect(new DOMParser().parseFromString(xml,"application/xml").querySelector("parsererror")).toBeNull();
 });
 it("uses a fictional author and Maputo time",()=>{
  const e=makeDemoEvent("DEMO-1","Impressão","Exemplo","Solicitado",new Date("2026-12-16T20:59:00Z"));
  expect(e.author).toBe("Utilizador de demonstração");expect(e.date).toContain("22:59");expect(e.result).toBe("Solicitado");
 });
});
