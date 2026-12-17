import {describe,it,expect} from "vitest";
import {initialAggregate,projectAggregate,aggregateFields} from "./aggregate-demo";
import {sampleHtml,sampleSpreadsheet} from "./institutional-sample";
describe("fixed aggregate export examples",()=>{
 it("projects only selected fields",()=>{
  const options={...initialAggregate,fields:["total"] as const,unit:"A" as const,education:"Licenciatura" as const};
  const p=projectAggregate(options);
  expect(p.columns).toEqual(["Total"]);
  expect(p.rows).toEqual([[120]]);
  expect(sampleHtml("relatorio","","test",{aggregateDemo:options})).not.toContain("<th scope=\"col\">Unidade fictícia");
  expect(sampleSpreadsheet("test",{aggregateDemo:options})).not.toContain("Distrito A (fictícia)");
 });
 it("keeps the full report valid XML and includes the demo warning",()=>{
  const options={...initialAggregate,fields:aggregateFields.map(f=>f.key)};
  const xml=sampleSpreadsheet("test",{aggregateDemo:options});
  expect(new DOMParser().parseFromString(xml,"application/xml").querySelector("parsererror")).toBeNull();
  expect(xml).toContain('ss:MergeAcross="5"');
  expect(xml).toContain("SEM VALIDADE OFICIAL");
  expect(xml).toContain("O Responsável pela Emissão");
 });
 it("does not return individual records",()=>{
  const result=projectAggregate(initialAggregate);
  expect(result.rows).toHaveLength(2);
  expect(result.note).toContain("Números inventados");
 });
});
