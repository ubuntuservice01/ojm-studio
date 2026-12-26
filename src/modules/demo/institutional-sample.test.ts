import {describe,it,expect} from "vitest";
import {sampleHtml,sampleSpreadsheet} from "./institutional-sample";
describe("institutional sample documents",()=>{
 it("includes both emblems, full grid and manual signature in every sample",()=>{for(const kind of ["ficha","relatorio","recibo","financeiro","acta","oficio"] as const){const h=sampleHtml(kind,"data:image/webp;base64,AAAA","17/12/2026",{},"data:image/png;base64,BBBB");const doc=new DOMParser().parseFromString(h,"text/html");expect(doc.querySelectorAll("header img")).toHaveLength(2);expect(doc.querySelector(".signature-space")).not.toBeNull();expect(doc.querySelector(".signature-name")?.textContent).toBe("Utilizador de demonstração");expect(h).toContain("border:.5pt solid #333");expect(h).toContain("Província de Niassa");expect(h).toContain("SEM VALIDADE OFICIAL");}});
 it("includes financial totals and Excel grid and signature",()=>{expect(sampleHtml("financeiro","","test")).toContain("TOTAL GERAL");const xml=sampleSpreadsheet("test");expect(xml).toContain("ss:Position=\"Left\"");expect(xml).toContain("ss:Position=\"Right\"");expect(xml).toContain("O Responsável pela Emissão");});
 it("renders table and footer with embedded example logo",()=>{const h=sampleHtml("ficha","data:image/webp;base64,AAAA","16/12/2026");expect(h).toContain("Tabela 1");expect(h).toContain("data:image/webp;base64,AAAA");expect(h).toContain("SEM VALIDADE OFICIAL");expect(h).toContain("Ubuntu Service, Limitada");});
 it("does not embed untrusted logo or unescaped text",()=>{const h=sampleHtml("relatorio","javascript:alert(1)","<script>");expect(h).not.toContain("javascript:");expect(h).not.toContain("<script>");});
 it("renders well-formed spreadsheet XML",()=>{const xml=sampleSpreadsheet("16/12/2026");const doc=new DOMParser().parseFromString(xml,"application/xml");expect(doc.querySelector("parsererror")).toBeNull();expect(xml).toContain("Tabela 1");expect(xml).toContain("ss:Type=\"Number\"");});
});

