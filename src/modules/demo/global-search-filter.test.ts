import { describe, it, expect } from "vitest";
import { filterModules } from "./global-search-filter";
import type { Section } from "./demo-data";
const items:{key:Section;label:string}[]=[{key:"painel",label:"Visão geral"},{key:"quotas",label:"Quotas e finanças"},{key:"merito",label:"Reconhecimento e Mérito"},{key:"documentos",label:"Documentos"}];
describe("global module search filters",()=>{
 it("returns all modules by default",()=>expect(filterModules(items,"","Todos")).toEqual(items));
 it("combines category and accent-insensitive search",()=>expect(filterModules(items,"financas","Finanças").map(i=>i.key)).toEqual(["quotas"]));
 it("matches aliases and excludes other categories",()=>{expect(filterModules(items,"bom jovem","Gestão").map(i=>i.key)).toEqual(["merito"]);expect(filterModules(items,"bom jovem","Finanças")).toEqual([]);});
});
