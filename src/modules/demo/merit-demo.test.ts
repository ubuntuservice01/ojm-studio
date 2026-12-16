import {describe,it,expect} from "vitest";
import {criteria,initialMerit,updateMerit,starCount,hasDistinction} from "./merit-demo";
describe("voluntary merit demo",()=>{
 it("requires submission before validation and counts each criterion once",()=>{
  let s=initialMerit();
  expect(updateMerit(s,"formacao","Validado","16/12/2026")).toBe(s);
  s=updateMerit(s,"formacao","Submetido","16/12/2026");
  expect(starCount(s)).toBe(0);
  s=updateMerit(s,"formacao","Validado","16/12/2026");
  expect(starCount(s)).toBe(1);
  expect(updateMerit(s,"formacao","Validado","16/12/2026")).toBe(s);
 });
 it("requires all five independent validated criteria",()=>{
  let s=initialMerit();
  for(const c of criteria){s=updateMerit(s,c.id,"Submetido","16/12/2026");s=updateMerit(s,c.id,"Validado","16/12/2026");}
  expect(starCount(s)).toBe(5);expect(hasDistinction(s)).toBe(true);expect(s.history).toHaveLength(10);
 });
 it("allows correction before validation without awarding a star",()=>{
  let s=updateMerit(initialMerit(),"formacao","Submetido","16/12/2026");
  s=updateMerit(s,"formacao","Devolvido para correcção","16/12/2026");
  expect(starCount(s)).toBe(0);
  s=updateMerit(s,"formacao","Submetido","16/12/2026");
  expect(s.contributions[0]?.status).toBe("Pendente");
 });
});
