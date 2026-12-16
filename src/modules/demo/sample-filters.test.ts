import {describe,it,expect} from "vitest";
import {emptyFilters,matchSample,normalize} from "./sample-filters";
describe("synthetic filter examples",()=>{
 it("matches all examples with no filters",()=>expect(matchSample("M-001",emptyFilters())).toBe(true));
 it("combines facets and accepts alternatives within a facet",()=>{
 const f={...emptyFilters(),skills:["Informática","Electricidade"],ages:["18-24"],education:["Ensino secundário"]};
 expect(matchSample("M-001",f)).toBe(true);
 expect(matchSample("M-002",f)).toBe(false);
 expect(matchSample("M-003",f)).toBe(false);
 });
 it("does not invent attributes for unknown identifiers",()=>expect(matchSample("UNKNOWN",{...emptyFilters(),ages:["18-24"]})).toBe(false));
 it("normalizes diacritics",()=>expect(normalize("  Círculo  ")).toBe("circulo"));
});
