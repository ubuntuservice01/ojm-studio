import {describe,it,expect} from "vitest";
import {demoUnits,sections} from "./demo-data";
import {unitsInDistrict,membersInScope,belongsTo,unitPath} from "./district-scope";
describe("district demo scope",()=>{
 it("requires the district to belong to the selected province",()=>{
  expect(unitsInDistrict({provinceId:"INVALID",districtId:"DIS-01"})).toEqual([]);
  expect(unitsInDistrict({provinceId:"PRO-01",districtId:"DIS-01"}).map(u=>u.level)).not.toContain("Província");
  expect(unitsInDistrict({provinceId:"PRO-01",districtId:"DIS-01"}).map(u=>u.level)).not.toContain("Distrito");
 });
 it("traverses descendants and filters fictional records",()=>{
  expect(belongsTo("CEL-01","ZON-01")).toBe(true);
  expect(belongsTo("CEL-03","ZON-01")).toBe(false);
  expect(membersInScope(sections.membros.rows,"ZON-01")).toHaveLength(4);
  expect(membersInScope(sections.membros.rows,"CEL-01")).toHaveLength(2);
  expect(unitPath("CEL-01",demoUnits)).toHaveLength(6);
 });
});
