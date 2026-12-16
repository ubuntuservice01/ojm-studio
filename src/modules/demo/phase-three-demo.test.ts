import {describe,it,expect} from "vitest";
import {financeExamples,financeSummary} from "./phase-three-demo";
import {sampleHtml} from "./institutional-sample";
describe("phase three example models",()=>{
 it("calculates totals consistently",()=>expect(financeSummary(financeExamples)).toEqual({income:12700,expense:5200,balance:7500}));
 it("labels financial documents as fictional and includes the author",()=>{const h=sampleHtml("recibo","","16/12/2026");expect(h).toContain("sem valor fiscal");expect(h).toContain("Gerado por:");expect(h).toContain("SEM VALIDADE OFICIAL");});
 it("renders the institutional acta and financial summary",()=>{expect(sampleHtml("acta","","test")).toContain("Ensaio de equipamento");expect(sampleHtml("financeiro","","test")).toContain("Saídas (MT)");});
});
