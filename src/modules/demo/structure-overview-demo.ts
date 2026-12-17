import {demoUnits, type DemoUnit} from "./demo-data";
import {districtLevels,type DistrictLevel} from "./district-scope";
// Read-only presentation of the immutable fictional hierarchy, independent of person records.
export const structureExamples:readonly DemoUnit[]=demoUnits.map(u=>({...u}));
export function findStructureExamples(level:DistrictLevel|null,query:string){
 const q=query.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
 return structureExamples.filter(u=>districtLevels.includes(u.level as DistrictLevel)&&(!level||u.level===level)&&[u.id,u.name,u.level].join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().includes(q));
}
export const structureCounts=()=>districtLevels.map(level=>({level,total:structureExamples.filter(u=>u.level===level).length}));
export const exampleChildren=(id:string|null)=>structureExamples.filter(u=>u.parentId===id);
export const exampleParent=(u:DemoUnit)=>structureExamples.find(p=>p.id===u.parentId);
export const examplePath=(id:string):DemoUnit[]=>{const u=structureExamples.find(n=>n.id===id);return u?[...(u.parentId?examplePath(u.parentId):[]),u]:[];};
