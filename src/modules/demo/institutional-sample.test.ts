import {describe,it,expect} from "vitest";
import {sampleHtml,sampleSpreadsheet} from "./institutional-sample";
describe("institutional sample documents",()=>{
 it("renders table and footer with embedded example logo",()=>{const h=sampleHtml("ficha","data:image/webp;base64,AAAA","16/12/2026");expect(h).toContain("Tabela 1");expect(h).toContain("data:image/webp;base64,AAAA");expect(h).toContain("SEM VALIDADE OFICIAL");expect(h).toContain("Ubuntu Service, Limitada");});
 it("does not embed untrusted logo or unescaped text",()=>{const h=sampleHtml("relatorio","javascript:alert(1)","<script>");expect(h).not.toContain("javascript:");expect(h).not.toContain("<script>");});
 it("renders well-formed spreadsheet XML",()=>{const xml=sampleSpreadsheet("16/12/2026");const doc=new DOMParser().parseFromString(xml,"application/xml");expect(doc.querySelector("parsererror")).toBeNull();expect(xml).toContain("Tabela 1");expect(xml).toContain("ss:Type=\"Number\"");});
});
