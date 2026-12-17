import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {afterEach,describe,it,expect} from "vitest";
import {StructureOverviewDemo} from "./StructureOverviewDemo";
import {structureCounts,findStructureExamples} from "./structure-overview-demo";
afterEach(cleanup);
describe("fictional structure overview",()=>{
 it("counts only example units",()=>{expect(structureCounts().map(v=>v.total)).toEqual([2,2,3,3]);expect(findStructureExamples(null,"circulo").length).toBe(3);});
 it("switches cards, filters and traverses the example hierarchy",()=>{render(<StructureOverviewDemo initialLevel={null}/>);fireEvent.click(screen.getByRole("button",{name:/Círculos/}));expect(screen.getByRole("button",{name:/Círculo fictício A/})).toBeTruthy();fireEvent.click(screen.getByRole("button",{name:/Círculo fictício A/}));expect(screen.getByRole("button",{name:/Célula fictícia A/})).toBeTruthy();fireEvent.click(screen.getByRole("button",{name:"Tabela"}));expect(screen.getByRole("table")).toBeTruthy();});
 it("expands the tree and renders the organogram",()=>{render(<StructureOverviewDemo initialLevel={null}/>);fireEvent.click(screen.getByRole("button",{name:"Árvore"}));fireEvent.click(screen.getByRole("button",{name:"Expandir tudo"}));expect(screen.getByText("Célula fictícia C")).toBeTruthy();fireEvent.click(screen.getByRole("button",{name:"Organograma"}));expect(screen.getByRole("img",{name:/Organograma de seis níveis/})).toBeTruthy();});
});
