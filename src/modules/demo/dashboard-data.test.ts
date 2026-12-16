import { describe, expect, it } from "vitest";
import { getDashboardData } from "./dashboard-data";
describe("dashboard synthetic metrics",()=>{
  it("filters the same source records by date",()=>{
    expect(getDashboardData(14).members).toHaveLength(5);
    expect(getDashboardData(7).members).toHaveLength(2);
    expect(getDashboardData(30).members).toHaveLength(6);
  });
  it("keeps chart totals consistent with cards",()=>{
    for(const period of [7,14,30] as const){
      const d=getDashboardData(period);
      expect(d.series).toHaveLength(period);
      expect(d.series.reduce((sum,row)=>sum+row.registos,0)).toBe(d.members.length);
      expect(d.series.reduce((sum,row)=>sum+row.processos,0)).toBe(d.processes.length);
      expect(d.status.reduce((sum,row)=>sum+row.value,0)).toBe(d.members.length);
    }
  });
});
