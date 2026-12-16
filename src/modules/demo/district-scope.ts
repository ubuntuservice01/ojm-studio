import { demoUnits, type DemoRow, type DemoUnit, type OrganisationLevel } from "./demo-data";

export type DistrictLevel = Exclude<OrganisationLevel,"Província"|"Distrito">;
export const districtLevels: DistrictLevel[] = ["Zona","Localidade","Círculo","Célula"];
export const districtLabels: Record<DistrictLevel,string> = {Zona:"Zonas",Localidade:"Localidades",Círculo:"Círculos",Célula:"Células"};
export type DemoProfile = {provinceId:string;districtId:string};
export function belongsTo(unitId:string|undefined, ancestorId:string, units:DemoUnit[]=demoUnits):boolean {
  const seen=new Set<string>();
  let current=unitId;
  while(current&&!seen.has(current)){
    if(current===ancestorId)return true;
    seen.add(current);
    current=units.find(u=>u.id===current)?.parentId??undefined;
  }
  return false;
}
export function unitsInDistrict(profile:DemoProfile, units:DemoUnit[]=demoUnits) {
  const district=units.find(u=>u.id===profile.districtId&&u.level==="Distrito"&&u.parentId===profile.provinceId);
  return district?units.filter(u=>u.id!==district.id&&belongsTo(u.id,district.id,units)):[];
}
export function membersInScope(rows:DemoRow[], unitId:string, units:DemoUnit[]=demoUnits) {
  return rows.filter(row=>belongsTo(row.unitId,unitId,units));
}
export function unitPath(id:string, units:DemoUnit[]=demoUnits):DemoUnit[] {
  const path:DemoUnit[]=[];let current=units.find(u=>u.id===id);const seen=new Set<string>();
  while(current&&!seen.has(current.id)){seen.add(current.id);path.unshift(current);current=units.find(u=>u.id===current?.parentId);}
  return path;
}
