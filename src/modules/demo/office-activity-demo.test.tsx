import {render,screen,fireEvent,cleanup,within} from "@testing-library/react";
import {afterEach,describe,it,expect,vi} from "vitest";
import {ActivityOverviewDemo} from "./ActivityOverviewDemo";
import {activitySummary,officeActivityReport} from "./office-activity-demo";
import {sampleHtml,sampleSpreadsheet} from "./institutional-sample";
afterEach(cleanup);
describe("office activity demonstration",()=>{
 it("keeps report totals aligned with the fixed sample",()=>{
  const s=activitySummary();expect(s.total).toBe(4);expect(s.planned).toBe(4000);expect(s.spent).toBe(1200);
  expect(officeActivityReport().rows).toContainEqual(["Orçamento previsto (MT)",4000]);
  expect(sampleHtml("relatorio","","test",{officeActivityDemo:true})).toContain("Resumo dos exemplos de escritório");
  expect(sampleSpreadsheet("test",{officeActivityDemo:true})).toContain("Resumo dos exemplos de escritório");
 });
 it("filters examples and highlights the selected metric",()=>{
  render(<ActivityOverviewDemo onLog={vi.fn()}/>);
  const card=screen.getByRole("button",{name:/Planificadas/});fireEvent.click(card);
  expect(card.getAttribute("aria-pressed")).toBe("true");
  expect(screen.queryByText("Verificação de material de escritório")).toBeNull();
  expect(within(screen.getByRole("table")).getByText("Ensaio de equipamento")).toBeTruthy();
 });
 it("shows the enlarged calendar and next sample activities",()=>{
  const {container}=render(<ActivityOverviewDemo onLog={vi.fn()}/>);
  expect(screen.getByText("Próximas actividades")).toBeTruthy();
  expect(container.querySelector(".sg-activity-calendar")).toBeTruthy();
  expect(container.querySelector('img[src="/branding/office-team-illustration.svg"]')?.getAttribute("alt")).toBe("");
 });
 it("opens a read-only example modal",()=>{
  render(<ActivityOverviewDemo onLog={vi.fn()}/>);
  fireEvent.click(screen.getByRole("button",{name:"Nova actividade (exemplo)"}));
  expect(screen.getByRole("dialog").querySelector("input")).toBeNull();
  expect(screen.getByText("Modelo de nova actividade")).toBeTruthy();
 });
});
