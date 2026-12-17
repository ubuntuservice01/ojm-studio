import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {afterEach,describe,it,expect} from "vitest";
import {NewRecordPreview} from "./NewRecordPreview";
import {RegistrationDashboardDemo} from "./RegistrationDashboardDemo";
afterEach(cleanup);
describe("registration layout examples",()=>{
 it("opens a five-step modal, shows mock documents and completes without input files",()=>{
  const {baseElement}=render(<NewRecordPreview/>);
  fireEvent.click(screen.getByRole("button",{name:"Novo registo fictício"}));
  expect(screen.getByRole("dialog")).toBeTruthy();
  for(let i=0;i<3;i++)fireEvent.click(screen.getByRole("button",{name:"Continuar"}));
  expect(screen.getByText("BI — Bilhete de Identidade")).toBeTruthy();
  expect(baseElement.querySelector('input[type="file"]')).toBeNull();
  fireEvent.click(screen.getByRole("button",{name:"Continuar"}));
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button",{name:"Concluir demonstração"}));
  expect(screen.getByText("Demonstração concluída")).toBeTruthy();
 });
 it("filters sample requests and shows the separate configuration",()=>{
  render(<RegistrationDashboardDemo/>);
  fireEvent.click(screen.getByRole("button",{name:/Pendentes/}));
  expect(screen.getByText("DEMO-001")).toBeTruthy();
  expect(screen.queryByText("DEMO-004")).toBeNull();
  fireEvent.click(screen.getByRole("button",{name:"Configuração do modelo"}));
  expect(screen.getByText("Cabeçalho de exemplo")).toBeTruthy();
 });
});
