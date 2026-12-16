import { describe, expect, it } from "vitest";
import { demoUnits, organisationLevels, sections } from "./demo-data";
import { getOrganisationSummary } from "./organisation-summary";
describe("synthetic organisation overview",()=>{
  it("respects the six levels and parent links",()=>{
    for(const unit of demoUnits) {
      const index=organisationLevels.indexOf(unit.level);
      if(index===0) expect(unit.parentId).toBeNull();
      else expect(demoUnits.find(p=>p.id===unit.parentId)?.level).toBe(organisationLevels[index-1]);
    }
    for(const member of sections.membros.rows) expect(demoUnits.find(u=>u.id===member.unitId)?.level).toBe("Célula");
  });
  it("reconciles the aggregate gender and status totals",()=>{
    const summary=getOrganisationSummary();
    expect(summary.women+summary.men+summary.unspecified).toBe(summary.total);
    expect(summary.active).toBeLessThanOrEqual(summary.total);
    expect(summary.levels.map(x=>x.count)).toEqual([1,1,2,2,3,3]);
    expect(summary.paid).toBe(100);
    expect(summary.overdue).toBe(100);
  });
});
